import { describe, expect, it } from "vitest";
import { catalogProducts, getProduct, isUsableProductImage, normalizeProductMedia, pancoAssetUrl } from "./catalog";
import { initialCatalogItems } from "../../../server/catalogDefaults";
import { scooterImages } from "@shared/scooterCatalog";

describe("Panco electric scooter catalog", () => {
  it("uses the same four distinct editable scooter records for frontend and server seeds", () => {
    expect(catalogProducts.map(p => p.slug)).toEqual(["panco-urban", "panco-city-pro", "panco-fold-x", "panco-cargo"]);
    expect(initialCatalogItems.map(({ published, displayOrder, ...p }) => p)).toEqual(catalogProducts);
    expect(new Set(catalogProducts.map(p => p.image)).size).toBe(4);
    for (const product of catalogProducts) {
      expect(product.price).toMatch(/MAD$/);
      expect(product.category).toContain("electric scooter");
      expect(product.image).toBe(product.gallery[0]);
      expect(product.gallery.length).toBeGreaterThan(0);
      expect(product.gallery.every(isUsableProductImage)).toBe(true);
      expect(product.description).toMatch(/Illustrative/i);
      expect(JSON.stringify(product)).not.toMatch(/leather|wallet|duffle|full-grain|hand-burnished/i);
      expect(getProduct(product.slug)).toBe(product);
    }
  });
  it("retains legacy upload compatibility without requiring it for new default images", () => {
    expect(pancoAssetUrl("/manus-storage/example.jpg")).toBe("/panco-media/example.jpg");
    expect(pancoAssetUrl("https://northshop-zgmh8cdf.manus.space/manus-storage/example.jpg")).toBe("/panco-media/example.jpg");
    expect(pancoAssetUrl(scooterImages.urban)).toBe(scooterImages.urban);
  });
  it("keeps uploaded URLs and replaces local computer paths with the primary image", () => {
    const primary = "/manus-storage/panco/catalog/new-scooter.jpg";
    const normalized = normalizeProductMedia({ ...catalogProducts[0], image: primary, gallery: ["C:\\Users\\Owner\\scooter.jpg"], colors: [{ name: "Black", color: "#222222", image: "C:\\Users\\Owner\\scooter.jpg" }] });
    expect(normalized.gallery).toEqual([primary]);
    expect(normalized.colors[0]?.image).toBe(primary);
    expect(isUsableProductImage("C:\\Users\\Owner\\scooter.jpg")).toBe(false);
  });
  it("supplies a standard variant and scooter photo when a managed record has no usable media", () => {
    const normalized = normalizeProductMedia({ ...catalogProducts[0], image: "invalid", gallery: [], swatches: ["#222222"], colors: [] });
    expect(normalized.image).toBe(scooterImages.urban);
    expect(normalized.colors).toEqual([{ name: "Standard", color: "#222222", image: scooterImages.urban }]);
  });
});
