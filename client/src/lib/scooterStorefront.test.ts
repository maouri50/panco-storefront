import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { localizeProduct } from "./localization";
import { catalogProducts } from "./catalog";

const home = readFileSync(
  new URL("../pages/Home.tsx", import.meta.url),
  "utf8"
);
const detail = readFileSync(
  new URL("../pages/ProductDetail.tsx", import.meta.url),
  "utf8"
);
const css = readFileSync(new URL("../index.css", import.meta.url), "utf8");

describe("scooter storefront owner-edit compatibility", () => {
  it("uses the full managed catalog and links products to their real detail routes", () => {
    expect(home).toMatch(
      /products\.map\(\(?product\)?\s*=>\s*localizeProduct\(product, locale\)\s*\)/
    );
    expect(home).toContain("filterAndSortCatalog(");
    expect(home).not.toContain("scooterSlugs.has");
    expect(home).not.toContain("starterSlugs");
    expect(home).not.toContain("scooterProducts.filter");
    expect(home).toContain("href={`/products/${product.slug}`}");
    expect(detail).toContain('useRoute("/products/:slug")');
    expect(detail).not.toContain(
      'category.toLowerCase().includes("electric scooter")'
    );
    expect(detail).not.toContain("scooterProducts.find");
    expect(detail).toContain("if (!requestedProduct)");
  });
  it("preserves owner-modified starter names, descriptions, highlights and tags in every locale", () => {
    const edited = {
      ...catalogProducts[0],
      name: "My actual scooter",
      description: "Owner supplied specs",
      highlights: ["Owner supplied detail"],
      tag: "New",
    };
    for (const locale of ["fr", "ar"] as const) {
      const translated = localizeProduct(edited, locale);
      expect(translated.name).toBe(edited.name);
      expect(translated.description).toBe(edited.description);
      expect(translated.highlights).toEqual(edited.highlights);
      expect(translated.tag).toBe(edited.tag);
    }
  });
  it("allows the mobile newsletter heading and consent to wrap instead of overflowing", () => {
    expect(css).toContain(
      ".product-footer__newsletter h2 { margin: 0; white-space: pre-line;"
    );
    expect(css).toContain(".product-footer__newsletter form { display: grid;");
  });
});
