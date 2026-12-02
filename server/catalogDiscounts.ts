import { TRPCError } from "@trpc/server";
import { asc, eq } from "drizzle-orm";
import { z } from "zod";
import { catalogItems } from "../drizzle/schema";
import {
  calculateCatalogDiscount,
  calculateCatalogFixedDiscount,
  FIXED_DISCOUNT_MAX_DH,
  FIXED_DISCOUNT_MIN_DH,
  removeCatalogDiscount,
} from "../shared/catalogDiscount";
import { getDb } from "./db";

export const catalogDiscountInput = z.object({
  target: z.discriminatedUnion("scope", [
    z.object({ scope: z.literal("one"), id: z.number().int().positive() }),
    z.object({ scope: z.literal("all") }),
  ]),
  percentage: z.union([
    z.literal(0),
    z.literal(1),
    z.literal(2),
    z.literal(3),
    z.literal(4),
    z.literal(5),
    z.literal(6),
    z.literal(7),
    z.literal(8),
    z.literal(9),
    z.literal(10),
    z.literal(20),
    z.literal(30),
    z.literal(40),
    z.literal(50),
    z.literal(60),
    z.literal(70),
  ]).optional(),
  amountDh: z.number().int().min(FIXED_DISCOUNT_MIN_DH).max(FIXED_DISCOUNT_MAX_DH).optional(),
}).refine(input => (input.percentage === undefined) !== (input.amountDh === undefined), {
  message: "Choose exactly one percentage or fixed-DH discount.",
});

export type CatalogDiscountRequest = z.infer<typeof catalogDiscountInput>;

export async function applyCatalogDiscount(input: CatalogDiscountRequest) {
  // Validate here too so direct server callers cannot accidentally apply unsupported discounts.
  const { target, percentage, amountDh } = catalogDiscountInput.parse(input);
  const db = await getDb();
  if (!db)
    throw new TRPCError({
      code: "PRECONDITION_FAILED",
      message: "Catalog database is unavailable. No prices were changed.",
    });

  return db.transaction(async tx => {
    // Lock in a consistent order and update only pricing. Concurrent edits cannot overwrite photos/details.
    const items = await tx
      .select({
        id: catalogItems.id,
        name: catalogItems.name,
        price: catalogItems.price,
        was: catalogItems.was,
      })
      .from(catalogItems)
      .where(
        target.scope === "one"
          ? eq(catalogItems.id, target.id)
          : eq(catalogItems.published, true)
      )
      .orderBy(asc(catalogItems.id))
      .for("update");
    if (target.scope === "one" && items.length === 0)
      throw new TRPCError({
        code: "NOT_FOUND",
        message: "This scooter no longer exists. Refresh the catalog.",
      });
    const updated: {
      id: number;
      name: string;
      price: string;
      was: string | null;
    }[] = [];
    const skipped: { id: number; name: string }[] = [];
    for (const item of items) {
      const change = percentage === 0
        ? removeCatalogDiscount(item)
        : amountDh !== undefined
          ? calculateCatalogFixedDiscount(item, amountDh)
          : calculateCatalogDiscount(item, percentage!);
      if (!change) {
        if (target.scope === "one")
          throw new TRPCError({
            code: "PRECONDITION_FAILED",
            message:
              percentage === 0
                ? "This scooter has no valid discount to remove."
                : "Confirm this scooter’s numeric price and ensure it exceeds the discount amount.",
          });
        skipped.push({ id: item.id, name: item.name });
        continue;
      }
      await tx
        .update(catalogItems)
        .set(change)
        .where(eq(catalogItems.id, item.id));
      updated.push({ id: item.id, name: item.name, ...change });
    }
    return { percentage: percentage ?? null, amountDh: amountDh ?? null, updated, skipped };
  });
}
