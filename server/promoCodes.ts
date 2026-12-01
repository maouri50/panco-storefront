import { TRPCError } from "@trpc/server";
import { z } from "zod";
import type { PromoCodeRow } from "../drizzle/schema";
import { MAX_PROMO_AMOUNT_DH, MIN_PROMO_AMOUNT_DH, normalizePromoCode, promoOrderPricing } from "../shared/promoMoney";
import { adminProcedure, publicProcedure, router } from "./_core/trpc";
import { listCatalogItems } from "./catalogStore";
import { findPromoRow, insertPromoRow, listPromoRows, updatePromoRow } from "./db";

export const promoCodeInput = z.string().trim().min(2).max(40).transform(normalizePromoCode).pipe(z.string().regex(/^[A-Z0-9_-]+$/, "Use letters, numbers, hyphens or underscores only."));
export const promoManagementInput = z.object({
  code: promoCodeInput,
  amountDh: z.number().int().min(MIN_PROMO_AMOUNT_DH).max(MAX_PROMO_AMOUNT_DH),
  scope: z.enum(["all", "selected"]),
  productIds: z.array(z.number().int().positive()).max(500),
  active: z.boolean(),
}).refine(input => input.scope !== "selected" || input.productIds.length > 0, "Choose at least one scooter.");

export function mapPromoRow(row: PromoCodeRow) {
  let productIds: number[] = [];
  try {
    const ids: unknown = JSON.parse(row.productIdsJson);
    if (Array.isArray(ids)) productIds = ids.filter((id): id is number => Number.isSafeInteger(id) && id > 0);
  } catch { /* Invalid selected scopes fail closed at checkout. */ }
  return { id: row.id, code: row.code, amountDh: row.amountDh, scope: row.scope, productIds, active: row.active, createdAtMs: row.createdAtMs, updatedAtMs: row.updatedAtMs };
}

export async function resolvePromoPricing(code: string, product: { id: number; price: string; published: boolean }, quantity: number) {
  let row: PromoCodeRow | undefined;
  try { row = await findPromoRow(normalizePromoCode(code)); }
  catch {
    throw new TRPCError({ code: "SERVICE_UNAVAILABLE", message: "Promo codes are temporarily unavailable. Remove the code or try again shortly." });
  }
  const pricing = row ? promoOrderPricing(mapPromoRow(row), product, quantity) : null;
  if (!pricing) throw new TRPCError({ code: "BAD_REQUEST", message: "This promo code is invalid, paused, or not applicable to this scooter’s current price." });
  return pricing;
}

async function savePromo(input: z.infer<typeof promoManagementInput>, id?: number) {
  const items = await listCatalogItems();
  const productIds = input.scope === "all" ? [] : Array.from(new Set(input.productIds));
  if (productIds.some(productId => !items.some(item => item.id === productId))) {
    throw new TRPCError({ code: "BAD_REQUEST", message: "A selected scooter no longer exists. Refresh your selection." });
  }
  const existing = await findPromoRow(input.code);
  if (existing && existing.id !== id) throw new TRPCError({ code: "CONFLICT", message: "That promo code already exists. Edit the existing code or choose another." });
  const values = { code: input.code, amountDh: input.amountDh, scope: input.scope, productIdsJson: JSON.stringify(productIds), active: input.active, updatedAtMs: Date.now() };
  let row: PromoCodeRow | undefined;
  try {
    row = id === undefined
      ? await insertPromoRow({ ...values, createdAtMs: values.updatedAtMs })
      : await updatePromoRow(id, values);
  } catch (error) {
    const dbError = error as { code?: string; cause?: { code?: string } };
    if (dbError.code === "ER_DUP_ENTRY" || dbError.cause?.code === "ER_DUP_ENTRY") throw new TRPCError({ code: "CONFLICT", message: "That promo code already exists." });
    throw error;
  }
  if (!row) throw new TRPCError({ code: "NOT_FOUND", message: "Promo code no longer exists. Refresh and try again." });
  return mapPromoRow(row);
}

export const promoCodesRouter = router({
  list: adminProcedure.query(async () => (await listPromoRows()).map(mapPromoRow)),
  create: adminProcedure.input(promoManagementInput).mutation(({ input }) => savePromo(input)),
  update: adminProcedure.input(promoManagementInput.safeExtend({ id: z.number().int().positive() })).mutation(({ input }) => savePromo(input, input.id)),
  quote: publicProcedure.input(z.object({ code: promoCodeInput, productSlug: z.string().trim().min(2).max(160), quantity: z.number().int().min(1).max(9) })).query(async ({ input }) => {
    const product = (await listCatalogItems(true, true)).find(item => item.slug === input.productSlug);
    if (!product) throw new TRPCError({ code: "NOT_FOUND", message: "This scooter is not available for ordering." });
    return resolvePromoPricing(input.code, product, input.quantity);
  }),
});
