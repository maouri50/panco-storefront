import { describe, expect, it, vi } from "vitest";
import { render } from "../client/src/entry-server";
import type { SsrPrefetch } from "../client/src/ssr/prefetch";
import { localizeProduct } from "../client/src/lib/localization";
import { buildPageSeo, SITE_ORIGIN } from "../shared/seo";
import { partsFinderModels } from "../shared/partsFinderModels";
import { buildSitemap } from "./seoRoutes";
import { isWheelchairProduct, wheelchairSeeds } from "../shared/wheelchairCatalog";
import type { Product } from "../client/src/lib/catalog";

const scooter: Product & { published: boolean; displayOrder: number } = {
  slug: "bison-gt-800w", name: "BISON GT 800W", category: "ECOXTREM", price: "7,990 DH",
  image: "https://images.example.com/bison.jpg", gallery: ["https://images.example.com/bison.jpg"],
  swatches: ["#222222"], colors: [{ name: "Black", color: "#222222", image: "https://images.example.com/bison.jpg" }],
  description: "Electric scooter model.", highlights: ["Scooter specification"], published: true, displayOrder: 1,
};
const wheelchair: Product & { published: boolean; displayOrder: number } = {
  slug: wheelchairSeeds[0]!.slug, name: wheelchairSeeds[0]!.name, category: wheelchairSeeds[0]!.category,
  price: wheelchairSeeds[0]!.price, image: "https://images.example.com/chair.jpg", gallery: ["https://images.example.com/chair.jpg"],
  swatches: ["#343b3e"], colors: [{ name: "BMW grey finish · black cushion", color: "#343b3e", image: "https://images.example.com/chair.jpg" }],
  description: wheelchairSeeds[0]!.description, highlights: wheelchairSeeds[0]!.highlights, published: true, displayOrder: 910,
};
const announcement = { enabled: true, messages: ["Welcome"], backgroundColor: "#18362a", textColor: "#ffffff", fontStyle: "mono" as const, rotationSeconds: 4 };
const prefetch = (): SsrPrefetch => ({ catalog: vi.fn(async () => [scooter, wheelchair]), announcement: vi.fn(async () => announcement) });

describe("J&J Mobility wheelchair collection", () => {
  it("contains the eight distinct models and only the retail prices supplied in green", () => {
    expect(wheelchairSeeds.map(item => item.price)).toEqual([
      "8,790 DH", "10,990 DH", "6,990 DH", "9,990 DH", "8,290 DH", "11,900 DH", "9,490 DH", "7,490 DH",
    ]);
    expect(new Set(wheelchairSeeds.map(item => item.slug)).size).toBe(8);
    expect(wheelchairSeeds.every(item => item.category === "Electric wheelchair")).toBe(true);
    expect(wheelchairSeeds.every(item => !("was" in item))).toBe(true);
    expect(wheelchairSeeds.map(item => item.name).join(" ")).not.toMatch(/wholesale|prix en gros|prix d'achat/i);
    expect(wheelchairSeeds.find(item => item.name.includes("500111 · Lithium"))!.highlights).toContain("Lithium battery: 24 V · 20 Ah");
    expect(wheelchairSeeds.find(item => item.name.includes("500111 · Lead-acid"))!.highlights).toContain("Lead-acid battery: 24 V · 20 Ah");
    for (const slug of ["jjw-600113-electric-wheelchair", "jjw-600183-electric-wheelchair"]) {
      expect(wheelchairSeeds.find(item => item.slug === slug)!.highlights).not.toContain("Lithium battery: 24 V · 20 Ah");
      expect(wheelchairSeeds.find(item => item.slug === slug)!.highlights).toContain("Battery capacity: 20 Ah");
    }
  });

  it("recognizes English, French and Arabic wheelchair category labels", () => {
    expect(isWheelchairProduct({ name: "JJW-500111", category: "Electric wheelchair" })).toBe(true);
    expect(isWheelchairProduct({ name: "JJW-500111", category: "Fauteuil roulant électrique" })).toBe(true);
    expect(isWheelchairProduct({ name: "JJW-500111", category: "كرسي متحرك كهربائي" })).toBe(true);
    expect(isWheelchairProduct({ name: "BISON GT 800W", category: "ECOXTREM" })).toBe(false);
  });

  it("keeps wheelchair models out of the scooter selector and spare-parts finder", () => {
    expect(partsFinderModels([scooter, wheelchair]).map(item => item.slug)).toEqual(["bison-gt-800w"]);
  });

  it("localizes wheelchair specifications and category labels without inventing voltage", () => {
    const twentyAmp = { ...wheelchair, slug: "jjw-600113-electric-wheelchair", name: "J&J Mobility JJW-600113", highlights: ["Dual motors: 2 × 250 W", "Battery capacity: 20 Ah", "Net weight: 33.34 kg"] };
    const fr = localizeProduct(twentyAmp, "fr");
    const ar = localizeProduct(twentyAmp, "ar");
    expect(fr.category).toBe("Fauteuil roulant électrique");
    expect(fr.highlights).toContain("Capacité de la batterie : 20 Ah");
    expect(fr.highlights.join(" ")).not.toContain("24 V");
    expect(ar.category).toBe("كرسي متحرك كهربائي");
    expect(ar.highlights.join(" ")).toContain("20 Ah");
    expect(ar.highlights.join(" ")).not.toContain("24 V");
  });

  it("generates localized collection metadata and an electric-wheelchair product title", () => {
    for (const locale of ["en", "fr", "ar"] as const) {
      const head = buildPageSeo(`/wheelchairs?lang=${locale}`, locale, [scooter, wheelchair], true);
      expect(head.title.toLowerCase()).toContain(locale === "fr" ? "fauteuil" : locale === "ar" ? "كراسي" : "wheelchair");
      expect(head.canonicalPath).toBe(locale === "en" ? "/wheelchairs" : `/wheelchairs?lang=${locale}`);
      expect(head.notFound).not.toBe(true);
    }
    const productHead = buildPageSeo(`/products/${wheelchair.slug}`, "en", [scooter, wheelchair], true);
    expect(productHead.title).toContain("Electric wheelchair");
    expect(productHead.structuredData?.[0]?.category).toBe("Electric wheelchair");
    expect(productHead.structuredData?.[0]?.offers).toMatchObject({ price: "8790.00", priceCurrency: "MAD" });
  });

  it("lists the wheelchair collection and product images without creating scooter parts URLs", () => {
    const sitemap = buildSitemap([scooter, wheelchair]);
    expect(sitemap).toContain(`${SITE_ORIGIN}/wheelchairs`);
    expect(sitemap).toContain(`${SITE_ORIGIN}/wheelchairs?lang=fr`);
    expect(sitemap).toContain(`${SITE_ORIGIN}/products/${wheelchair.slug}`);
    expect(sitemap).not.toContain(`/trouver-mes-pieces/${wheelchair.slug}`);
    expect(sitemap).toContain(`${SITE_ORIGIN}/trouver-mes-pieces/${scooter.slug}`);
  });

  it("server-renders a separate wheelchair collection and leaves scooters on the home page", async () => {
    const collection = await render("/wheelchairs?lang=fr", prefetch());
    expect(collection.head.title).toContain("Fauteuils roulants");
    expect(collection.head.canonicalPath).toBe("/wheelchairs?lang=fr");
    expect(collection.html).toContain("J&amp;J Mobility JJW-500111-52");
    expect(collection.html).toContain("8,790 DH");
    expect(collection.html).not.toContain("BISON GT 800W");

    const home = await render("/", prefetch());
    expect(home.html).toContain("BISON GT 800W");
    expect(home.html).not.toContain("JJW-500111-52");
  });
});
