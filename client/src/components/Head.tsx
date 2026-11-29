import { useEffect } from "react";
import { useLocation, useSearch } from "wouter";
import { useLocale } from "../contexts/LocaleContext";
import { useManagedCatalog } from "../hooks/useManagedCatalog";
import { buildPageSeo, SITE_NAME, SITE_ORIGIN, SEO_LOCALES, localizedPath } from "@shared/seo";

export function Head() {
  const [path] = useLocation();
  const search = useSearch();
  const { locale } = useLocale();
  const { products, isUsingManagedCatalog, isLoading } = useManagedCatalog();
  useEffect(() => {
    // Keep SSR's product head intact until a client-only route's catalog is ready.
    if (/^\/products\//i.test(path) && isLoading) return;
    const head = buildPageSeo(path + (search ? "?" + search : ""), locale, products, isUsingManagedCatalog);
    document.title = head.title;
    const setMeta = (key: string, value: string, property = false) => {
      const attr = property ? "property" : "name";
      let element = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
      if (!element) { element = document.createElement("meta"); element.setAttribute(attr, key); document.head.appendChild(element); }
      element.content = value;
    };
    setMeta("description", head.description);
    setMeta("robots", head.notFound || head.noindex ? "noindex, follow" : "index, follow, max-image-preview:large");
    setMeta("og:title", head.title, true);
    setMeta("og:description", head.description, true);
    setMeta("og:type", "website", true);
    setMeta("og:site_name", SITE_NAME, true);
    setMeta("og:locale", { en: "en_US", fr: "fr_MA", ar: "ar_MA" }[locale], true);
    setMeta("twitter:title", head.title);
    setMeta("twitter:description", head.description);
    setMeta("twitter:card", head.ogImage ? "summary_large_image" : "summary");
    document.head.querySelectorAll('link[rel="canonical"], link[rel="alternate"][hreflang], meta[property="og:url"], meta[property="og:image"], meta[property="og:image:alt"], meta[name="twitter:image"], script[data-interpanco-seo]').forEach(element => element.remove());
    if (head.canonicalPath) {
      const link = document.createElement("link"); link.rel = "canonical"; link.href = SITE_ORIGIN + head.canonicalPath; document.head.appendChild(link);
      setMeta("og:url", link.href, true);
      if (!head.noindex && !head.notFound) {
        const canonicalPath = head.canonicalPath.split("?")[0];
        for (const language of [...SEO_LOCALES, "x-default"] as const) {
          const alternate = document.createElement("link"); alternate.rel = "alternate"; alternate.hreflang = language;
          alternate.href = SITE_ORIGIN + (language === "x-default" ? canonicalPath : localizedPath(canonicalPath, language)); document.head.appendChild(alternate);
        }
      }
    }
    if (head.ogImage) { setMeta("og:image", head.ogImage, true); setMeta("og:image:alt", head.ogImageAlt || SITE_NAME, true); setMeta("twitter:image", head.ogImage); }
    for (const data of head.structuredData ?? []) { const script = document.createElement("script"); script.type = "application/ld+json"; script.dataset.interpancoSeo = ""; script.textContent = JSON.stringify(data); document.head.appendChild(script); }
  }, [path, search, locale, products, isUsingManagedCatalog, isLoading]);
  return null;
}
