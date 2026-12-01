import { parsePrice } from "./catalogDiscount";
import { formatOrderTotal } from "./orderMoney";

export const MIN_PROMO_AMOUNT_DH = 100;
export const MAX_PROMO_AMOUNT_DH = 600;
export const normalizePromoCode = (code: string) => code.trim().toUpperCase();
export type PromoDefinition = {
  code: string;
  amountDh: number;
  scope: "all" | "selected";
  productIds: number[];
  active: boolean;
};
export type OrderPricing = {
  promoCode: string | null;
  discountPerUnit: number;
  discountTotal: string;
  subtotal: string;
  total: string;
  unitPrice: string;
};
const dh = (cents: number) => `${(cents / 100).toLocaleString("en-US", { minimumFractionDigits: cents % 100 ? 2 : 0, maximumFractionDigits: 2 })} DH`;

export function baseOrderPricing(price: string, quantity: number): OrderPricing {
  return { promoCode: null, discountPerUnit: 0, discountTotal: "0 DH", subtotal: formatOrderTotal(price, quantity), total: formatOrderTotal(price, quantity), unitPrice: price };
}

/** One fixed whole-DH discount per eligible scooter, taken off its current list price. */
export function promoOrderPricing(promo: PromoDefinition, product: { id: number; price: string; published: boolean }, quantity: number): OrderPricing | null {
  if (!promo.active || !product.published || !Number.isInteger(quantity) || quantity < 1 || quantity > 9) return null;
  if (!Number.isInteger(promo.amountDh) || promo.amountDh < MIN_PROMO_AMOUNT_DH || promo.amountDh > MAX_PROMO_AMOUNT_DH) return null;
  if (promo.scope !== "all" && (promo.scope !== "selected" || !promo.productIds.includes(product.id))) return null;
  const parsed = parsePrice(product.price);
  if (!parsed || parsed.currency !== "MAD") return null;
  const discount = promo.amountDh * 100;
  // Never make a COD scooter free, negative, or use DH against a foreign-currency price.
  if (discount >= parsed.cents) return null;
  return {
    promoCode: promo.code,
    discountPerUnit: promo.amountDh,
    discountTotal: dh(discount * quantity),
    subtotal: dh(parsed.cents * quantity),
    total: dh((parsed.cents - discount) * quantity),
    unitPrice: dh(parsed.cents - discount),
  };
}
