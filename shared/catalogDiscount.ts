import { isOrderablePrice } from "./orderMoney";

export const DISCOUNT_PERCENTAGES = [
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 20, 30, 40, 50, 60, 70,
] as const;
export type DiscountPercentage = (typeof DISCOUNT_PERCENTAGES)[number];
export const FIXED_DISCOUNT_MIN_DH = 50;
export const FIXED_DISCOUNT_MAX_DH = 500;
export type DiscountTarget = { scope: "one"; id: number } | { scope: "all" };
export type DiscountPrice = { price: string; was?: string | null };
export type DiscountChange = { price: string; was: string | null };

type ParsedPrice = {
  cents: number;
  prefix: string;
  suffix: string;
  currency: string;
};
export function parsePrice(price: string): ParsedPrice | null {
  if (!isOrderablePrice(price)) return null;
  const match = price
    .trim()
    .match(/^(\D*?)(\d(?:[\d\s\u00a0\u202f.,]*\d)?)([^\d]*)$/);
  if (!match) return null;
  const [, prefix, raw, suffix] = match;
  let numeric = raw.replace(/[\s\u00a0\u202f]/g, "");
  const comma = numeric.lastIndexOf(",");
  const dot = numeric.lastIndexOf(".");
  if (comma !== -1 && dot !== -1) {
    const decimal = comma > dot ? "," : ".";
    numeric = numeric
      .split(decimal === "," ? "." : ",")
      .join("")
      .replace(decimal, ".");
  } else if (comma !== -1 || dot !== -1) {
    const separator = comma !== -1 ? "," : ".";
    const parts = numeric.split(separator);
    const grouped =
      parts[0].length <= 3 && parts.slice(1).every(part => part.length === 3);
    numeric = grouped
      ? parts.join("")
      : parts.length === 2
        ? parts.join(".")
        : "invalid";
  }
  if (!/^\d+(?:\.\d{1,2})?$/.test(numeric)) return null;
  const [whole, fraction = ""] = numeric.split(".");
  const cents = Number(whole) * 100 + Number(fraction.padEnd(2, "0"));
  if (
    !Number.isSafeInteger(cents) ||
    cents <= 0 ||
    cents > Number.MAX_SAFE_INTEGER / 100
  )
    return null;
  const currencies = [prefix, suffix]
    .map(value => value.trim().toUpperCase())
    .filter(Boolean);
  const normalized = currencies.map(value => (value === "$" ? "USD" : "MAD"));
  if (new Set(normalized).size > 1) return null;
  return { cents, prefix, suffix, currency: normalized[0] || "" };
}

function originalPrice(item: DiscountPrice): string | null {
  const current = parsePrice(item.price);
  if (!current) return null;
  const previous = item.was ? parsePrice(item.was) : null;
  return previous &&
    previous.currency === current.currency &&
    previous.cents > current.cents
    ? item.was!.trim()
    : item.price.trim();
}

/** Changing 20% to 30% replaces the discount from the original price, never stacks it. */
export function calculateCatalogDiscount(
  item: DiscountPrice,
  percentage: number
): DiscountChange | null {
  if (!(DISCOUNT_PERCENTAGES as readonly number[]).includes(percentage))
    throw new Error("Choose 1%–10% or 20%–70% in steps of 10%.");
  const original = originalPrice(item);
  if (!original) return null;
  const parsed = parsePrice(original)!;
  const cents = Math.round((parsed.cents * (100 - percentage)) / 100);
  if (cents <= 0 || cents >= parsed.cents) return null;
  const amount = (cents / 100).toLocaleString("en-US", {
    minimumFractionDigits: cents % 100 ? 2 : 0,
    maximumFractionDigits: 2,
  });
  return { price: `${parsed.prefix}${amount}${parsed.suffix}`, was: original };
}

/** Apply a fixed whole-DH reduction to the original price without stacking. */
export function calculateCatalogFixedDiscount(
  item: DiscountPrice,
  amountDh: number
): DiscountChange | null {
  if (
    !Number.isInteger(amountDh) ||
    amountDh < FIXED_DISCOUNT_MIN_DH ||
    amountDh > FIXED_DISCOUNT_MAX_DH
  )
    return null;
  const original = originalPrice(item);
  if (!original) return null;
  const parsed = parsePrice(original)!;
  if (parsed.currency !== "MAD") return null;
  const cents = parsed.cents - amountDh * 100;
  if (cents <= 0) return null;
  const amount = (cents / 100).toLocaleString("en-US", {
    minimumFractionDigits: cents % 100 ? 2 : 0,
    maximumFractionDigits: 2,
  });
  return { price: `${parsed.prefix}${amount}${parsed.suffix}`, was: original };
}

/** Restore only a genuine same-currency previous price; never guess an unconfirmed price. */
export function removeCatalogDiscount(
  item: DiscountPrice
): DiscountChange | null {
  const current = parsePrice(item.price);
  const previous = item.was ? parsePrice(item.was) : null;
  if (
    !current ||
    !previous ||
    current.currency !== previous.currency ||
    previous.cents <= current.cents
  )
    return null;
  return { price: item.was!.trim(), was: null };
}
