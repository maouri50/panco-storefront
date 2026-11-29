import superjson from "superjson";
import { SITE_NAME, SITE_ORIGIN, SEO_LOCALES, localizedPath, absoluteSeoImage, buildPageSeo, decodedPath, type HeadMeta } from "../shared/seo";

export const escapeHtml = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
export const safeJson = (value: unknown) => JSON.stringify(value).replace(/</g, "\\u003c").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");

export function buildHeadTags(head: HeadMeta): string {
  const title = escapeHtml(head.title);
  const description = escapeHtml(head.description);
  const url = head.canonicalPath ? SITE_ORIGIN + head.canonicalPath : undefined;
  const image = absoluteSeoImage(head.ogImage);
  const tags = [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<meta name="robots" content="${head.noindex || head.notFound ? "noindex, follow" : "index, follow, max-image-preview:large"}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:site_name" content="${SITE_NAME}" />`,
    `<meta property="og:locale" content="${{ en: "en_US", fr: "fr_MA", ar: "ar_MA" }[head.locale]}" />`,
    `<meta name="twitter:card" content="${image ? "summary_large_image" : "summary"}" />`,
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${description}" />`,
  ];
  if (url) {
    tags.push(`<link rel="canonical" href="${escapeHtml(url)}" />`, `<meta property="og:url" content="${escapeHtml(url)}" />`);
    if (!head.noindex && !head.notFound) {
      const path = head.canonicalPath!.split("?")[0];
      for (const locale of SEO_LOCALES) tags.push(`<link rel="alternate" hreflang="${locale}" href="${escapeHtml(SITE_ORIGIN + localizedPath(path, locale))}" />`);
      tags.push(`<link rel="alternate" hreflang="x-default" href="${escapeHtml(SITE_ORIGIN + path)}" />`);
    }
  }
  if (image) tags.push(`<meta property="og:image" content="${escapeHtml(image)}" />`, `<meta property="og:image:alt" content="${escapeHtml(head.ogImageAlt || SITE_NAME)}" />`, `<meta name="twitter:image" content="${escapeHtml(image)}" />`);
  for (const data of head.structuredData ?? []) tags.push(`<script type="application/ld+json" data-interpanco-seo>${safeJson(data)}</script>`);
  return tags.join("\n");
}

export function composeHtml(template: string, appHtml: string, head: HeadMeta, state?: unknown): string {
  const stateScript = state === undefined ? "" : `<script>window.__RQ_STATE__ = ${safeJson(superjson.serialize(state))}; window.__SSR_LOCALE__ = ${safeJson(head.locale)};</script>`;
  return template
    .replace("</body>", () => `${stateScript}</body>`)
    .replace("<!--app-lang-->", () => head.locale)
    .replace("<!--app-dir-->", () => head.locale === "ar" ? "rtl" : "ltr")
    .replace("<!--app-head-->", () => buildHeadTags(head))
    .replace("<!--app-html-->", () => appHtml);
}

export function fallbackHtml(template: string, url: string): string {
  const head = buildPageSeo("/", new URL(url, SITE_ORIGIN).searchParams.get("lang") === "fr" ? "fr" : new URL(url, SITE_ORIGIN).searchParams.get("lang") === "ar" ? "ar" : "en");
  const path = decodedPath(url).toLowerCase();
  const internal = path === "/admin" || path.startsWith("/admin/") || path.startsWith("/__manus__/") || path === "/panco-tidb-schema.sql";
  // Keep internal pages private, but don't deindex a real public product during
  // a transient database failure or canonicalize that product to the homepage.
  return composeHtml(template, "", { ...head, canonicalPath: undefined, structuredData: undefined, noindex: internal });
}
