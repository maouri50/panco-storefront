import { afterAll, beforeAll, describe, expect, it } from "vitest";
import mysql, { type Connection } from "mysql2/promise";
import { drizzle } from "drizzle-orm/mysql2";
import { createVisitorAnalyticsService } from "./visitorAnalytics";

const socket = process.env.ANALYTICS_TEST_MYSQL_SOCKET;
const allowed = Boolean(socket?.startsWith("/tmp/interpanco-analytics-sql-") && socket.endsWith("/mysql.sock"));
const suite = allowed ? describe : describe.skip;

suite("visitor analytics SQL in isolated local MySQL", () => {
  let connection: Connection;
  let service: ReturnType<typeof createVisitorAnalyticsService>;
  const now = new Date();
  beforeAll(async () => {
    connection = await mysql.createConnection({ socketPath: socket, user: "root", database: "analytics_test", timezone: "Z" });
    const database = drizzle(connection);
    service = createVisitorAnalyticsService({ getDatabase: async () => database, getSecret: () => "isolated-test-secret-not-production-123456789", now: () => now });
  });
  afterAll(async () => { await connection?.end(); });
  it("creates schema, persists masked data, counts sessions and pages, deduplicates and excludes expired data", async () => {
    const base = { ip: "192.0.2.123", userAgent: "test-only-browser", city: "Casablanca", country: "MA", device: "mobile" };
    await service.recordVisit({ ...base, path: "/", now: new Date(now.getTime() - 31 * 60_000) });
    await service.recordVisit({ ...base, path: "/wheelchairs", now });
    await service.recordVisit({ ...base, path: "/wheelchairs", now: new Date(now.getTime() + 1000) });
    await service.recordVisit({ ...base, path: "/contact", now: new Date(now.getTime() + 3000) });
    await service.recordVisit({ ...base, ip: "198.51.100.8", path: "/", now: new Date(now.getTime() - 40 * 86_400_000) });
    const report = await service.summary(30);
    expect(report.totals.pageViews).toBe(3);
    expect(report.totals.visits).toBe(2);
    expect(report.totals.estimatedVisitors).toBe(1);
    expect(report.daily.reduce((sum, day) => sum + day.pageViews, 0)).toBe(3);
    expect(report.pages).toEqual(expect.arrayContaining([{ path: "/", pageViews: 1 }, { path: "/wheelchairs", pageViews: 1 }, { path: "/contact", pageViews: 1 }]));
    expect(report.recent).toHaveLength(1);
    expect(report.recent[0]).toMatchObject({ city: "Casablanca", country: "MA", maskedIp: "192.0.2.0", device: "mobile", path: "/contact", pageViews: 3 });
    const [rows] = await connection.query("SELECT * FROM visitor_analytics_daily");
    expect(JSON.stringify(rows)).not.toContain("192.0.2.123");
    expect(JSON.stringify(rows)).not.toContain("test-only-browser");
  });
});
