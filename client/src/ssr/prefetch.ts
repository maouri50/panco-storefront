import { getQueryKey } from "@trpc/react-query";
import type { QueryClient } from "@tanstack/react-query";
import type { inferRouterOutputs } from "@trpc/server";
import type { AppRouter } from "../../../server/routers";
import { trpc } from "../lib/trpc";
import { catalogProducts, normalizeProductMedia } from "../lib/catalog";
import { buildPageSeo, decodedPath, localeFromUrl, type HeadMeta } from "@shared/seo";

type Outputs = inferRouterOutputs<AppRouter>;
export type SsrPrefetch = {
  catalog: () => Promise<Outputs["catalog"]["publicList"]>;
  announcement: () => Promise<Outputs["announcements"]["publicConfig"]>;
};

export async function prefetchForPath(url: string, qc: QueryClient, prefetch: SsrPrefetch): Promise<HeadMeta> {
  const path = decodedPath(url);
  const locale = localeFromUrl(url);
  // Gated/unknown routes need no data, especially no admin/auth/newsletter calls.
  const isPublic = path === "/" || path.toLowerCase() === "/contact" || path.toLowerCase() === "/ma-trottinette" || path.toLowerCase() === "/wheelchairs" || /^\/products\/[^/]+$/i.test(path) || /^\/trouver-mes-pieces(?:\/[^/]+)?$/i.test(path);
  if (!isPublic) return buildPageSeo(url, locale);
  const records = await prefetch.catalog();
  qc.setQueryData(getQueryKey(trpc.catalog.publicList, undefined, "query"), records);
  if (path === "/") {
    const announcement = await prefetch.announcement();
    qc.setQueryData(getQueryKey(trpc.announcements.publicConfig, undefined, "query"), announcement);
  }
  const managed = records.length > 0;
  const products = managed ? records.map(normalizeProductMedia) : catalogProducts;
  return buildPageSeo(url, locale, products, managed);
}
