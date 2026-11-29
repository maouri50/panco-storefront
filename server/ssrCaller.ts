import type { Request, Response } from "express";
import type { SsrPrefetch } from "../client/src/ssr/prefetch";
import { listCatalogItems } from "./catalogStore";
import { getAnnouncementConfig } from "./announcementStore";

// Same viewer-independent store functions as the public tRPC queries, in process.
// Strict reads prevent temporary database failures being confused with empty inventory.
export function buildSsrPrefetch(_req?: Request, _res?: Response): SsrPrefetch {
  return {
    catalog: () => listCatalogItems(true, true),
    announcement: () => getAnnouncementConfig(),
  };
}
