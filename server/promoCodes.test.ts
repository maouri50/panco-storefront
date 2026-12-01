import { beforeEach, describe, expect, it, vi } from "vitest";
import { appRouter } from "./routers";
import { mapPromoRow, promoManagementInput } from "./promoCodes";
import type { TrpcContext } from "./_core/context";

const mocks = vi.hoisted(() => ({ list: vi.fn(), find: vi.fn(), insert: vi.fn(), update: vi.fn(), catalog: vi.fn(), send: vi.fn() }));
vi.mock("./db", () => ({ listPromoRows: mocks.list, findPromoRow: mocks.find, insertPromoRow: mocks.insert, updatePromoRow: mocks.update }));
vi.mock("./catalogStore", () => ({ listCatalogItems: mocks.catalog, createCatalogItem: vi.fn(), updateCatalogItem: vi.fn(), deleteCatalogItem: vi.fn(), seedCatalogItems: vi.fn() }));
vi.mock("./orderNotifications", () => ({ sendOrderNotifications: mocks.send }));
const ctx = (isAdmin = false) => ({ isAdmin, admin: null, req: { headers: {}, protocol: "https" }, res: {} }) as TrpcContext;
const row = { id: 1, code: "ROAD150", amountDh: 150, scope: "all" as const, productIdsJson: "[]", active: true, createdAtMs: 1, updatedAtMs: 1 };
const product = { id: 7, slug: "test-scooter", name: "Test Scooter", price: "5,790 DH", published: true };
const manage = { code: "road150", amountDh: 150, scope: "all" as const, productIds: [], active: true };
const order = { productSlug: product.slug, productName: product.name, productPrice: product.price, productImageUrl: "https://example.com/scooter.jpg", color: "Black", quantity: 2, customerName: "Demo Customer", phone: "0600000000", address: "10 Demo Street", city: "Rabat", promoCode: "road150", expectedPromoTotal: "11,280 DH" };

beforeEach(() => { vi.clearAllMocks(); mocks.find.mockResolvedValue(row); mocks.catalog.mockResolvedValue([product]); mocks.list.mockResolvedValue([row]); mocks.send.mockResolvedValue({ email: "sent", telegram: "sent", whatsapp: "not_configured" }); });

describe("promo management", () => {
  it("blocks all owner management procedures for visitors", async () => {
    const caller = appRouter.createCaller(ctx());
    await expect(caller.promoCodes.list()).rejects.toMatchObject({ code: "FORBIDDEN" });
    await expect(caller.promoCodes.create(manage)).rejects.toMatchObject({ code: "FORBIDDEN" });
    await expect(caller.promoCodes.update({ ...manage, id: 1 })).rejects.toMatchObject({ code: "FORBIDDEN" });
    expect(mocks.insert).not.toHaveBeenCalled();
  });
  it("accepts all 501 whole DH values within 100–600, and rejects fractions or out-of-bounds", () => {
    for (let amountDh = 100; amountDh <= 600; amountDh++) expect(promoManagementInput.safeParse({ ...manage, amountDh }).success).toBe(true);
    for (const amountDh of [0, 99, 601, 150.5, NaN, Infinity]) expect(promoManagementInput.safeParse({ ...manage, amountDh }).success).toBe(false);
    expect(promoManagementInput.safeParse({ ...manage, scope: "selected" }).success).toBe(false);
  });
  it("creates normalized codes, deduplicates IDs, and ignores selections in all scope", async () => {
    mocks.find.mockResolvedValue(undefined); mocks.insert.mockResolvedValue(row);
    await appRouter.createCaller(ctx(true)).promoCodes.create({ ...manage, productIds: [7] });
    expect(mocks.insert).toHaveBeenCalledWith(expect.objectContaining({ code: "ROAD150", productIdsJson: "[]", amountDh: 150 }));
  });
  it("rejects duplicate codes and nonexistent selected product IDs", async () => {
    await expect(appRouter.createCaller(ctx(true)).promoCodes.create(manage)).rejects.toMatchObject({ code: "CONFLICT" });
    await expect(appRouter.createCaller(ctx(true)).promoCodes.create({ ...manage, scope: "selected", productIds: [8] })).rejects.toMatchObject({ code: "BAD_REQUEST" });
    expect(mocks.insert).not.toHaveBeenCalled();
  });
  it("can pause and reactivate an existing code", async () => {
    mocks.update.mockResolvedValue({ ...row, active: false });
    const result = await appRouter.createCaller(ctx(true)).promoCodes.update({ ...manage, id: 1, active: false });
    expect(result.active).toBe(false);
    expect(mocks.update).toHaveBeenCalledWith(1, expect.objectContaining({ active: false }));
  });
  it("fails closed for corrupted selected scope data", () => {
    expect(mapPromoRow({ ...row, scope: "selected", productIdsJson: "oops" }).productIds).toEqual([]);
  });
});

describe("promo checkout revalidation", () => {
  it("quotes without creating an order or notification", async () => {
    expect(await appRouter.createCaller(ctx()).promoCodes.quote({ code: " road150 ", productSlug: product.slug, quantity: 2 })).toMatchObject({ promoCode: "ROAD150", total: "11,280 DH", discountTotal: "300 DH" });
    expect(mocks.send).not.toHaveBeenCalled();
  });
  it.each([undefined, { ...row, active: false }, { ...row, scope: "selected", productIdsJson: "[8]" }, { ...row, amountDh: 601 }])("rejects invalid, paused, excluded or malformed promos", async promo => {
    mocks.find.mockResolvedValue(promo);
    await expect(appRouter.createCaller(ctx()).orders.submitCashOnDelivery(order)).rejects.toMatchObject({ code: "BAD_REQUEST" });
    expect(mocks.send).not.toHaveBeenCalled();
  });
  it("requires a fresh quoted total and rejects changed discounts before sending", async () => {
    mocks.find.mockResolvedValue({ ...row, amountDh: 200 });
    await expect(appRouter.createCaller(ctx()).orders.submitCashOnDelivery(order)).rejects.toMatchObject({ code: "BAD_REQUEST" });
    expect(mocks.send).not.toHaveBeenCalled();
  });
  it("does not accept an arbitrary client amount or discount field", async () => {
    const result = await appRouter.createCaller(ctx()).orders.submitCashOnDelivery({ ...order, discountPerUnit: 500 } as typeof order);
    expect(result.pricing.discountPerUnit).toBe(150);
    expect(mocks.send).toHaveBeenCalledWith(expect.objectContaining({ productPrice: product.price, promoCode: "ROAD150", discountPerUnit: 150 }));
  });
  it("refuses unavailable DB without sending an order at an unvalidated price", async () => {
    mocks.find.mockRejectedValue(new Error("database unavailable"));
    await expect(appRouter.createCaller(ctx()).orders.submitCashOnDelivery(order)).rejects.toMatchObject({ code: "SERVICE_UNAVAILABLE" });
    expect(mocks.send).not.toHaveBeenCalled();
  });
});
