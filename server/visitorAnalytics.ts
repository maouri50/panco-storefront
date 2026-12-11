import { createHmac } from "node:crypto";
import { isIP } from "node:net";
import { sql, type SQL } from "drizzle-orm";
import { getDb } from "./db";

export const ANALYTICS_RETENTION_DAYS = 30;
const SESSION_INACTIVITY_MINUTES = 30;
const SAME_PATH_DEDUP_SECONDS = 2;
const MAX_USER_AGENT_LENGTH = 512;

/**
 * Approximate unique visitors are daily HMACs of normalized IP + truncated
 * User-Agent. The key includes the UTC date, so identifiers rotate daily.
 * This is a network/browser estimate, not a person-level or cross-day ID.
 */
export type VisitorAnalyticsSummary = {
  startedAt: string | null;
  retentionDays: 30;
  totals: { pageViews: number; visits: number; estimatedVisitors: number; activeNow: number };
  daily: Array<{ date: string; pageViews: number; visits: number; estimatedVisitors: number }>;
  cities: Array<{ city: string; country: string; visits: number; pageViews: number }>;
  pages: Array<{ path: string; pageViews: number }>;
  recent: Array<{
    id: string; lastSeen: string; city: string; country: string; maskedIp: string;
    device: string; path: string; pageViews: number; visits: number;
  }>;
};

export type VisitorPageInput = {
  path: string; ip: string; userAgent: string; city: string; country: string; device: string; now?: Date;
};

type AnalyticsDatabase = {
  execute(query: SQL): Promise<unknown>;
  transaction<T>(work: (transaction: AnalyticsDatabase) => Promise<T>): Promise<T>;
};

type AnalyticsDependencies = {
  getDatabase: () => Promise<AnalyticsDatabase | null>;
  getSecret: () => string | undefined;
  now: () => Date;
};

export class AnalyticsUnavailableError extends Error {
  constructor() {
    super("Visitor analytics are temporarily unavailable.");
    this.name = "AnalyticsUnavailableError";
  }
}

const CREATE_DAILY_TABLE = `
CREATE TABLE IF NOT EXISTS visitor_analytics_daily (
  dailyFingerprint CHAR(64) NOT NULL,
  visitDate DATE NOT NULL,
  firstSeen DATETIME(3) NOT NULL,
  lastSeen DATETIME(3) NOT NULL,
  visits INT UNSIGNED NOT NULL DEFAULT 1,
  pageViews INT UNSIGNED NOT NULL DEFAULT 1,
  lastPath VARCHAR(256) NOT NULL,
  city VARCHAR(100) NOT NULL,
  country CHAR(2) NOT NULL,
  maskedIp VARCHAR(64) NOT NULL,
  device VARCHAR(16) NOT NULL,
  PRIMARY KEY (dailyFingerprint),
  KEY visitor_analytics_date_seen (visitDate, lastSeen),
  KEY visitor_analytics_last_seen (lastSeen),
  KEY visitor_analytics_city_date (visitDate, country, city)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
`;
const CREATE_PAGES_TABLE = `
CREATE TABLE IF NOT EXISTS visitor_analytics_pages (
  visitDate DATE NOT NULL,
  path VARCHAR(256) NOT NULL,
  pageViews INT UNSIGNED NOT NULL DEFAULT 0,
  PRIMARY KEY (visitDate, path)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
`;

/** Canonical public route whitelist shared by the HTTP tracker and summary. */
export function isAllowedAnalyticsPath(path: string): boolean {
  if (path !== path.trim() || /[\u0000-\u001f\u007f]/.test(path)) return false;
  if (path === "/" || path === "/wheelchairs" || path === "/contact" || path === "/ma-trottinette") return true;
  const slug = "[a-z0-9]+(?:-[a-z0-9]+)*";
  return new RegExp(`^/products/${slug}$`).test(path)
    || new RegExp(`^/trouver-mes-pieces(?:/${slug})?$`).test(path);
}

/** Return a stable, expanded IPv6 spelling for hashing/masking. */
function normalizedIp(ip: string): string | null {
  const kind = isIP(ip);
  if (kind === 4) return ip.split(".").map(part => String(Number(part))).join(".");
  if (kind !== 6) return null;

  let address = ip.toLowerCase();
  if (address.includes(".")) {
    const lastColon = address.lastIndexOf(":");
    const ipv4 = address.slice(lastColon + 1).split(".").map(Number);
    if (ipv4.length !== 4) return null;
    address = `${address.slice(0, lastColon + 1)}${((ipv4[0] << 8) | ipv4[1]).toString(16)}:${((ipv4[2] << 8) | ipv4[3]).toString(16)}`;
  }
  const [leftPart, rightPart, extra] = address.split("::");
  if (extra !== undefined) return null;
  const left = leftPart ? leftPart.split(":") : [];
  const right = rightPart ? rightPart.split(":") : [];
  const missing = 8 - left.length - right.length;
  const groups = address.includes("::") ? [...left, ...Array(Math.max(0, missing)).fill("0"), ...right] : left;
  if (groups.length !== 8 || groups.some(group => !/^[\da-f]{1,4}$/.test(group))) return null;
  return groups.map(group => Number.parseInt(group, 16).toString(16)).join(":");
}

export function maskIpAddress(ip: string): { normalized: string; masked: string } | null {
  const normalized = normalizedIp(ip);
  if (!normalized) return null;
  if (isIP(normalized) === 4) {
    const octets = normalized.split(".");
    octets[3] = "0";
    return { normalized, masked: octets.join(".") };
  }
  return { normalized, masked: `${normalized.split(":").slice(0, 3).join(":")}::/48` };
}

function dateString(date: Date): string { return date.toISOString().slice(0, 10); }
function mysqlUtcDate(value: unknown): string | null {
  if (value instanceof Date && Number.isFinite(value.getTime())) return value.toISOString();
  if (typeof value !== "string" || !value) return null;
  const source = value.includes("T") ? value : value.replace(" ", "T");
  const parsed = new Date(/(?:Z|[+-]\d\d:\d\d)$/.test(source) ? source : `${source}Z`);
  return Number.isFinite(parsed.getTime()) ? parsed.toISOString() : null;
}
function numeric(value: unknown): number {
  const parsed = typeof value === "number" ? value : Number(value ?? 0);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
}
/** mysql2 raw results are [rows-or-header, fields]; tolerate simple test doubles too. */
function resultRows(result: unknown): Array<Record<string, unknown>> {
  const first = Array.isArray(result) ? result[0] : result;
  return Array.isArray(first) ? first.filter((row): row is Record<string, unknown> => Boolean(row) && typeof row === "object") : [];
}
function makeFingerprint(secret: string, date: string, ip: string, userAgent: string): string {
  return createHmac("sha256", secret).update(date).update("\0").update(ip).update("\0").update(userAgent.slice(0, MAX_USER_AGENT_LENGTH)).digest("hex");
}
function cleanCountry(country: string): string {
  const value = country.trim().toUpperCase();
  return /^[A-Z]{2}$/.test(value) ? value : "ZZ";
}
function summaryCountry(value: unknown): string {
  return typeof value === "string" && value !== "ZZ" ? value : "Unknown";
}
function safeCity(value: unknown): string {
  if (typeof value !== "string") return "Unknown";
  return value.replace(/[\u0000-\u001f\u007f]/g, "").trim().slice(0, 100) || "Unknown";
}
function utcDayRange(days: 1 | 7 | 30, now: Date): string[] {
  const today = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
  return Array.from({ length: days }, (_, index) => {
    const date = new Date(today);
    date.setUTCDate(today.getUTCDate() - (days - index - 1));
    return dateString(date);
  });
}

/**
 * Injectable service for fake-DB-only tests. startedAt is the earliest
 * firstSeen still present in the rolling 30-day retention window (not a
 * lifetime start date); no historical/sample values are synthesized.
 */
export function createVisitorAnalyticsService(dependencies: Partial<AnalyticsDependencies> = {}) {
  const getDatabase = dependencies.getDatabase ?? (async () => await getDb() as AnalyticsDatabase | null);
  const getSecret = dependencies.getSecret ?? (() => process.env.ADMIN_SESSION_SECRET);
  const now = dependencies.now ?? (() => new Date());
  let setupPromise: Promise<void> | null = null;

  async function requireDatabase(): Promise<AnalyticsDatabase> {
    const database = await getDatabase();
    if (!database) throw new AnalyticsUnavailableError();
    if (!setupPromise) {
      setupPromise = (async () => {
        await database.execute(sql.raw(CREATE_DAILY_TABLE));
        await database.execute(sql.raw(CREATE_PAGES_TABLE));
      })().catch(error => { setupPromise = null; throw error; });
    }
    try { await setupPromise; } catch { throw new AnalyticsUnavailableError(); }
    return database;
  }

  async function recordVisit(input: VisitorPageInput): Promise<void> {
    if (!isAllowedAnalyticsPath(input.path)) return;
    const ip = maskIpAddress(input.ip);
    const secret = getSecret();
    if (!ip || !secret || secret.length < 32) throw new AnalyticsUnavailableError();
    const database = await requireDatabase();
    const seenAt = input.now ?? now();
    const date = dateString(seenAt);
    // DATETIME has no timezone; explicitly save UTC wall-clock values.
    const mysqlSeenAt = seenAt.toISOString().slice(0, 23).replace("T", " ");
    const userAgent = input.userAgent.slice(0, MAX_USER_AGENT_LENGTH);
    const fingerprint = makeFingerprint(secret, date, ip.normalized, userAgent);
    const city = safeCity(input.city);
    const country = cleanCountry(input.country);
    const device = input.device === "desktop" || input.device === "mobile" || input.device === "tablet"
      ? input.device : "unknown";
    if (!("transaction" in database)) throw new AnalyticsUnavailableError();

    try {
      await database.transaction(async transaction => {
        const existing = resultRows(await transaction.execute(sql`
          SELECT lastPath, lastSeen FROM visitor_analytics_daily
          WHERE dailyFingerprint = ${fingerprint} FOR UPDATE
        `))[0];
        const priorLastSeen = mysqlUtcDate(existing?.lastSeen);
        const duplicate = existing?.lastPath === input.path && priorLastSeen !== null
          && seenAt.getTime() - Date.parse(priorLastSeen) >= 0
          && seenAt.getTime() - Date.parse(priorLastSeen) <= SAME_PATH_DEDUP_SECONDS * 1000;
        const increment = duplicate ? 0 : 1;

        await transaction.execute(sql`
          INSERT INTO visitor_analytics_daily
            (dailyFingerprint, visitDate, firstSeen, lastSeen, visits, pageViews, lastPath, city, country, maskedIp, device)
          VALUES
            (${fingerprint}, ${date}, ${mysqlSeenAt}, ${mysqlSeenAt}, 1, 1, ${input.path}, ${city}, ${country}, ${ip.masked}, ${device})
          ON DUPLICATE KEY UPDATE
            visits = visits + IF(lastSeen < DATE_SUB(VALUES(lastSeen), INTERVAL ${SESSION_INACTIVITY_MINUTES} MINUTE), 1, 0),
            pageViews = pageViews + ${increment},
            lastPath = VALUES(lastPath),
            lastSeen = GREATEST(lastSeen, VALUES(lastSeen)),
            city = VALUES(city), country = VALUES(country), maskedIp = VALUES(maskedIp), device = VALUES(device)
        `);
        if (increment) {
          await transaction.execute(sql`
            INSERT INTO visitor_analytics_pages (visitDate, path, pageViews)
            VALUES (${date}, ${input.path}, 1)
            ON DUPLICATE KEY UPDATE pageViews = pageViews + 1
          `);
        }
        // Bounded opportunistic cleanup; summary reads also enforce 30 days.
        await transaction.execute(sql.raw(
          "DELETE FROM visitor_analytics_daily WHERE visitDate < DATE_SUB(UTC_DATE(), INTERVAL 29 DAY) ORDER BY visitDate LIMIT 500",
        ));
        await transaction.execute(sql.raw(
          "DELETE FROM visitor_analytics_pages WHERE visitDate < DATE_SUB(UTC_DATE(), INTERVAL 29 DAY) ORDER BY visitDate LIMIT 500",
        ));
      });
    } catch {
      throw new AnalyticsUnavailableError();
    }
  }

  async function summary(days: 1 | 7 | 30): Promise<VisitorAnalyticsSummary> {
    const database = await requireDatabase();
    const current = now();
    const dates = utcDayRange(days, current);
    const startDate = dates[0];
    const retentionDates = utcDayRange(30, current);
    const retentionStart = retentionDates[0];
    try {
      const [startedResult, totalsResult, dailyResult, cityResult, recentResult, pagesResult] = await Promise.all([
        database.execute(sql`
          SELECT MIN(firstSeen) AS startedAt FROM visitor_analytics_daily
          WHERE visitDate >= ${retentionStart} AND visitDate <= ${retentionDates[29]}
        `),
        database.execute(sql`
          SELECT COUNT(*) AS estimatedVisitors, COALESCE(SUM(pageViews), 0) AS pageViews,
                 COALESCE(SUM(visits), 0) AS visits,
                 COALESCE(SUM(CASE WHEN lastSeen >= DATE_SUB(UTC_TIMESTAMP(3), INTERVAL 5 MINUTE) THEN 1 ELSE 0 END), 0) AS activeNow
          FROM visitor_analytics_daily WHERE visitDate >= ${startDate} AND visitDate <= ${dates[days - 1]}
        `),
        database.execute(sql`
          SELECT visitDate AS date, COUNT(*) AS estimatedVisitors, COALESCE(SUM(pageViews), 0) AS pageViews,
                 COALESCE(SUM(visits), 0) AS visits FROM visitor_analytics_daily
          WHERE visitDate >= ${startDate} AND visitDate <= ${dates[days - 1]} GROUP BY visitDate
        `),
        database.execute(sql`
          SELECT city, country, COALESCE(SUM(visits), 0) AS visits, COALESCE(SUM(pageViews), 0) AS pageViews
          FROM visitor_analytics_daily WHERE visitDate >= ${startDate} AND visitDate <= ${dates[days - 1]}
          GROUP BY city, country ORDER BY visits DESC, pageViews DESC LIMIT 10
        `),
        database.execute(sql`
          SELECT dailyFingerprint AS id, lastSeen, city, country, maskedIp, device, lastPath AS path, pageViews, visits
          FROM visitor_analytics_daily WHERE visitDate >= ${startDate} AND visitDate <= ${dates[days - 1]}
          ORDER BY lastSeen DESC LIMIT 50
        `),
        database.execute(sql`
          SELECT path, SUM(pageViews) AS pageViews FROM visitor_analytics_pages
          WHERE visitDate >= ${startDate} AND visitDate <= ${dates[days - 1]}
          GROUP BY path ORDER BY pageViews DESC LIMIT 10
        `),
      ]);
      const totalsRow = resultRows(totalsResult)[0] ?? {};
      const byDate = new Map<string, Record<string, unknown>>();
      for (const row of resultRows(dailyResult)) {
        const date = row.date instanceof Date ? dateString(row.date) : String(row.date ?? "").slice(0, 10);
        if (date) byDate.set(date, row);
      }
      return {
        startedAt: mysqlUtcDate(resultRows(startedResult)[0]?.startedAt ?? null),
        retentionDays: ANALYTICS_RETENTION_DAYS,
        totals: {
          pageViews: numeric(totalsRow.pageViews), visits: numeric(totalsRow.visits),
          estimatedVisitors: numeric(totalsRow.estimatedVisitors), activeNow: numeric(totalsRow.activeNow),
        },
        daily: dates.map(date => {
          const row = byDate.get(date) ?? {};
          return { date, pageViews: numeric(row.pageViews), visits: numeric(row.visits), estimatedVisitors: numeric(row.estimatedVisitors) };
        }),
        cities: resultRows(cityResult).map(row => ({
          city: safeCity(row.city), country: summaryCountry(row.country), visits: numeric(row.visits), pageViews: numeric(row.pageViews),
        })),
        pages: resultRows(pagesResult).map(row => ({ path: String(row.path ?? "/"), pageViews: numeric(row.pageViews) })),
        recent: resultRows(recentResult).map(row => ({
          id: String(row.id ?? ""), lastSeen: mysqlUtcDate(row.lastSeen) ?? "", city: safeCity(row.city),
          country: summaryCountry(row.country), maskedIp: String(row.maskedIp ?? ""),
          device: String(row.device ?? "unknown"), path: isAllowedAnalyticsPath(String(row.path ?? "")) ? String(row.path) : "/",
          pageViews: numeric(row.pageViews), visits: numeric(row.visits),
        })),
      };
    } catch {
      throw new AnalyticsUnavailableError();
    }
  }
  return { recordVisit, summary };
}

const defaultService = createVisitorAnalyticsService();
export const recordVisitorPage = defaultService.recordVisit;
export const getVisitorAnalyticsSummary = defaultService.summary;
