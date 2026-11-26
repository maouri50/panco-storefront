import { describe, expect, it } from "vitest";
import type { Product } from "./catalog";
import {
  addCartLine,
  filterAndSortCatalog,
  isDiscountedProduct,
  numericCatalogPrice,
  readCartLines,
  setCartLineQuantity,
  type CatalogFilters,
  type CartLine,
} from "./storefrontCatalog";

function product(
  overrides: Partial<Product> &
    Pick<Product, "slug" | "name" | "category" | "price">
): Product {
  return {
    image: "/item.jpg",
    gallery: ["/item.jpg"],
    swatches: [],
    colors: [],
    description: "A useful city product",
    highlights: [],
    ...overrides,
  };
}

const baseFilters: CatalogFilters = {
  query: "",
  category: "all",
  minPrice: "",
  maxPrice: "",
  saleOnly: false,
  savedOnly: false,
  savedSlugs: [],
};

const catalog = [
  product({
    slug: "scooter-1",
    name: "Vélo Urbain",
    category: "Mobilité",
    price: "2,490 MAD",
    was: "2,900 MAD",
    tag: "Sale",
  }),
  product({
    slug: "scooter-2",
    name: "City Comet",
    category: "Electric scooter",
    price: "1.250,50 MAD",
  }),
  product({
    slug: "helmet",
    name: "Casque léger",
    category: "Accessoires",
    price: "350 MAD",
    was: "300 MAD",
    tag: "Sale",
  }),
  product({
    slug: "new-managed",
    name: "Équipement vélo",
    category: "Équipement personnalisé",
    price: "980 MAD",
  }),
  product({
    slug: "unknown-price",
    name: "Mystery item",
    category: "Custom",
    price: "Price on request",
  }),
];

describe("numericCatalogPrice", () => {
  it("parses grouped MAD prices and decimal formats without confusing thousands with fractions", () => {
    expect(numericCatalogPrice("2,490 MAD")).toBe(2490);
    expect(numericCatalogPrice("1.250,50 MAD")).toBe(1250.5);
    expect(numericCatalogPrice("MAD 1,250.50")).toBe(1250.5);
    expect(numericCatalogPrice("1 250,50 MAD")).toBe(1250.5);
    expect(numericCatalogPrice("2490.75")).toBe(2490.75);
  });

  it("returns null for malformed, empty, negative, and non-finite prices", () => {
    expect(numericCatalogPrice(" ")).toBeNull();
    expect(numericCatalogPrice("Price on request")).toBeNull();
    expect(numericCatalogPrice("1,2,3 MAD")).toBeNull();
    expect(numericCatalogPrice("-50 MAD")).toBeNull();
    expect(numericCatalogPrice("9".repeat(400))).toBeNull();
  });
});

describe("filterAndSortCatalog", () => {
  it("preserves newest input order, supports exact raw categories, and includes managed/new products", () => {
    expect(filterAndSortCatalog(catalog, baseFilters, "newest")).toEqual(
      catalog
    );
    expect(
      filterAndSortCatalog(
        catalog,
        { ...baseFilters, category: "Équipement personnalisé" },
        "newest"
      ).map(item => item.slug)
    ).toEqual(["new-managed"]);
    expect(
      filterAndSortCatalog(
        catalog,
        { ...baseFilters, category: "équipement personnalisé" },
        "newest"
      )
    ).toEqual([]);
    expect(
      filterAndSortCatalog(
        catalog,
        { ...baseFilters, category: "all" },
        "newest"
      )
    ).toHaveLength(catalog.length);
  });

  it("searches name, category, and description case-insensitively with diacritic folding", () => {
    expect(
      filterAndSortCatalog(
        catalog,
        { ...baseFilters, query: "velo" },
        "newest"
      ).map(item => item.slug)
    ).toContain("scooter-1");
    expect(
      filterAndSortCatalog(
        catalog,
        { ...baseFilters, query: "ACCESSOIRES" },
        "newest"
      ).map(item => item.slug)
    ).toEqual(["helmet"]);
    expect(
      filterAndSortCatalog(
        catalog,
        { ...baseFilters, query: "city" },
        "newest"
      ).map(item => item.slug)
    ).toEqual(catalog.map(item => item.slug));
    expect(
      filterAndSortCatalog(
        catalog,
        { ...baseFilters, query: "léger" },
        "newest"
      ).map(item => item.slug)
    ).toEqual(["helmet"]);
  });

  it("applies price bounds to parsed grouped prices and excludes invalid prices only when bounded", () => {
    expect(
      filterAndSortCatalog(
        catalog,
        { ...baseFilters, minPrice: "1.000 MAD", maxPrice: "2,500 MAD" },
        "newest"
      ).map(item => item.slug)
    ).toEqual(["scooter-1", "scooter-2"]);
    expect(
      filterAndSortCatalog(
        catalog,
        { ...baseFilters, minPrice: "500" },
        "newest"
      ).map(item => item.slug)
    ).not.toContain("unknown-price");
    expect(filterAndSortCatalog(catalog, baseFilters, "newest")).toContain(
      catalog[4]
    );
  });

  it("only treats a product as discounted when the real was-price is greater than current", () => {
    expect(isDiscountedProduct(catalog[0]!)).toBe(true);
    expect(isDiscountedProduct(catalog[2]!)).toBe(false);
    expect(
      isDiscountedProduct(
        product({
          slug: "tag-only",
          name: "Tagged",
          category: "Custom",
          price: "10 MAD",
          tag: "Sale",
        })
      )
    ).toBe(false);
    expect(
      isDiscountedProduct(
        product({
          slug: "bad-was",
          name: "Bad",
          category: "Custom",
          price: "10 MAD",
          was: "unknown",
          tag: "Sale",
        })
      )
    ).toBe(false);
    expect(
      filterAndSortCatalog(
        catalog,
        { ...baseFilters, saleOnly: true },
        "newest"
      ).map(item => item.slug)
    ).toEqual(["scooter-1"]);
  });

  it("filters saved slugs and sorts stably by numeric price/name, putting invalid prices last", () => {
    expect(
      filterAndSortCatalog(
        catalog,
        {
          ...baseFilters,
          savedOnly: true,
          savedSlugs: ["helmet", "new-managed"],
        },
        "newest"
      ).map(item => item.slug)
    ).toEqual(["helmet", "new-managed"]);
    expect(
      filterAndSortCatalog(catalog, baseFilters, "price-asc").map(
        item => item.slug
      )
    ).toEqual([
      "helmet",
      "new-managed",
      "scooter-2",
      "scooter-1",
      "unknown-price",
    ]);
    expect(
      filterAndSortCatalog(catalog, baseFilters, "price-desc").map(
        item => item.slug
      )
    ).toEqual([
      "scooter-1",
      "scooter-2",
      "new-managed",
      "helmet",
      "unknown-price",
    ]);

    const tied = [
      product({
        slug: "first",
        name: "Éclair",
        category: "A",
        price: "100 MAD",
      }),
      product({
        slug: "second",
        name: "Eclair",
        category: "B",
        price: "100 MAD",
      }),
      product({
        slug: "third",
        name: "Apple",
        category: "C",
        price: "100 MAD",
      }),
    ];
    expect(
      filterAndSortCatalog(tied, baseFilters, "price-asc").map(
        item => item.slug
      )
    ).toEqual(["first", "second", "third"]);
    expect(
      filterAndSortCatalog(tied, baseFilters, "name").map(item => item.slug)
    ).toEqual(["third", "first", "second"]);
    expect(catalog.map(item => item.slug)).toEqual([
      "scooter-1",
      "scooter-2",
      "helmet",
      "new-managed",
      "unknown-price",
    ]);
  });
});

describe("cart line utilities", () => {
  it("adds products as new quantity-one lines, increments existing lines, and does not mutate inputs", () => {
    const original: CartLine[] = [{ slug: "existing", quantity: 4 }];
    const once = addCartLine(original, "new-product");
    expect(once).toEqual([
      { slug: "existing", quantity: 4 },
      { slug: "new-product", quantity: 1 },
    ]);
    expect(addCartLine(once, "existing")).toEqual([
      { slug: "existing", quantity: 5 },
      { slug: "new-product", quantity: 1 },
    ]);
    expect(original).toEqual([{ slug: "existing", quantity: 4 }]);
  });

  it("deduplicates, clamps quantities to 1..9, and removes lines at zero or below", () => {
    expect(
      addCartLine(
        [
          { slug: "same", quantity: 8 },
          { slug: "same", quantity: 3 },
        ],
        "same"
      )
    ).toEqual([{ slug: "same", quantity: 9 }]);
    expect(setCartLineQuantity([{ slug: "s", quantity: 1 }], "s", 50)).toEqual([
      { slug: "s", quantity: 9 },
    ]);
    expect(setCartLineQuantity([], "s", -1)).toEqual([]);
    expect(
      setCartLineQuantity(
        [
          { slug: "s", quantity: 2 },
          { slug: "keep", quantity: 1 },
        ],
        "s",
        0
      )
    ).toEqual([{ slug: "keep", quantity: 1 }]);
    expect(setCartLineQuantity([{ slug: "s", quantity: 2 }], "s", 0.5)).toEqual(
      [{ slug: "s", quantity: 1 }]
    );
  });

  it("safely parses object or JSON storage values, sums duplicate slugs with a cap, and rejects malformed input", () => {
    expect(
      readCartLines(
        JSON.stringify({
          lines: [
            { slug: " scooter ", quantity: 4 },
            { slug: "scooter", quantity: 8 },
            { slug: "bad", quantity: 0 },
            { slug: "unsafe", quantity: Number.MAX_SAFE_INTEGER + 1 },
            null,
          ],
        })
      )
    ).toEqual([{ slug: "scooter", quantity: 9 }]);
    expect(
      readCartLines([
        { slug: "a", quantity: 2 },
        { slug: "b", quantity: 1 },
      ])
    ).toEqual([
      { slug: "a", quantity: 2 },
      { slug: "b", quantity: 1 },
    ]);
    expect(readCartLines("not json")).toEqual([]);
    expect(readCartLines("null")).toEqual([]);
    expect(readCartLines({ lines: "not an array" })).toEqual([]);
    expect(readCartLines(undefined)).toEqual([]);
  });

  it("limits storage/cart slugs to a reasonable number of unique products", () => {
    const entries = Array.from({ length: 150 }, (_, index) => ({
      slug: `product-${index}`,
      quantity: 1,
    }));
    expect(readCartLines({ lines: entries })).toHaveLength(100);
    expect(
      addCartLine(readCartLines({ lines: entries }), "new-product")
    ).toHaveLength(100);
  });
});
