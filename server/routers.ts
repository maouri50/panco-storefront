import { TRPCError } from "@trpc/server";
import { z } from "zod";
import {
  clearAdminSession,
  getAdminConfigurationStatus,
  isAdminConfigured,
  setAdminSession,
  verifyAdminCredentials,
} from "./adminAuth";
import {
  getAnnouncementConfig,
  saveAnnouncementConfig,
} from "./announcementStore";
import {
  createCatalogItem,
  deleteCatalogItem,
  listCatalogItems,
  seedCatalogItems,
  updateCatalogItem,
} from "./catalogStore";
import { initialCatalogItems } from "./catalogDefaults";
import { applyCatalogDiscount, catalogDiscountInput } from "./catalogDiscounts";
import { sendContactNotifications } from "./contactNotifications";
import {
  listNewsletterSubscribers,
  subscribeToNewsletter,
  unsubscribeNewsletter,
} from "./newsletterStore";
import {
  newsletterEmailInput,
  newsletterSubscribeInput,
} from "./newsletterValidation";
import { sendOrderNotifications } from "./orderNotifications";
import { createCashOnDeliveryReference } from "./orderReference";
import { uploadCatalogImage } from "./imageStorage";
import { adminProcedure, publicProcedure, router } from "./_core/trpc";
import { isOrderablePrice } from "../shared/orderMoney";
import { baseOrderPricing } from "../shared/promoMoney";
import { promoCodeInput, promoCodesRouter, resolvePromoPricing } from "./promoCodes";
import { analyticsRouter } from "./analyticsRouter";

const catalogInput = z.object({
  slug: z
    .string()
    .trim()
    .min(2)
    .max(160)
    .regex(
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
      "Use lowercase letters, numbers, and hyphens only."
    ),
  name: z.string().trim().min(2).max(160),
  category: z.string().trim().min(2).max(120),
  price: z.string().trim().min(1).max(32),
  was: z.string().trim().max(32).optional(),
  image: z.string().trim().min(1).max(2000),
  gallery: z.array(z.string().trim().min(1).max(2000)).min(1).max(8),
  swatches: z.array(z.string().trim().max(32)).max(8),
  colors: z
    .array(
      z.object({
        name: z.string().trim().min(1).max(80),
        color: z.string().trim().min(1).max(32),
        image: z.string().trim().min(1).max(2000),
      })
    )
    .max(8),
  tag: z.string().trim().max(80).optional(),
  description: z.string().trim().min(12).max(2000),
  highlights: z.array(z.string().trim().min(1).max(240)).min(1).max(12),
  published: z.boolean(),
  displayOrder: z.number().int().min(0).max(9999),
});

const announcementInput = z.object({
  enabled: z.boolean(),
  messages: z.array(z.string().trim().min(1).max(120)).min(1).max(12),
  backgroundColor: z.string().regex(/^#[0-9a-fA-F]{6}$/),
  textColor: z.string().regex(/^#[0-9a-fA-F]{6}$/),
  fontStyle: z.enum(["mono", "serif", "sans"]),
  rotationSeconds: z.number().int().min(2).max(20),
});

const catalogImageUploadInput = z.object({
  fileName: z.string().trim().min(1).max(160),
  contentType: z.enum(["image/jpeg", "image/png", "image/webp", "image/avif"]),
  data: z.string().min(1).max(3_600_000),
});

export const appRouter = router({
  analytics: analyticsRouter,
  promoCodes: promoCodesRouter,
  adminAuth: router({
    status: publicProcedure.query(({ ctx }) => ({
      configured: isAdminConfigured(),
      configuration: getAdminConfigurationStatus(),
      signedIn: ctx.isAdmin,
      email: ctx.admin?.email ?? null,
    })),
    login: publicProcedure
      .input(
        z.object({
          email: z.string().trim().email().max(320),
          password: z.string().min(1).max(128),
        })
      )
      .mutation(async ({ ctx, input }) => {
        if (!isAdminConfigured())
          throw new TRPCError({
            code: "PRECONDITION_FAILED",
            message: "Owner sign-in is not configured in Vercel yet.",
          });
        if (!verifyAdminCredentials(input.email, input.password))
          throw new TRPCError({
            code: "UNAUTHORIZED",
            message: "The email or password is incorrect.",
          });
        await setAdminSession(ctx.res, ctx.req, input.email);
        return { success: true } as const;
      }),
    logout: publicProcedure.mutation(({ ctx }) => {
      clearAdminSession(ctx.res, ctx.req);
      return { success: true } as const;
    }),
  }),
  orders: router({
    submitCashOnDelivery: publicProcedure
      .input(
        z.object({
          productSlug: z.string().trim().min(2).max(160),
          productName: z.string().min(1).max(120),
          productPrice: z.string().min(1).max(32),
          productImageUrl: z.string().url().max(2000),
          color: z.string().min(1).max(80),
          quantity: z.number().int().min(1).max(9),
          customerName: z.string().trim().min(2).max(120),
          phone: z.string().trim().min(6).max(40),
          address: z.string().trim().min(6).max(240),
          city: z.string().trim().min(2).max(100),
          note: z.string().trim().max(500).optional(),
          promoCode: promoCodeInput.optional(),
          expectedPromoTotal: z.string().trim().min(1).max(64).optional(),
        })
      )
      .mutation(async ({ input }) => {
        const product = (await listCatalogItems(true)).find(
          item => item.slug === input.productSlug
        );
        if (!product)
          throw new TRPCError({
            code: "NOT_FOUND",
            message: "This scooter is not available for ordering.",
          });
        if (!isOrderablePrice(product.price))
          throw new TRPCError({
            code: "PRECONDITION_FAILED",
            message:
              "This model’s price is not confirmed yet. Please contact Interpanco before placing an order.",
          });
        if (
          input.productPrice !== product.price ||
          input.productName !== product.name
        )
          throw new TRPCError({
            code: "BAD_REQUEST",
            message:
              "The product details changed. Refresh the page and try again.",
          });
        const pricing = input.promoCode
          ? await resolvePromoPricing(input.promoCode, product, input.quantity)
          : baseOrderPricing(product.price, input.quantity);
        if (input.promoCode && input.expectedPromoTotal !== pricing.total)
          throw new TRPCError({ code: "BAD_REQUEST", message: "The promo total changed. Apply the code again before confirming your order." });
        const orderReference = createCashOnDeliveryReference();
        try {
          const { productSlug: _productSlug, promoCode: _promoCode, expectedPromoTotal: _expectedTotal, ...orderInput } = input;
          const notifications = await sendOrderNotifications({
            ...orderInput,
            productName: product.name,
            productPrice: product.price,
            ...(pricing.promoCode ? { promoCode: pricing.promoCode, discountPerUnit: pricing.discountPerUnit } : {}),
            orderReference,
          });
          if (notifications.email !== "sent")
            throw new TRPCError({
              code: "PRECONDITION_FAILED",
              message:
                "The order desk is not configured yet. Please try again shortly.",
            });
          return {
            success: true,
            orderReference,
            whatsappSent: notifications.whatsapp === "sent",
            pricing,
          };
        } catch (error) {
          if (error instanceof TRPCError) throw error;
          console.error("[COD order notification]", error);
          throw new TRPCError({
            code: "INTERNAL_SERVER_ERROR",
            message:
              "We could not send your request. Please try again shortly.",
          });
        }
      }),
  }),
  contact: router({
    submit: publicProcedure
      .input(
        z.object({
          customerName: z.string().trim().min(2).max(120),
          email: z.string().trim().email().max(240),
          phone: z.string().trim().max(40).optional(),
          topic: z.string().trim().min(2).max(120),
          message: z.string().trim().min(8).max(3000),
        })
      )
      .mutation(async ({ input }) => {
        try {
          const notifications = await sendContactNotifications(input);
          if (
            notifications.email !== "sent" &&
            notifications.telegram !== "sent"
          )
            throw new TRPCError({
              code: "PRECONDITION_FAILED",
              message:
                "The Interpanco contact desk is not configured yet. Please try again shortly.",
            });
          return { success: true };
        } catch (error) {
          if (error instanceof TRPCError) throw error;
          console.error("[Interpanco contact notification]", error);
          throw new TRPCError({
            code: "INTERNAL_SERVER_ERROR",
            message:
              "We could not send your message. Please try again shortly.",
          });
        }
      }),
  }),
  newsletter: router({
    subscribe: publicProcedure
      .input(newsletterSubscribeInput)
      .mutation(({ input }) => subscribeToNewsletter(input.email)),
    adminList: adminProcedure.query(() => listNewsletterSubscribers()),
    adminUnsubscribe: adminProcedure
      .input(newsletterEmailInput)
      .mutation(({ input }) => unsubscribeNewsletter(input.email)),
  }),
  announcements: router({
    publicConfig: publicProcedure.query(() => getAnnouncementConfig()),
    update: adminProcedure
      .input(announcementInput)
      .mutation(({ input }) => saveAnnouncementConfig(input)),
  }),
  catalog: router({
    publicList: publicProcedure.query(() => listCatalogItems(true)),
    adminList: adminProcedure.query(() => listCatalogItems(false)),
    applyDiscount: adminProcedure
      .input(catalogDiscountInput)
      .mutation(({ input }) => applyCatalogDiscount(input)),
    uploadImage: adminProcedure
      .input(catalogImageUploadInput)
      .mutation(async ({ input }) => {
        const match = input.data.match(
          /^data:(image\/(?:jpeg|png|webp|avif));base64,(.+)$/
        );
        if (!match || match[1] !== input.contentType)
          throw new TRPCError({
            code: "BAD_REQUEST",
            message: "Choose a valid JPEG, PNG, WebP, or AVIF image.",
          });
        const buffer = Buffer.from(match[2], "base64");
        if (!buffer.length || buffer.length > 2_500_000)
          throw new TRPCError({
            code: "PAYLOAD_TOO_LARGE",
            message: "Images must be 2.5 MB or smaller.",
          });
        const safeName =
          input.fileName
            .toLowerCase()
            .replace(/[^a-z0-9._-]+/g, "-")
            .replace(/^-+|-+$/g, "") || "product-image";
        try {
          return await uploadCatalogImage(
            `panco/catalog/${safeName}`,
            buffer,
            input.contentType
          );
        } catch (error) {
          console.error("[Interpanco catalog image upload]", error);
          throw new TRPCError({
            code: "PRECONDITION_FAILED",
            message:
              "Image storage is not available yet. You can still paste a public image URL.",
          });
        }
      }),
    create: adminProcedure
      .input(catalogInput)
      .mutation(({ input }) => createCatalogItem(input)),
    update: adminProcedure
      .input(z.object({ id: z.number().int().positive(), item: catalogInput }))
      .mutation(({ input }) => updateCatalogItem(input.id, input.item)),
    remove: adminProcedure
      .input(z.object({ id: z.number().int().positive() }))
      .mutation(({ input }) => deleteCatalogItem(input.id)),
    importCurrentCatalog: adminProcedure.mutation(() =>
      seedCatalogItems(initialCatalogItems)
    ),
  }),
});

export type AppRouter = typeof appRouter;
