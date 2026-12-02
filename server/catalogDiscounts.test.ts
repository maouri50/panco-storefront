import { beforeEach, describe, expect, it, vi } from "vitest";
import { MySqlDialect } from "drizzle-orm/mysql-core";
import { DISCOUNT_PERCENTAGES } from "../shared/catalogDiscount";
import { applyCatalogDiscount } from "./catalogDiscounts";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

const mocks = vi.hoisted(() => ({ getDb: vi.fn() }));
vi.mock("./db", () => ({ getDb: mocks.getDb }));

const dialect = new MySqlDialect();
type Row = {
  id: number;
  name: string;
  price: string;
  was: string | null;
  description: string;
  image: string;
  published: boolean;
};
let rows: Row[];
let writes: Record<string, unknown>[];
let failAt: number;
let locks: string[];
let transactionCalls: number;
const idFromCondition = (condition: Parameters<typeof dialect.sqlToQuery>[0]) =>
  Number(dialect.sqlToQuery(condition).params[0]);

function fakeDb() {
  return {
    transaction: async (callback: (tx: unknown) => Promise<unknown>) => {
      transactionCalls++;
      const working = structuredClone(rows);
      let filterId: number | null = null;
      let filterPublishedOnly = false;
      const selection = {
        from: () => selection,
        where: (
          condition: Parameters<typeof dialect.sqlToQuery>[0] | undefined
        ) => {
          const query = condition ? dialect.sqlToQuery(condition) : null;
          filterPublishedOnly = Boolean(query?.sql.includes("published"));
          filterId =
            query && /\.`id`\s*=/.test(query.sql)
              ? Number(query.params[0])
              : null;
          return selection;
        },
        orderBy: () => selection,
        for: async (lock: string) => {
          locks.push(lock);
          return working.filter(
            row =>
              (filterId === null || row.id === filterId) &&
              (!filterPublishedOnly || row.published)
          );
        },
      };
      const tx = {
        select: () => selection,
        update: () => ({
          set: (change: Record<string, unknown>) => ({
            where: async (
              condition: Parameters<typeof dialect.sqlToQuery>[0]
            ) => {
              writes.push(change);
              if (failAt && writes.length === failAt)
                throw new Error("Simulated database write failure");
              const row = working.find(
                item => item.id === idFromCondition(condition)
              );
              if (row) Object.assign(row, change);
            },
          }),
        }),
      };
      const result = await callback(tx);
      rows = working;
      return result;
    },
  };
}

function context(isAdmin: boolean): TrpcContext {
  return {
    req: { protocol: "https", headers: {} } as TrpcContext["req"],
    res: {} as TrpcContext["res"],
    admin: isAdmin
      ? ({ email: "owner@example.com" } as TrpcContext["admin"])
      : null,
    isAdmin,
  };
}

beforeEach(() => {
  rows = [
    {
      id: 1,
      name: "KUKIRIN G2 PRO",
      price: "5,790 DH",
      was: null,
      description: "Existing verified scooter specs",
      image: "https://example.com/1.jpg",
      published: true,
    },
    {
      id: 2,
      name: "SOFLOW SO ONE",
      price: "2,890 DH",
      was: null,
      description: "Existing second scooter specs",
      image: "https://example.com/2.jpg",
      published: false,
    },
    {
      id: 3,
      name: "FAUVE SCANDAL PRO",
      price: "Price to confirm",
      was: null,
      description: "Keep unconfirmed price",
      image: "https://example.com/3.jpg",
      published: true,
    },
  ];
  writes = [];
  locks = [];
  failAt = 0;
  transactionCalls = 0;
  vi.clearAllMocks();
  mocks.getDb.mockResolvedValue(fakeDb());
});

describe("atomic catalog discount storage", () => {
  it("discounts just the chosen scooter and preserves every non-price field", async () => {
    const before = structuredClone(rows);
    const result = await applyCatalogDiscount({
      target: { scope: "one", id: 1 },
      percentage: 20,
    });
    expect(result.updated).toEqual([
      { id: 1, name: "KUKIRIN G2 PRO", price: "4,632 DH", was: "5,790 DH" },
    ]);
    expect(rows[0]).toEqual({
      ...before[0],
      price: "4,632 DH",
      was: "5,790 DH",
    });
    expect(rows.slice(1)).toEqual(before.slice(1));
    expect(writes).toEqual([{ price: "4,632 DH", was: "5,790 DH" }]);
    expect(locks).toEqual(["update"]);
    expect(transactionCalls).toBe(1);
  });
  it("applies an exact fixed-DH amount to one scooter using its original price", async () => {
    rows[0]!.price = "4,632 DH";
    rows[0]!.was = "5,790 DH";
    const result = await applyCatalogDiscount({
      target: { scope: "one", id: 1 },
      amountDh: 150,
    });
    expect(result.amountDh).toBe(150);
    expect(result.percentage).toBeNull();
    expect(result.updated).toEqual([
      { id: 1, name: "KUKIRIN G2 PRO", price: "5,640 DH", was: "5,790 DH" },
    ]);
    expect(writes).toEqual([{ price: "5,640 DH", was: "5,790 DH" }]);
  });
  it("applies a fixed-DH amount to all published scooters and skips unpriced ones", async () => {
    const result = await applyCatalogDiscount({
      target: { scope: "all" },
      amountDh: 500,
    });
    expect(result.updated.map(row => row.id)).toEqual([1]);
    expect(result.updated[0].price).toBe("5,290 DH");
    expect(result.skipped).toEqual([{ id: 3, name: "FAUVE SCANDAL PRO" }]);
    expect(rows[1].price).toBe("2,890 DH");
  });
  it("discounts all published priced scooters and explicitly skips unpriced models while leaving drafts alone", async () => {
    const result = await applyCatalogDiscount({
      target: { scope: "all" },
      percentage: 70,
    });
    expect(result.updated.map(row => row.id)).toEqual([1]);
    expect(result.updated[0].price).toBe("1,737 DH");
    expect(result.skipped).toEqual([{ id: 3, name: "FAUVE SCANDAL PRO" }]);
    expect(rows[2].price).toBe("Price to confirm");
    expect(rows[1].price).toBe("2,890 DH");
    expect(rows[1].published).toBe(false);
  });
  it("allows an explicitly selected draft to be discounted one at a time", async () => {
    const result = await applyCatalogDiscount({
      target: { scope: "one", id: 2 },
      percentage: 70,
    });
    expect(result.updated).toEqual([
      { id: 2, name: "SOFLOW SO ONE", price: "867 DH", was: "2,890 DH" },
    ]);
  });
  it("replaces an existing discount and restores it with percentage zero", async () => {
    await applyCatalogDiscount({
      target: { scope: "one", id: 1 },
      percentage: 20,
    });
    await applyCatalogDiscount({
      target: { scope: "one", id: 1 },
      percentage: 30,
    });
    expect(rows[0].price).toBe("4,053 DH");
    expect(rows[0].was).toBe("5,790 DH");
    await applyCatalogDiscount({
      target: { scope: "one", id: 1 },
      percentage: 0,
    });
    expect(rows[0].price).toBe("5,790 DH");
    expect(rows[0].was).toBeNull();
  });
  it("rolls back the whole bulk operation if any write fails", async () => {
    rows[2]!.price = "8,990 DH";
    const before = structuredClone(rows);
    failAt = 2;
    await expect(
      applyCatalogDiscount({ target: { scope: "all" }, percentage: 20 })
    ).rejects.toThrow("Simulated database write failure");
    expect(rows).toEqual(before);
  });
  it("rejects unpriced or missing individual scooters without any write", async () => {
    await expect(
      applyCatalogDiscount({ target: { scope: "one", id: 3 }, percentage: 20 })
    ).rejects.toMatchObject({ code: "PRECONDITION_FAILED" });
    await expect(
      applyCatalogDiscount({
        target: { scope: "one", id: 999 },
        percentage: 20,
      })
    ).rejects.toMatchObject({ code: "NOT_FOUND" });
    expect(writes).toHaveLength(0);
  });
  it("does not invent an original price when removing nonexistent discounts", async () => {
    const result = await applyCatalogDiscount({
      target: { scope: "all" },
      percentage: 0,
    });
    expect(result.updated).toHaveLength(0);
    expect(result.skipped).toHaveLength(2);
    expect(writes).toHaveLength(0);
  });
  it("rejects unavailable databases before attempting any writes", async () => {
    mocks.getDb.mockResolvedValue(null);
    await expect(
      applyCatalogDiscount({ target: { scope: "all" }, percentage: 20 })
    ).rejects.toMatchObject({ code: "PRECONDITION_FAILED" });
    expect(writes).toHaveLength(0);
  });
});

describe("catalog discount owner-only API", () => {
  it("rejects a non-owner before touching the database", async () => {
    await expect(
      appRouter
        .createCaller(context(false))
        .catalog.applyDiscount({ target: { scope: "all" }, percentage: 20 })
    ).rejects.toMatchObject({ code: "FORBIDDEN" });
    expect(mocks.getDb).not.toHaveBeenCalled();
  });
  it.each(DISCOUNT_PERCENTAGES)(
    "lets an authenticated owner apply a %s%% discount",
    async percentage => {
    const result = await appRouter
      .createCaller(context(true))
      .catalog.applyDiscount({
        target: { scope: "one", id: 1 },
        percentage,
      });
    expect(result.percentage).toBe(percentage);
    expect(result.updated[0].was).toBe("5,790 DH");
    expect(result.updated[0].price).toMatch(/^\d+,?\d*(?:\.\d{2})? DH$/);
    }
  );
  it.each([
    { target: { scope: "all" }, percentage: 80 },
    { target: { scope: "all" }, amountDh: 49 },
    { target: { scope: "all" }, amountDh: 501 },
    { target: { scope: "all" }, percentage: 20, amountDh: 100 },
    { target: { scope: "all" } },
    { target: { scope: "one" }, percentage: 20 },
    { target: { scope: "one", id: -1 }, percentage: 20 },
    { target: {}, percentage: 20 },
  ])(
    "rejects invalid percentage/fixed-DH/target inputs before touching the database",
    async input => {
      await expect(
        appRouter
          .createCaller(context(true))
          .catalog.applyDiscount(input as never)
      ).rejects.toMatchObject({ code: "BAD_REQUEST" });
      expect(mocks.getDb).not.toHaveBeenCalled();
    }
  );
});
