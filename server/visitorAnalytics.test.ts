import { createServer, type Server } from "node:http";
import { request as httpRequest } from "node:http";
import express from "express";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { SQL } from "drizzle-orm";
import { createAnalyticsRouter } from "./analyticsRouter";
import { registerAnalyticsVisitRoute } from "./analyticsRouter";
import type { TrpcContext } from "./_core/context";
import {
  AnalyticsUnavailableError,
  createVisitorAnalyticsService,
  maskIpAddress,
  type VisitorAnalyticsSummary,
  type VisitorPageInput,
} from "./visitorAnalytics";

const SECRET = "analytics-test-secret-that-is-at-least-32-bytes";
const FIXED_NOW = new Date("2026-12-11T21:00:00.000Z");

type Query = SQL & { queryChunks: unknown[] };
type FakeDatabase = {
  execute: (query: SQL) => Promise<unknown>;
  transaction: <T>(work: (transaction: FakeDatabase) => Promise<T>) => Promise<T>;
};
function queryText(query: SQL): string {
  return (query as Query).queryChunks.map(chunk => {
    if (chunk && typeof chunk === "object" && "value" in chunk) {
      const value = (chunk as { value: unknown }).value;
      return Array.isArray(value) ? value.join("") : "";
    }
    return "?";
  }).join("");
}

function emptyDatabase() {
  const queries: SQL[] = [];
  const execute = vi.fn(async (query: SQL): Promise<unknown> => {
    queries.push(query);
    const text = queryText(query);
    if (text.includes("MIN(firstSeen)")) return [[{ startedAt: null }], []];
    if (text.includes("AS estimatedVisitors") && text.includes("activeNow")) {
      return [[{ estimatedVisitors: 0, pageViews: 0, visits: 0, activeNow: 0 }], []];
    }
    return [[], []];
  });
  let database: FakeDatabase;
  database = { execute, transaction: async <T>(work: (transaction: FakeDatabase) => Promise<T>) => work(database) };
  return { database, execute, queries };
}

function ownerContext(isAdmin: boolean, setHeader = vi.fn()): TrpcContext {
  return {
    isAdmin,
    admin: isAdmin ? { email: "owner@example.com" } : null,
    req: { headers: {} } as TrpcContext["req"],
    res: { setHeader } as unknown as TrpcContext["res"],
  };
}

function emptySummary(): VisitorAnalyticsSummary {
  return {
    startedAt: null,
    retentionDays: 30,
    totals: { pageViews: 0, visits: 0, estimatedVisitors: 0, activeNow: 0 },
    daily: [], cities: [], pages: [], recent: [],
  };
}

const oldEnvironment = {
  vercel: process.env.VERCEL,
  vercelEnv: process.env.VERCEL_ENV,
};
afterEach(() => {
  if (oldEnvironment.vercel === undefined) delete process.env.VERCEL;
  else process.env.VERCEL = oldEnvironment.vercel;
  if (oldEnvironment.vercelEnv === undefined) delete process.env.VERCEL_ENV;
  else process.env.VERCEL_ENV = oldEnvironment.vercelEnv;
});

describe("visitor analytics privacy and persistence", () => {
  it("masks IPv4 and IPv6 and rejects malformed addresses", () => {
    expect(maskIpAddress("203.0.113.49")).toEqual({ normalized: "203.0.113.49", masked: "203.0.113.0" });
    expect(maskIpAddress("2001:db8:abcd:1234::1")).toEqual({
      normalized: "2001:db8:abcd:1234:0:0:0:1",
      masked: "2001:db8:abcd::/48",
    });
    expect(maskIpAddress("not-an-ip")).toBeNull();
  });

  it("persists only a daily HMAC, masked IP, and device category (never raw IP or UA)", async () => {
    const { database, queries } = emptyDatabase();
    const service = createVisitorAnalyticsService({
      getDatabase: async () => database,
      getSecret: () => SECRET,
      now: () => FIXED_NOW,
    });
    await service.recordVisit({
      path: "/products/compact-scooter", ip: "203.0.113.49",
      userAgent: "Private Browser UA/1.0", city: "Nice", country: "FR", device: "desktop",
    });
    const sqlQueries = queries.map(queryText).join("\n");
    const values = queries.flatMap(query => (query as Query).queryChunks.filter(chunk => typeof chunk === "string"));
    expect(sqlQueries).not.toContain("Private Browser UA/1.0");
    expect(sqlQueries).not.toContain("203.0.113.49");
    expect(values).not.toContain("Private Browser UA/1.0");
    expect(values).not.toContain("203.0.113.49");
    expect(values).toContain("203.0.113.0");
    expect(sqlQueries).toContain("visitor_analytics_pages");
    expect(queries.filter(query => queryText(query).includes("CREATE TABLE IF NOT EXISTS"))).toHaveLength(2);
    expect(queries.some(query => queryText(query).includes("DELETE FROM visitor_analytics_daily"))).toBe(true);
  });

  it("honors whitelist and deduplicates a same-path event within two seconds", async () => {
    const { database, execute, queries } = emptyDatabase();
    let lastSeen: string | null = null;
    let lastPath: string | null = null;
    execute.mockImplementation(async (query: SQL) => {
      queries.push(query);
      const text = queryText(query);
      if (text.includes("CREATE TABLE IF NOT EXISTS")) return [{ affectedRows: 0 }, []];
      if (text.includes("SELECT lastPath")) return [[{ lastPath, lastSeen }], []];
      return [{ affectedRows: 1 }, []];
    });
    const service = createVisitorAnalyticsService({ getDatabase: async () => database, getSecret: () => SECRET, now: () => FIXED_NOW });
    const base: VisitorPageInput = {
      path: "/", ip: "198.51.100.22", userAgent: "Browser/1", city: "Rabat", country: "MA", device: "desktop", now: FIXED_NOW,
    };
    await service.recordVisit({ ...base, path: "/api/admin" });
    expect(execute).not.toHaveBeenCalled();
    await service.recordVisit(base);
    lastPath = "/";
    lastSeen = "2026-12-11 21:00:00.000";
    await service.recordVisit({ ...base, now: new Date(FIXED_NOW.getTime() + 1000) });
    const pageUpsserts = queries.filter(query => queryText(query).includes("INSERT INTO visitor_analytics_pages"));
    expect(pageUpsserts).toHaveLength(1);
    const visitorUpsert = queries.find(query => queryText(query).includes("INSERT INTO visitor_analytics_daily"));
    expect(visitorUpsert).toBeDefined();
    expect(queries.filter(query => queryText(query).includes("SELECT lastPath"))).toHaveLength(2);
  });

  it("returns honest zeros, UTC daily buckets, and rolling-retention bounds for an empty DB", async () => {
    const { database, queries } = emptyDatabase();
    const service = createVisitorAnalyticsService({ getDatabase: async () => database, getSecret: () => SECRET, now: () => FIXED_NOW });
    const result = await service.summary(7);
    expect(result).toEqual({
      startedAt: null,
      retentionDays: 30,
      totals: { pageViews: 0, visits: 0, estimatedVisitors: 0, activeNow: 0 },
      daily: [
        { date: "2026-12-05", pageViews: 0, visits: 0, estimatedVisitors: 0 },
        { date: "2026-12-06", pageViews: 0, visits: 0, estimatedVisitors: 0 },
        { date: "2026-12-07", pageViews: 0, visits: 0, estimatedVisitors: 0 },
        { date: "2026-12-08", pageViews: 0, visits: 0, estimatedVisitors: 0 },
        { date: "2026-12-09", pageViews: 0, visits: 0, estimatedVisitors: 0 },
        { date: "2026-12-10", pageViews: 0, visits: 0, estimatedVisitors: 0 },
        { date: "2026-12-11", pageViews: 0, visits: 0, estimatedVisitors: 0 },
      ],
      cities: [], pages: [], recent: [],
    });
    const startedQuery = queries.find(query => queryText(query).includes("MIN(firstSeen)"));
    expect(startedQuery).toBeDefined();
    expect((startedQuery as Query).queryChunks).toContain("2026-11-12");
    const dailyQuery = queries.find(query => queryText(query).includes("GROUP BY visitDate"));
    expect((dailyQuery as Query).queryChunks).toContain("2026-12-05");
    expect((dailyQuery as Query).queryChunks).toContain("2026-12-11");
  });

  it("throws unavailable rather than reporting empty analytics if DB setup fails, and retries setup", async () => {
    let setupAttempts = 0;
    let database: FakeDatabase;
    database = {
      execute: vi.fn(async (query: SQL) => {
        if (queryText(query).includes("CREATE TABLE IF NOT EXISTS") && setupAttempts++ === 0) throw new Error("db offline");
        return [[], []];
      }),
      transaction: async <T>(work: (transaction: FakeDatabase) => Promise<T>) => work(database),
    };
    const service = createVisitorAnalyticsService({ getDatabase: async () => database, getSecret: () => SECRET, now: () => FIXED_NOW });
    await expect(service.summary(1)).rejects.toBeInstanceOf(AnalyticsUnavailableError);
    // The second bootstrap can succeed (all fake SELECTs return empty rows).
    await expect(service.summary(1)).resolves.toMatchObject({ startedAt: null, totals: { pageViews: 0 } });
    expect(setupAttempts).toBe(3);
  });
});

describe("analytics tRPC authorization", () => {
  it("rejects a non-owner before reading summaries", async () => {
    const getSummary = vi.fn(async () => emptySummary());
    const caller = createAnalyticsRouter(getSummary).createCaller(ownerContext(false));
    await expect(caller.summary({ days: 7 })).rejects.toMatchObject({ code: "FORBIDDEN" });
    expect(getSummary).not.toHaveBeenCalled();
  });

  it("returns the exact contract and private no-store headers to an authorized owner", async () => {
    const summary = emptySummary();
    const getSummary = vi.fn(async () => summary);
    const setHeader = vi.fn();
    const caller = createAnalyticsRouter(getSummary).createCaller(ownerContext(true, setHeader));
    const result = await caller.summary({ days: 30 });
    expect(result).toBe(summary);
    expect(Object.keys(result).sort()).toEqual(["cities", "daily", "pages", "recent", "retentionDays", "startedAt", "totals"]);
    expect(Object.keys(result.totals).sort()).toEqual(["activeNow", "estimatedVisitors", "pageViews", "visits"]);
    expect(setHeader).toHaveBeenCalledWith("Cache-Control", "private, no-store");
    expect(setHeader).toHaveBeenCalledWith("Vary", "Cookie");
  });

  it("validates the days input", async () => {
    const caller = createAnalyticsRouter(async () => emptySummary()).createCaller(ownerContext(true));
    await expect(caller.summary({ days: 5 as 1 })).rejects.toMatchObject({ code: "BAD_REQUEST" });
  });
});

describe("POST /api/analytics/visit", () => {
  let server: Server | undefined;
  async function startVisitApp(dependencies: Parameters<typeof registerAnalyticsVisitRoute>[1]) {
    const app = express();
    registerAnalyticsVisitRoute(app, dependencies);
    server = createServer(app);
    await new Promise<void>(resolve => server!.listen(0, "127.0.0.1", resolve));
    const address = server.address();
    if (!address || typeof address === "string") throw new Error("Test server did not bind");
    return `http://127.0.0.1:${address.port}/api/analytics/visit`;
  }
  async function postVisit(url: string, headers: Record<string, string>, body: string) {
    const parsed = new URL(url);
    return new Promise<{ status: number; text: string }>((resolve, reject) => {
      const req = httpRequest({
        hostname: parsed.hostname,
        port: Number(parsed.port),
        path: parsed.pathname,
        method: "POST",
        headers: { ...headers, "content-length": Buffer.byteLength(body) },
      }, response => {
        const chunks: Buffer[] = [];
        response.on("data", chunk => chunks.push(Buffer.from(chunk)));
        response.on("end", () => resolve({ status: response.statusCode ?? 0, text: Buffer.concat(chunks).toString("utf8") }));
      });
      req.on("error", reject);
      req.end(body);
    });
  }
  afterEach(async () => {
    if (server?.listening) await new Promise<void>(resolve => server!.close(() => resolve()));
    server = undefined;
  });

  it("requires production, exact same-origin, consent, and validates only the body path", async () => {
    process.env.VERCEL = "1";
    process.env.VERCEL_ENV = "production";
    const recordVisit = vi.fn(async () => undefined);
    const getOwnerSession = vi.fn(async () => null);
    const url = await startVisitApp({ recordVisit, getOwnerSession });
    const common = {
      method: "POST",
      headers: {
        "content-type": "application/json",
        host: "www.interpanco.com",
        origin: "https://www.interpanco.com",
        "user-agent": "Mozilla/5.0 (X11; Linux x86_64) Browser/1",
        "x-vercel-forwarded-for": "203.0.113.42",
        "x-vercel-ip-city": "Rabat",
        "x-vercel-ip-country": "ma",
      },
      body: JSON.stringify({ path: "/products/compact-scooter" }),
    };
    const noConsent = await postVisit(url, common.headers, common.body);
    expect(noConsent.status).toBe(204);
    expect(recordVisit).not.toHaveBeenCalled();

    const headers = { ...common.headers, "x-interpanco-analytics-consent": "1" };
    const foreign = await postVisit(url, { ...headers, origin: "https://evil.example" }, common.body);
    expect(foreign.status).toBe(204);
    expect(recordVisit).not.toHaveBeenCalled();

    const invalidPath = await postVisit(url, headers, JSON.stringify({ path: "/contact?email=secret@example.com" }));
    expect(invalidPath.status).toBe(204);
    expect(recordVisit).not.toHaveBeenCalled();

    const accepted = await postVisit(url, headers, common.body);
    expect(accepted.status).toBe(204);
    expect(recordVisit).toHaveBeenCalledTimes(1);
    expect(recordVisit).toHaveBeenCalledWith({
      path: "/products/compact-scooter", ip: "203.0.113.42", userAgent: common.headers["user-agent"],
      city: "Rabat", country: "MA", device: "desktop",
    });
  });

  it("skips DNT, GPC, bots, and signed-in owner requests without writing", async () => {
    process.env.VERCEL = "1";
    process.env.VERCEL_ENV = "production";
    const recordVisit = vi.fn(async () => undefined);
    let isOwner = false;
    const getOwnerSession = vi.fn(async () => isOwner ? { email: "owner@example.com" } : null);
    const url = await startVisitApp({ recordVisit, getOwnerSession });
    const headers = {
      "content-type": "application/json", host: "interpanco.com", origin: "https://interpanco.com",
      "user-agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X) Browser", "x-forwarded-for": "198.51.100.8",
      "x-interpanco-analytics-consent": "1",
    };
    const body = JSON.stringify({ path: "/" });
    const skippedHeaders: Array<Record<string, string>> = [
      { dnt: "1" }, { "sec-gpc": "1" }, { "user-agent": "Googlebot/2.1" },
    ];
    for (const extra of skippedHeaders) {
      const response = await postVisit(url, { ...headers, ...extra }, body);
      expect(response.status).toBe(204);
    }
    isOwner = true;
    const ownerResponse = await postVisit(url, headers, body);
    expect(ownerResponse.status).toBe(204);
    expect(recordVisit).not.toHaveBeenCalled();
  });

  it("returns only a generic 503 when durable storage fails", async () => {
    process.env.VERCEL = "1";
    process.env.VERCEL_ENV = "production";
    const recordVisit = vi.fn(async () => { throw new Error("private database details"); });
    const url = await startVisitApp({ recordVisit, getOwnerSession: async () => null });
    const response = await postVisit(url, {
        "content-type": "application/json", host: "interpanco.com", origin: "https://interpanco.com",
        "user-agent": "Mozilla/5.0 Chrome Browser", "x-forwarded-for": "192.0.2.3",
        "x-interpanco-analytics-consent": "1",
      }, JSON.stringify({ path: "/" }));
    expect(response.status).toBe(503);
    const responseText = response.text;
    expect(JSON.parse(responseText)).toEqual({ error: "Analytics temporarily unavailable" });
    expect(responseText.includes("private database details")).toBe(false);
  });
});
