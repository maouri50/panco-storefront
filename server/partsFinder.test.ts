import { describe, expect, it, vi } from "vitest";
import { render } from "../client/src/entry-server";
import type { SsrPrefetch } from "../client/src/ssr/prefetch";
import { buildSitemap } from "./seoRoutes";
import { partsFinderModels } from "../shared/partsFinderModels";
import { BISON_REFERENCE_PARTS, BISON_REFERENCE_PHOTO } from "../shared/bisonReferenceParts";

function product(
  id: number,
  slug: string,
  name: string,
  category: string,
  overrides: Record<string, unknown> = {},
) {
  const image = `https://images.example.com/${slug}.jpg`;
  return {
    id,
    slug,
    name,
    category,
    price: "Price to confirm",
    image,
    gallery: [image],
    swatches: ["#222222"],
    colors: [{ name: "Black", color: "#222222", image }],
    description: `${name} catalog record.`,
    highlights: ["Confirm compatibility before ordering"],
    published: true,
    displayOrder: id,
    ...overrides,
  };
}

// Deliberately place 1000W first: the root finder should choose the named 800W
// default rather than whichever eligible product happens to be first.
const bison1000 = product(1, "bison-gt-1000w", "BISON GT 1000W", "ECOXTREM");
const preview = product(2, "bison-gt-preview", "BISON GT Preview", "Electric scooter", {
  tag: "Preview model",
});
const accessory = product(3, "charger-800w", "Bison 800W Charger", "Accessories");
const bison800 = product(4, "bison-gt-800w", "BISON GT 800W", "ECOXTREM");
const records = [bison1000, preview, accessory, bison800];
const announcement = {
  enabled: true,
  messages: ["Welcome"],
  backgroundColor: "#18362a",
  textColor: "#ffffff",
  fontStyle: "mono" as const,
  rotationSeconds: 4,
};
const prefetch = (): SsrPrefetch => ({
  catalog: vi.fn(async () => records),
  announcement: vi.fn(async () => announcement),
});

function options(html: string) {
  return Array.from(html.matchAll(/<option\b([^>]*)>(.*?)<\/option>/g), match => ({
    attributes: match[1] ?? "",
    label: (match[2] ?? "").replace(/&amp;/g, "&"),
  }));
}

describe("Parts Finder server rendering", () => {
  it("defaults the root to BISON GT 800W when both real 800W and 1000W models exist", async () => {
    const result = await render("/trouver-mes-pieces", prefetch());
    const selectedOption = options(result.html).find(option => /\bselected(?:=|\s|$)/.test(option.attributes));

    expect(selectedOption).toMatchObject({
      attributes: expect.stringContaining('value="bison-gt-800w"'),
      label: "BISON GT 800W",
    });
    expect(result.html).toContain("BISON GT 800W");
    expect(result.head.notFound).not.toBe(true);
  });

  it("renders an unknown model URL as not found instead of silently showing another scooter", async () => {
    const result = await render("/trouver-mes-pieces/not-a-catalog-model", prefetch());

    expect(result.head).toMatchObject({ notFound: true, noindex: true });
    expect(result.html).toContain("No scooter models are available right now.");
    expect(options(result.html)).toHaveLength(0);
    expect(result.html).not.toContain("BISON GT 800W");
    expect(result.html).not.toContain("BISON GT 1000W");
  });

  it("offers only real scooter models, excluding preview records and catalog accessories", async () => {
    const result = await render("/trouver-mes-pieces", prefetch());
    const renderedOptions = options(result.html);

    expect(renderedOptions.map(option => option.attributes.match(/value="([^"]*)"/)?.[1])).toEqual([
      "bison-gt-1000w",
      "bison-gt-800w",
    ]);
    expect(result.html).not.toContain("BISON GT Preview");
    expect(renderedOptions.some(option => option.label.includes("Charger"))).toBe(false);
    expect(result.html).toContain("02</b>");
    expect(result.html).toContain("models in the Interpanco catalog");
  });

  it("renders the finder copy in the requested French and Arabic locales", async () => {
    const french = await render("/trouver-mes-pieces?lang=fr", prefetch());
    expect(french.html).toContain("Quelle pièce voulez-vous remplacer ?");
    expect(french.html).toContain("Votre modèle de trottinette");
    expect(french.html).toContain('dir="ltr"');
    expect(french.head.locale).toBe("fr");

    const arabic = await render("/trouver-mes-pieces?lang=ar", prefetch());
    expect(arabic.html).toContain("أين تحتاج إلى قطعة؟");
    expect(arabic.html).toContain('dir="rtl"');
    expect(arabic.head.locale).toBe("ar");
  });
  it("prefills the selected Bison part inquiry and requires a phone number", async () => {
    const result = await render("/contact?product=bison-gt-1000w&part=Wheels%20%26%20rims&lang=en", prefetch());
    expect(result.html).toContain('name="phone"');
    expect(result.html).toContain('type="tel"');
    expect(result.html).toContain('required="" type="tel"');
    expect(result.html).toContain("Wheels &amp; rims");
    expect(result.html).toContain("BISON GT 1000W");
  });
  it("keeps no-database previews useful with verified model/photos but no stock or prices", async () => {
    const models = partsFinderModels([preview]);
    expect(models.map(model => model.slug)).toEqual(["bison-gt-800w", "bison-gt-1000w"]);
    expect(models[0]).not.toHaveProperty("price");
    const result = await render("/trouver-mes-pieces/bison-gt-800w?lang=fr", { ...prefetch(), catalog: async () => [] });
    expect(result.html).toContain("Bison GT 800W");
    expect(result.html).toContain(BISON_REFERENCE_PHOTO);
    expect(result.head.notFound).not.toBe(true);
  });
  it("renders 30 labelled visual reference cards on both Bison models without inventory claims", async () => {
    const result = await render("/trouver-mes-pieces/bison-gt-800w", prefetch());
    const result1000 = await render("/trouver-mes-pieces/bison-gt-1000w", prefetch());
    expect(BISON_REFERENCE_PARTS).toHaveLength(30);
    expect((result.html.match(/class="parts-reference-card"/g) ?? [])).toHaveLength(30);
    expect((result1000.html.match(/class="parts-reference-card"/g) ?? [])).toHaveLength(30);
    expect(result.html).toContain("Reference photos only—not confirmed fitment, stock or pricing");
    expect(result1000.html).toContain("Reference photos only—not confirmed fitment, stock or pricing");
    expect(result.html).toContain("Ask about this part");
    expect(result1000.html).toContain("Ask about this part");
    expect(result.html).not.toContain("In stock");
    expect(result1000.html).not.toContain("In stock");
  });
  it("uses the selected 1000W product photo and labels Bison parts as unverified references", async () => {
    const result = await render("/trouver-mes-pieces/bison-gt-1000w", prefetch());
    expect(result.html).toContain("BISON GT 1000W");
    expect(result.html).toContain(bison1000.image);
    expect(result.html).toContain("Reference photos only—not confirmed fitment, stock or pricing for this exact 800W or 1000W model.");
    expect(result.html).not.toContain(BISON_REFERENCE_PHOTO);
  });
  it("keeps accessory products in the sitemap but never generates accessory finder URLs", () => {
    const sitemap = buildSitemap(records);
    expect(sitemap).toContain("/products/charger-800w");
    expect(sitemap).not.toContain("/trouver-mes-pieces/charger-800w");
    expect(sitemap).toContain("/trouver-mes-pieces/bison-gt-800w");
  });
  it("shows a product finder entry only for real scooters", async () => {
    const scooter = await render("/products/bison-gt-800w", prefetch());
    const accessoryPage = await render("/products/charger-800w", prefetch());
    expect(scooter.html).toContain('class="parts-product-cta"');
    expect(accessoryPage.html).not.toContain('class="parts-product-cta"');
  });
  it("renders the Lupeo-style selector using real catalog scooters only", async () => {
    const result = await render("/ma-trottinette", prefetch());
    expect(result.head.title).toBe("Choose your scooter model | Interpanco");
    expect(result.html).toContain("Which scooter do you ride?");
    expect(result.html).toContain("ECOXTREM");
    expect(result.html).toContain("BISON GT 800W");
    expect(result.html).toContain("BISON GT 1000W");
    expect(result.html).not.toContain("BISON GT Preview");
    expect(result.html).not.toContain("Bison 800W Charger");
    expect(result.html).toContain("/trouver-mes-pieces/bison-gt-800w?lang=en");
    expect(result.head.notFound).not.toBe(true);
  });
  it("includes the selector page in each localized catalog sitemap", () => {
    const sitemap = buildSitemap(records);
    expect(sitemap).toContain("https://www.interpanco.com/ma-trottinette");
    expect(sitemap).toContain("https://www.interpanco.com/ma-trottinette?lang=fr");
    expect(sitemap).toContain("https://www.interpanco.com/ma-trottinette?lang=ar");
  });
  it("does not crash on an unknown percent-containing URL", async () => {
    const result = await render("/trouver-mes-pieces/%25", prefetch());
    expect(result.head.notFound).toBe(true);
    expect(options(result.html)).toHaveLength(0);
  });
});
