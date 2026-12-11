import type { Express, Request, Response, NextFunction } from "express";
import { listCatalogItems } from "./catalogStore";
import { normalizeProductMedia } from "../client/src/lib/catalog";
import { SITE_ORIGIN, SEO_LOCALES, localizedPath, absoluteSeoImage, isIllustrativeProduct } from "../shared/seo";
import { escapeHtml } from "./seoHtml";
import { isWheelchairProduct } from "../shared/wheelchairCatalog";

export const ROBOTS_TXT = `User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /admin\nDisallow: /__manus__/\nDisallow: /panco-tidb-schema.sql\n\nSitemap: ${SITE_ORIGIN}/sitemap.xml\n`;

export function normalizeSeoPath(req: Request, res: Response, next: NextFunction) {
  if (req.method !== "GET" && req.method !== "HEAD") return next();
  const query = req.originalUrl.slice(req.path.length);
  if (req.path === "/index.html") return res.redirect(301, "/" + query);
  if (req.path !== "/" && /\/+$/g.test(req.path)) {
    const target = (req.path.replace(/\/+$/, "") || "/").replace(/^\/\/+/, "/");
    return res.redirect(301, target + query);
  }
  const normalized = req.path.replace(/^\/(products|contact|admin|privacy|trouver-mes-pieces|ma-trottinette|wheelchairs)(?=\/|$)/i, (_, segment: string) => "/" + segment.toLowerCase());
  if (normalized !== req.path) return res.redirect(301, normalized + query);
  next();
}

export function buildSitemap(records: Awaited<ReturnType<typeof listCatalogItems>>): string {
  // No fake timestamps or starter products. The live database is the source of truth.
  const products = records.filter(product => product.published && !isIllustrativeProduct(product)).map(normalizeProductMedia);
  const pages = [{ path: "/", images: [] as string[] }, { path: "/wheelchairs", images: [] as string[] }, { path: "/contact", images: [] as string[] }, { path: "/privacy", images: [] as string[] }, { path: "/ma-trottinette", images: [] as string[] }, { path: "/trouver-mes-pieces", images: [] as string[] }, ...products.flatMap(product => [{
    path: `/products/${encodeURIComponent(product.slug)}`,
    images: Array.from(new Set([product.image, ...product.gallery].map(absoluteSeoImage).filter((image): image is string => Boolean(image)))),
  }, ...(!isWheelchairProduct(product) && !/accessor|accessoire|ملحق/i.test(product.category) ? [{
    path: `/trouver-mes-pieces/${encodeURIComponent(product.slug)}`,
    images: [absoluteSeoImage(product.image)].filter((image): image is string => Boolean(image)),
  }] : [])])];
  const entries = pages.flatMap(page => SEO_LOCALES.map(locale => {
    const alternatives = SEO_LOCALES.map(language => `<xhtml:link rel="alternate" hreflang="${language}" href="${escapeHtml(SITE_ORIGIN + localizedPath(page.path, language))}"/>`).join("");
    const images = page.images.map(image => `<image:image><image:loc>${escapeHtml(image)}</image:loc></image:image>`).join("");
    return `<url><loc>${escapeHtml(SITE_ORIGIN + localizedPath(page.path, locale))}</loc>${alternatives}<xhtml:link rel="alternate" hreflang="x-default" href="${escapeHtml(SITE_ORIGIN + page.path)}"/>${images}</url>`;
  }));
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${entries.join("\n")}\n</urlset>\n`;
}

export function registerSeoRoutes(app: Express) {
  app.use(normalizeSeoPath);
  app.get("/robots.txt", (_req, res) => res.type("text/plain").send(ROBOTS_TXT));
  app.get("/sitemap.xml", async (_req, res) => {
    try {
      const records = await listCatalogItems(true, true);
      res.set("Cache-Control", "no-cache").type("application/xml").send(buildSitemap(records));
    } catch (error) {
      console.error("[SEO] Sitemap catalog unavailable", error);
      // Do not publish an empty replacement sitemap during a transient database failure.
      res.status(503).set("Retry-After", "300").type("text/plain").send("Sitemap temporarily unavailable. Please retry.");
    }
  });
}
