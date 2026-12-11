import { describe, expect, it, vi } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { buildPageSeo, localeFromUrl, SITE_ORIGIN, type HeadMeta } from "../shared/seo";
import { composeHtml, buildHeadTags, fallbackHtml } from "./seoHtml";
import { buildSitemap, ROBOTS_TXT } from "./seoRoutes";
import type { SsrPrefetch } from "../client/src/ssr/prefetch";
import { render } from "../client/src/entry-server";

const product = {
  id: 9, slug: "kukirin-g2-pro", name: "KUKIRIN G2 PRO", category: "Trottinette électrique", price: "5,790 DH",
  image: "https://images.example.com/g2-1.jpg", gallery: ["https://images.example.com/g2-1.jpg", "https://images.example.com/g2-2.jpg", "https://images.example.com/g2-3.jpg"],
  swatches: ["#222222"], colors: [{ name: "Black", color: "#222222", image: "https://images.example.com/g2-1.jpg" }],
  description: "Model-specific description from the catalog.", highlights: ["Confirm equipment before ordering"], published: true, displayOrder: 1,
};
const announcement = { enabled: true, messages: ["Cash on Delivery available"], backgroundColor: "#18362a", textColor: "#ffffff", fontStyle: "mono" as const, rotationSeconds: 4 };
const prefetch = (): SsrPrefetch => ({ catalog: vi.fn(async () => [product]), announcement: vi.fn(async () => announcement) });
const template = '<html lang="<!--app-lang-->" dir="<!--app-dir-->"><head><!--app-head--></head><body><div id="root"><!--app-html--></div></body></html>';

function productData(head: HeadMeta) { return head.structuredData?.find(data => data["@type"] === "Product"); }

describe("Interpanco SEO metadata", () => {
  it("creates localized titles, self-canonical URLs, alternate languages, and no duplicate metadata", () => {
    for (const locale of ["en", "fr", "ar"] as const) {
      const head = buildPageSeo("/?utm_source=test", locale);
      const html = composeHtml(template, "<h1>Actual body</h1>", head, { queries: [] });
      expect((html.match(/<title>/g) ?? []).length).toBe(1);
      expect((html.match(/rel="canonical"/g) ?? []).length).toBe(1);
      expect(html).toContain(`lang="${locale}"`);
      expect(html).toContain('hreflang="fr"');
      expect(html).not.toContain("utm_source");
      expect(html).not.toContain("<!--app-");
    }
    expect(localeFromUrl("/?lang=fr")).toBe("fr");
    expect(localeFromUrl("/?lang=bad")).toBe("en");
  });
  it("uses the live MAD price and all product images without inventing availability or reviews", () => {
    const head = buildPageSeo("/products/kukirin-g2-pro", "fr", [product], true);
    expect(head.title).toContain("KUKIRIN G2 PRO");
    expect(head.canonicalPath).toBe("/products/kukirin-g2-pro?lang=fr");
    const data = productData(head)!;
    expect(data.image).toHaveLength(3);
    expect(data.offers).toMatchObject({ price: "5790.00", priceCurrency: "MAD" });
    expect(data).not.toHaveProperty("aggregateRating");
    expect(data.offers).not.toHaveProperty("availability");
    expect(data.offers).not.toHaveProperty("shippingDetails");
  });
  it("creates localized finder metadata without presenting third-party inventory as Interpanco offers", () => {
    const generic = buildPageSeo("/trouver-mes-pieces", "fr", [product], true);
    expect(generic.title).toContain("Trouver mes pièces");
    expect(generic.canonicalPath).toBe("/trouver-mes-pieces?lang=fr");
    const model = buildPageSeo("/trouver-mes-pieces/kukirin-g2-pro", "en", [product], true);
    expect(model.title).toContain("KUKIRIN G2 PRO");
    expect(model.canonicalPath).toBe("/trouver-mes-pieces/kukirin-g2-pro");
    expect(model.ogImage).toBe(product.image);
    expect(model).not.toHaveProperty("structuredData");
    expect(buildPageSeo("/trouver-mes-pieces/missing", "en", [product], true)).toMatchObject({ noindex: true, notFound: true });
  });
  it("never makes zero, unknown, USD or illustrative starter prices into merchant offers", () => {
    for (const price of ["Price to confirm", "0 DH", "$100"]) {
      expect(productData(buildPageSeo("/products/kukirin-g2-pro", "en", [{ ...product, price }], true))).not.toHaveProperty("offers");
    }
    const starter = buildPageSeo("/products/kukirin-g2-pro", "en", [product], false);
    expect(starter.noindex).toBe(true);
    expect(starter.structuredData).toHaveLength(0);
    const managedPreview = buildPageSeo("/products/kukirin-g2-pro", "en", [{ ...product, tag: "Preview model" }], true);
    expect(managedPreview).toMatchObject({ noindex: true, structuredData: [] });
  });
  it("escapes database content and preserves literal dollar replacement patterns", () => {
    const unsafe = '</title><script>alert("x")</script>';
    const head = { ...buildPageSeo("/", "en"), title: unsafe, description: unsafe, structuredData: [{ name: "</script>" }] };
    const html = composeHtml(template, '<p>$$50 $& $`</p>', head, { text: "</script> $&" });
    expect(html).toContain("&lt;/title&gt;");
    expect(html).not.toContain('<script>alert("x")</script>');
    expect(html).toContain('<p>$$50 $& $`</p>');
    expect(html).toContain("\\u003c/script>");
  });
  it("noindexes admin and genuine misses without canonicalizing them to the homepage", () => {
    expect(buildPageSeo("/admin", "en")).toMatchObject({ noindex: true });
    expect(buildPageSeo("/admin", "en").notFound).not.toBe(true);
    for (const locale of ["en", "fr", "ar"] as const) {
      const privacy = buildPageSeo("/privacy", locale);
      expect(privacy.noindex).not.toBe(true);
      expect(privacy.notFound).not.toBe(true);
      expect(privacy.canonicalPath).toBe(locale === "en" ? "/privacy" : `/privacy?lang=${locale}`);
      expect(privacy.title).toContain("Interpanco");
    }
    const missing = buildPageSeo("/products/missing", "en", [product], true);
    expect(missing).toMatchObject({ noindex: true, notFound: true });
    expect(buildHeadTags(missing)).not.toContain('rel="canonical"');
  });
  it("preserves internal noindex on fallback without deindexing public pages during transient failures", () => {
    for (const path of ["/", "/admin", "/products/kukirin-g2-pro", "/trouver-mes-pieces/kukirin-g2-pro"]) {
      const html = fallbackHtml(template, path);
      if (path === "/admin") expect(html).toContain('<meta name="robots" content="noindex, follow" />');
      else expect(html).not.toContain('content="noindex, follow"');
      expect(html).not.toContain('rel="canonical"');
      expect(html).not.toContain("data-interpanco-seo");
    }
  });
});

describe("crawler-visible server-rendered storefront", () => {
  it("renders live product links and localized homepage body before JavaScript", async () => {
    for (const lang of ["en", "fr", "ar"] as const) {
      const result = await render(`/?lang=${lang}`, prefetch());
      expect(result.html).toContain("KUKIRIN G2 PRO");
      expect(result.html).toContain('href="/products/kukirin-g2-pro"');
      expect(result.html).toContain(lang === "fr" ? "Vous cherchez un vélo électrique" : lang === "ar" ? "هل تبحث عن دراجة كهربائية" : "Looking for an electric bike");
      expect(result.dehydratedState.queries.length).toBe(2);
      expect(result.head.notFound).not.toBe(true);
    }
  });
  it("renders a real product page and a genuine not-found page using the same catalog", async () => {
    const result = await render("/products/kukirin-g2-pro?", prefetch());
    expect(result.html).toContain("Model-specific description from the catalog.");
    expect(result.html).toContain("5,790 DH");
    expect(result.head.notFound).not.toBe(true);
    const missing = await render("/products/definitely-missing", prefetch());
    expect(missing.head.notFound).toBe(true);
    expect(missing.html).toContain("Model not found");
  });
  it("renders the selected model, zone selector and inquiry path for a parts-finder page", async () => {
    const result = await render("/trouver-mes-pieces/kukirin-g2-pro?lang=fr", prefetch());
    expect(result.html).toContain("KUKIRIN G2 PRO");
    expect(result.html).toContain("Quelle pièce voulez-vous remplacer ?");
    expect(result.html).toContain("Trouver mes pièces");
    expect(result.html).toContain("/contact?product=kukirin-g2-pro&amp;part=");
    expect(result.head.canonicalPath).toBe("/trouver-mes-pieces/kukirin-g2-pro?lang=fr");
    expect(result.dehydratedState.queries).toHaveLength(1);
  });
  it("does not prefetch private routes and does not turn database failures into missing products", async () => {
    const p = prefetch();
    const result = await render("/admin", p);
    expect(result.head.noindex).toBe(true);
    expect(p.catalog).not.toHaveBeenCalled();
    expect(p.announcement).not.toHaveBeenCalled();
    expect(result.dehydratedState.queries).toHaveLength(0);
    await expect(render("/products/kukirin-g2-pro", { ...p, catalog: async () => { throw new Error("database unavailable"); } })).rejects.toThrow("database unavailable");
  });
  it("renders the public privacy choices page without fetching the catalog", async () => {
    const p = prefetch();
    const result = await render("/privacy?lang=fr", p);
    expect(result.html).toContain("statistiques internes");
    expect(result.head.title).toContain("Confidentialité");
    expect(result.head.canonicalPath).toBe("/privacy?lang=fr");
    expect(result.dehydratedState.queries).toHaveLength(0);
    expect(p.catalog).not.toHaveBeenCalled();
  });
});

describe("catalog sitemap and crawl controls", () => {
  it("lists only published real products, language alternates and actual gallery URLs", () => {
    const sitemap = buildSitemap([
      product,
      { ...product, id: 10, slug: "draft-product", published: false },
      { ...product, id: 11, slug: "preview-model", tag: "Preview model" },
    ]);
    expect((sitemap.match(/<loc>/g) ?? []).length).toBe(24);
    expect(sitemap).toContain(`${SITE_ORIGIN}/wheelchairs?lang=fr`);
    expect(sitemap).toContain(`${SITE_ORIGIN}/privacy?lang=fr`);
    expect(sitemap).toContain(`${SITE_ORIGIN}/products/kukirin-g2-pro?lang=fr`);
    expect(sitemap).toContain(`${SITE_ORIGIN}/ma-trottinette?lang=fr`);
    expect(sitemap).toContain(`${SITE_ORIGIN}/trouver-mes-pieces?lang=fr`);
    expect(sitemap).toContain(`${SITE_ORIGIN}/trouver-mes-pieces/kukirin-g2-pro`);
    expect(sitemap).toContain("g2-3.jpg");
    expect(sitemap).not.toContain("draft-product");
    expect(sitemap).not.toContain("preview-model");
    expect(sitemap).not.toContain("/admin");
    expect(sitemap).not.toContain("lastmod");
    expect(ROBOTS_TXT).toContain(`Sitemap: ${SITE_ORIGIN}/sitemap.xml`);
    expect(ROBOTS_TXT).not.toContain("Disallow: /products");
  });
  it("preserves API rewrites and embeds the renderer and HTML shell for independent Vercel hosting", () => {
    const config = JSON.parse(fs.readFileSync(path.resolve(import.meta.dirname, "../vercel.json"), "utf8"));
    expect(config.routes).toContainEqual({ src: "/api/(.*)", dest: "/api/[...path]" });
    expect(config.routes).toContainEqual({ src: "/(.*)", dest: "/api/storefront" });
    expect(config.routes[0]).toMatchObject({ src: "/index\\.html", status: 301, headers: { Location: "/" } });
    expect(config.routes[3]).toEqual({ src: "/", dest: "/api/storefront" });
    expect(config.routes[4]).toEqual({ handle: "filesystem" });
    expect(config.functions["api/storefront.mjs"].includeFiles).toBe("dist/public/index.html");
    expect(config.outputDirectory).toBe("dist/vercel-public");
    const packageJson = JSON.parse(fs.readFileSync(path.resolve(import.meta.dirname, "../package.json"), "utf8"));
    expect(packageJson.scripts["build:vercel"]).toContain("node scripts/prepare-vercel-static.mjs");
  });
});
