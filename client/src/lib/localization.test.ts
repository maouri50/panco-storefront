import { describe, expect, it } from "vitest";
import { normalizeLocale } from "@/contexts/LocaleContext";
import { homeCopy, localizeProduct, productCopy } from "@/lib/localization";
import { catalogProducts } from "@/lib/catalog";

describe("Locale helpers", () => {
  it("defaults missing or unsupported stored locales to English", () => {
    expect(normalizeLocale(null)).toBe("en");
    expect(normalizeLocale("de")).toBe("en");
    for (const locale of ["en", "ar", "fr"]) expect(normalizeLocale(locale)).toBe(locale);
  });
  it("keeps product identity, images and MAD price while supplying Arabic and French scooter labels", () => {
    for (const product of catalogProducts) {
      const ar = localizeProduct(product, "ar");
      const fr = localizeProduct(product, "fr");
      expect(ar.slug).toBe(product.slug);
      expect(fr.slug).toBe(product.slug);
      expect(ar.price).toBe(product.price);
      expect(fr.image).toBe(product.image);
      expect(ar.category).toContain("كهربائي");
      expect(fr.category).toContain("électrique");
      expect(JSON.stringify(ar)).not.toMatch(/جلد|محفظة/);
      expect(JSON.stringify(fr)).not.toMatch(/cuir|maroquinerie/i);
    }
    expect(localizeProduct(catalogProducts[0], "ar").colors[0]?.name).toBe("رمادي غرافيتي");
  });
  it("provides three electric-mobility campaigns and meaningful headings in each supported locale", () => {
    for (const locale of ["en", "fr", "ar"] as const) {
      expect(homeCopy[locale].hero).toHaveLength(3);
      expect(homeCopy[locale].everyday.length).toBeGreaterThan(0);
      expect(JSON.stringify(homeCopy[locale])).not.toMatch(/leather|maroquinerie|cuir|جلد/i);
    }
  });
  it("retains honest reviews labels without fabricated feedback", () => {
    expect(productCopy.en.customerNotes).toBe("Reviews");
    expect(productCopy.en.noNotes).toContain("reviews");
    expect(productCopy.fr.customerNotes).toBe("Avis");
    expect(productCopy.ar.customerNotes).toBe("التقييمات");
  });
});
