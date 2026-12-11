import { TRPCError } from "@trpc/server";
import express, { type Express, type Request, type Response } from "express";
import { isIP } from "node:net";
import { z } from "zod";
import { getAdminSession } from "./adminAuth";
import { getVisitorAnalyticsSummary, isAllowedAnalyticsPath, recordVisitorPage, type VisitorPageInput } from "./visitorAnalytics";
import { adminProcedure, router } from "./_core/trpc";

export function createAnalyticsRouter(
  getSummary: typeof getVisitorAnalyticsSummary = getVisitorAnalyticsSummary,
) {
  return router({
    summary: adminProcedure
      .input(z.object({ days: z.union([z.literal(1), z.literal(7), z.literal(30)]) }))
      .query(async ({ input, ctx }) => {
        ctx.res.setHeader("Cache-Control", "private, no-store");
        ctx.res.setHeader("Vary", "Cookie");
        try {
          return await getSummary(input.days);
        } catch {
          throw new TRPCError({ code: "SERVICE_UNAVAILABLE", message: "Visitor analytics are temporarily unavailable." });
        }
      }),
  });
}

export const analyticsRouter = createAnalyticsRouter();

export type AnalyticsVisitRouteDependencies = {
  recordVisit: (input: VisitorPageInput) => Promise<void>;
  getOwnerSession: typeof getAdminSession;
};

const ALLOWED_HOSTS = new Set(["interpanco.com", "www.interpanco.com"]);
const ALLOWED_ORIGINS = new Set(["https://interpanco.com", "https://www.interpanco.com"]);
const BOT_USER_AGENT = /bot|crawler|spider|slurp|preview|headless|lighthouse|monitor|uptime|facebookexternalhit|whatsapp|telegrambot/i;

function getHeader(req: Request, name: string): string {
  const value = req.headers[name.toLowerCase()];
  return Array.isArray(value) ? value[0] ?? "" : value ?? "";
}

function getTrustedClientIp(req: Request): string | null {
  const forwarded = getHeader(req, "x-vercel-forwarded-for") || getHeader(req, "x-forwarded-for");
  for (const candidate of forwarded.split(",")) {
    let value = candidate.trim();
    if (value.startsWith("[") && value.includes("]")) value = value.slice(1, value.indexOf("]"));
    else if (isIP(value) === 0 && /^\d{1,3}(?:\.\d{1,3}){3}:\d+$/.test(value)) value = value.slice(0, value.lastIndexOf(":"));
    if (isIP(value)) return value;
  }
  return null;
}

function trustedLocation(req: Request): { city: string; country: string } {
  const rawCity = getHeader(req, "x-vercel-ip-city");
  let city = rawCity;
  if (rawCity) {
    try { city = decodeURIComponent(rawCity); } catch { city = rawCity; }
  }
  const safeCity = city.replace(/[\u0000-\u001f\u007f]/g, "").trim().slice(0, 100) || "Unknown";
  const rawCountry = getHeader(req, "x-vercel-ip-country").trim().toUpperCase();
  return { city: safeCity, country: /^[A-Z]{2}$/.test(rawCountry) ? rawCountry : "ZZ" };
}

function deviceCategory(userAgent: string): string {
  if (/tablet|ipad/i.test(userAgent)) return "tablet";
  if (/mobile|iphone|android/i.test(userAgent)) return "mobile";
  if (/windows|macintosh|linux|x11/i.test(userAgent)) return "desktop";
  return "unknown";
}

function isAllowedProductionRequest(req: Request): boolean {
  if (process.env.VERCEL !== "1" || process.env.VERCEL_ENV !== "production") return false;
  const host = getHeader(req, "host").trim().toLowerCase();
  const origin = getHeader(req, "origin").trim();
  if (!ALLOWED_HOSTS.has(host) || !ALLOWED_ORIGINS.has(origin)) return false;
  try { return new URL(origin).host === host; } catch { return false; }
}

/** Register before the general request body parser and /api fallback. */
export function registerAnalyticsVisitRoute(
  app: Express,
  dependencies: AnalyticsVisitRouteDependencies = {
    recordVisit: recordVisitorPage,
    getOwnerSession: getAdminSession,
  },
): void {
  const smallJsonBody = express.json({ limit: "1kb", strict: true });
  app.post("/api/analytics/visit", smallJsonBody, async (req: Request, res: Response) => {
    res.setHeader("Cache-Control", "no-store");
    if (!isAllowedProductionRequest(req)) return res.status(204).end();
    if (getHeader(req, "x-interpanco-analytics-consent").trim() !== "1") return res.status(204).end();

    const path = req.body && typeof req.body === "object" && !Array.isArray(req.body) ? req.body.path : undefined;
    if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)
      || Object.keys(req.body).length !== 1 || typeof path !== "string" || path.length > 256
      || path.includes("?") || path.includes("#") || !isAllowedAnalyticsPath(path)) {
      return res.status(204).end();
    }

    const userAgent = getHeader(req, "user-agent").slice(0, 512);
    if (!userAgent || BOT_USER_AGENT.test(userAgent) || getHeader(req, "dnt").trim() === "1" || getHeader(req, "sec-gpc").trim() === "1") {
      return res.status(204).end();
    }
    try {
      if (await dependencies.getOwnerSession(req)) return res.status(204).end();
    } catch {
      // An unreadable owner cookie must not block public traffic.
    }
    const ip = getTrustedClientIp(req);
    if (!ip) return res.status(204).end();
    const { city, country } = trustedLocation(req);
    try {
      // Wait for the transaction to commit before acknowledging the event.
      await dependencies.recordVisit({ path, ip, userAgent, city, country, device: deviceCategory(userAgent) });
      return res.status(204).end();
    } catch {
      // No IP, user-agent, database error, or request detail is logged or returned.
      return res.status(503).json({ error: "Analytics temporarily unavailable" });
    }
  }, (_error: unknown, _req: Request, res: Response, _next: (error?: unknown) => void) => {
    // Oversized or malformed tracker bodies are skipped without exposing details.
    res.setHeader("Cache-Control", "no-store");
    return res.status(204).end();
  });
}
