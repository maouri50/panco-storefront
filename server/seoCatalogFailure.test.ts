import express from "express";
import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("./db", () => ({ getDb: vi.fn() }));
import { getDb } from "./db";
import { listCatalogItems } from "./catalogStore";
import { registerSeoRoutes } from "./seoRoutes";

const mockDb = vi.mocked(getDb);
afterEach(() => vi.restoreAllMocks());

describe("strict SEO catalog failure handling", () => {
  it("keeps the normal public API fallback but rejects unavailable databases for SEO", async () => {
    mockDb.mockResolvedValue(null);
    expect(await listCatalogItems(true)).toEqual([]);
    await expect(listCatalogItems(true, true)).rejects.toThrow("Catalog database is unavailable");
  });

  it("propagates query errors in strict mode instead of reporting a missing product", async () => {
    const query = { from: vi.fn(), where: vi.fn(), orderBy: vi.fn().mockRejectedValue(new Error("query unavailable")) };
    query.from.mockReturnValue(query);
    query.where.mockReturnValue(query);
    mockDb.mockResolvedValue({ select: () => query } as unknown as NonNullable<Awaited<ReturnType<typeof getDb>>>);
    vi.spyOn(console, "warn").mockImplementation(() => {});
    expect(await listCatalogItems(true)).toEqual([]);
    await expect(listCatalogItems(true, true)).rejects.toThrow("query unavailable");
  });

  it("returns a temporary 503 sitemap response rather than an empty replacement sitemap", async () => {
    mockDb.mockResolvedValue(null);
    vi.spyOn(console, "error").mockImplementation(() => {});
    const app = express();
    registerSeoRoutes(app);
    const server = app.listen(0, "127.0.0.1");
    await new Promise<void>(resolve => server.once("listening", resolve));
    try {
      const address = server.address();
      if (!address || typeof address === "string") throw new Error("Test server did not bind");
      const response = await fetch(`http://127.0.0.1:${address.port}/sitemap.xml`);
      expect(response.status).toBe(503);
      expect(response.headers.get("retry-after")).toBe("300");
      expect(await response.text()).not.toContain("<urlset");
    } finally {
      await new Promise<void>((resolve, reject) => server.close(error => error ? reject(error) : resolve()));
    }
  });
});
