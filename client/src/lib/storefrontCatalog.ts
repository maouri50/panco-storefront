import type { Product } from "./catalog";

export type CatalogSort = "newest" | "price-asc" | "price-desc" | "name";

export type CatalogFilters = {
  query: string;
  category: string;
  minPrice: string;
  maxPrice: string;
  saleOnly: boolean;
  savedOnly: boolean;
  savedSlugs: string[];
};

export type CartLine = { slug: string; quantity: number };

const MAX_CART_LINES = 100;
const MAX_SLUG_LENGTH = 200;

/**
 * Parse a display price into its numeric amount without mistaking grouped
 * thousands for decimal fractions (for example, "2,490 MAD" is 2490).
 */
export function numericCatalogPrice(price: string): number | null {
  if (typeof price !== "string" || !price.trim()) return null;

  const match = price
    .trim()
    .match(/^(\D*?)(\d(?:[\d\s\u00a0\u202f.,]*\d)?)([^\d]*)$/);
  if (!match) return null;

  const [, prefix, raw, suffix] = match;
  // A minus sign in a currency/prefix segment must not become a positive price.
  if (prefix.includes("-") || suffix.includes("-")) return null;

  let numeric = raw.replace(/[\s\u00a0\u202f]/g, "");
  const comma = numeric.lastIndexOf(",");
  const dot = numeric.lastIndexOf(".");

  if (comma !== -1 && dot !== -1) {
    const decimal = comma > dot ? "," : ".";
    const grouping = decimal === "," ? "." : ",";
    numeric = numeric.split(grouping).join("").replace(decimal, ".");
  } else if (comma !== -1 || dot !== -1) {
    const separator = comma !== -1 ? "," : ".";
    const parts = numeric.split(separator);
    const grouped =
      parts[0].length >= 1 &&
      parts[0].length <= 3 &&
      parts.slice(1).every(part => part.length === 3);
    numeric = grouped
      ? parts.join("")
      : parts.length === 2
        ? parts.join(".")
        : "invalid";
  }

  if (!/^\d+(\.\d+)?$/.test(numeric)) return null;
  const amount = Number(numeric);
  return Number.isFinite(amount) ? amount : null;
}

export function isDiscountedPrice(price: string, was?: string | null): boolean {
  if (!was) return false;
  const currentPrice = numericCatalogPrice(price);
  const previousPrice = numericCatalogPrice(was);
  return (
    currentPrice !== null &&
    previousPrice !== null &&
    previousPrice > currentPrice
  );
}

export function isDiscountedProduct(product: Product): boolean {
  return isDiscountedPrice(product.price, product.was);
}

function foldText(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

function parseOptionalPrice(value: string): number | null {
  return value.trim() ? numericCatalogPrice(value) : null;
}

export function filterAndSortCatalog(
  products: Product[],
  filters: CatalogFilters,
  sort: CatalogSort
): Product[] {
  const query = foldText(filters.query.trim());
  const minPrice = parseOptionalPrice(filters.minPrice);
  const maxPrice = parseOptionalPrice(filters.maxPrice);
  const savedSlugs = new Set(filters.savedSlugs);

  const filtered = products.filter(product => {
    if (
      filters.category &&
      filters.category !== "all" &&
      product.category !== filters.category
    )
      return false;
    if (filters.saleOnly && !isDiscountedProduct(product)) return false;
    if (filters.savedOnly && !savedSlugs.has(product.slug)) return false;

    if (query) {
      const searchable = foldText(
        `${product.name} ${product.category} ${product.description}`
      );
      if (!searchable.includes(query)) return false;
    }

    if (minPrice !== null || maxPrice !== null) {
      const price = numericCatalogPrice(product.price);
      if (price === null) return false;
      if (minPrice !== null && price < minPrice) return false;
      if (maxPrice !== null && price > maxPrice) return false;
    }

    return true;
  });

  // `newest` means retaining canonical catalog order; decorating every other
  // sort also guarantees deterministic stability for ties and invalid prices.
  if (sort === "newest") return filtered;

  return filtered
    .map((product, index) => ({ product, index }))
    .sort((left, right) => {
      let comparison = 0;
      if (sort === "name") {
        comparison = foldText(left.product.name).localeCompare(
          foldText(right.product.name)
        );
      } else {
        const leftPrice = numericCatalogPrice(left.product.price);
        const rightPrice = numericCatalogPrice(right.product.price);
        if (leftPrice === null && rightPrice !== null) return 1;
        if (leftPrice !== null && rightPrice === null) return -1;
        if (leftPrice !== null && rightPrice !== null) {
          comparison = leftPrice - rightPrice;
          if (sort === "price-desc") comparison *= -1;
        }
      }
      return comparison || left.index - right.index;
    })
    .map(({ product }) => product);
}

function normalizedQuantity(quantity: number): number {
  if (!Number.isFinite(quantity)) return 1;
  return Math.min(9, Math.max(1, Math.trunc(quantity)));
}

function normalizedCartLines(lines: CartLine[]): CartLine[] {
  const result: CartLine[] = [];
  const indexes = new Map<string, number>();

  for (const line of lines) {
    if (!line || typeof line.slug !== "string") continue;
    const slug = line.slug.trim();
    if (
      !slug ||
      slug.length > MAX_SLUG_LENGTH ||
      !Number.isFinite(line.quantity)
    )
      continue;
    const quantity = Math.trunc(line.quantity);
    if (quantity <= 0) continue;

    const existingIndex = indexes.get(slug);
    if (existingIndex !== undefined) {
      result[existingIndex]!.quantity = Math.min(
        9,
        result[existingIndex]!.quantity + quantity
      );
    } else if (result.length < MAX_CART_LINES) {
      indexes.set(slug, result.length);
      result.push({ slug, quantity: Math.min(9, quantity) });
    }
  }

  return result;
}

/** Add one unit of a product, starting new products at one independently. */
export function addCartLine(lines: CartLine[], slug: string): CartLine[] {
  const cleanSlug = typeof slug === "string" ? slug.trim() : "";
  if (!cleanSlug || cleanSlug.length > MAX_SLUG_LENGTH)
    return normalizedCartLines(lines);

  const result = normalizedCartLines(lines);
  const existing = result.find(line => line.slug === cleanSlug);
  if (existing) {
    existing.quantity = Math.min(9, existing.quantity + 1);
  } else if (result.length < MAX_CART_LINES) {
    result.push({ slug: cleanSlug, quantity: 1 });
  }
  return result;
}

/** Set a product quantity; zero or less removes it from the cart. */
export function setCartLineQuantity(
  lines: CartLine[],
  slug: string,
  quantity: number
): CartLine[] {
  const cleanSlug = typeof slug === "string" ? slug.trim() : "";
  if (!cleanSlug) return normalizedCartLines(lines);
  if (Number.isFinite(quantity) && quantity <= 0) {
    return normalizedCartLines(lines).filter(line => line.slug !== cleanSlug);
  }

  const result = normalizedCartLines(lines);
  const existing = result.find(line => line.slug === cleanSlug);
  if (existing) {
    existing.quantity = normalizedQuantity(quantity);
  } else if (result.length < MAX_CART_LINES) {
    result.push({ slug: cleanSlug, quantity: normalizedQuantity(quantity) });
  }
  return result;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  if (typeof value !== "object" || value === null || Array.isArray(value))
    return false;
  const prototype = Object.getPrototypeOf(value);
  return prototype === Object.prototype || prototype === null;
}

/** Read JSON/localStorage data defensively and return unique, bounded cart lines. */
export function readCartLines(value: unknown): CartLine[] {
  try {
    let parsed = value;
    if (typeof parsed === "string") {
      if (!parsed.trim()) return [];
      parsed = JSON.parse(parsed) as unknown;
    }

    let rawLines: unknown;
    if (Array.isArray(parsed)) {
      rawLines = parsed;
    } else if (isRecord(parsed)) {
      rawLines = parsed.lines;
    } else {
      return [];
    }
    if (!Array.isArray(rawLines)) return [];

    const accepted: CartLine[] = [];
    for (const entry of rawLines) {
      if (!isRecord(entry)) continue;
      const slug = entry.slug;
      const quantity = entry.quantity;
      if (
        typeof slug !== "string" ||
        !slug.trim() ||
        slug.trim().length > MAX_SLUG_LENGTH ||
        typeof quantity !== "number" ||
        !Number.isSafeInteger(quantity) ||
        quantity <= 0
      ) {
        continue;
      }
      accepted.push({ slug: slug.trim(), quantity });
    }
    return normalizedCartLines(accepted);
  } catch {
    return [];
  }
}
