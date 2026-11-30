import { beforeEach, describe, expect, it, vi } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

const mocks = vi.hoisted(() => ({
  createCatalogItem: vi.fn(),
  deleteCatalogItem: vi.fn(),
  listCatalogItems: vi.fn(),
  seedCatalogItems: vi.fn(),
  updateCatalogItem: vi.fn(),
  sendOrderNotifications: vi.fn(),
}));

vi.mock("./catalogStore", () => ({
  createCatalogItem: mocks.createCatalogItem,
  deleteCatalogItem: mocks.deleteCatalogItem,
  listCatalogItems: mocks.listCatalogItems,
  seedCatalogItems: mocks.seedCatalogItems,
  updateCatalogItem: mocks.updateCatalogItem,
}));
vi.mock("./orderNotifications", () => ({
  sendOrderNotifications: mocks.sendOrderNotifications,
}));

function context(): TrpcContext {
  return {
    req: { protocol: "https", headers: {} } as TrpcContext["req"],
    res: {} as TrpcContext["res"],
    admin: null,
    isAdmin: false,
  };
}

const pricedProduct = {
  id: 1,
  slug: "teverun-fighter-11",
  name: "TEVERUN FIGHTER 11",
  category: "TEVERUN",
  price: "18,900 DH",
  image: "https://images.example/scooter.jpg",
  gallery: ["https://images.example/scooter.jpg"],
  swatches: [],
  colors: [
    {
      name: "Black",
      color: "#222222",
      image: "https://images.example/scooter.jpg",
    },
  ],
  description: "A product description for testing the server price check.",
  highlights: ["Product detail"],
  published: true,
  displayOrder: 1,
};

const codInput = {
  productSlug: "teverun-fighter-11",
  productName: "TEVERUN FIGHTER 11",
  productPrice: "18,900 DH",
  productImageUrl: "https://images.example/scooter.jpg",
  color: "Black",
  quantity: 1,
  customerName: "Test Customer",
  phone: "+212600000000",
  address: "10 Demo Street",
  city: "Casablanca",
};

describe("Cash on Delivery catalog validation", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.listCatalogItems.mockResolvedValue([pricedProduct]);
    mocks.sendOrderNotifications.mockResolvedValue({
      email: "sent",
      whatsapp: "not_configured",
      telegram: "not_configured",
    });
  });

  it("rejects a Price to confirm model even if the client claims an arbitrary numeric amount", async () => {
    mocks.listCatalogItems.mockResolvedValue([
      {
        ...pricedProduct,
        slug: "fauve-scandal-pro",
        name: "FAUVE SCANDAL PRO",
        price: "Price to confirm",
      },
    ]);
    const caller = appRouter.createCaller(context());

    await expect(
      caller.orders.submitCashOnDelivery({
        ...codInput,
        productSlug: "fauve-scandal-pro",
        productName: "FAUVE SCANDAL PRO",
        productPrice: "1,000 DH",
      })
    ).rejects.toMatchObject({ code: "PRECONDITION_FAILED" });
    expect(mocks.sendOrderNotifications).not.toHaveBeenCalled();
  });

  it("rejects a stale or edited name/price before contacting notification services", async () => {
    const caller = appRouter.createCaller(context());

    await expect(
      caller.orders.submitCashOnDelivery({ ...codInput, productPrice: "1 DH" })
    ).rejects.toMatchObject({ code: "BAD_REQUEST" });
    expect(mocks.sendOrderNotifications).not.toHaveBeenCalled();
  });

  it("rejects models not present in the published catalog", async () => {
    mocks.listCatalogItems.mockResolvedValue([]);
    const caller = appRouter.createCaller(context());

    await expect(
      caller.orders.submitCashOnDelivery(codInput)
    ).rejects.toMatchObject({ code: "NOT_FOUND" });
    expect(mocks.sendOrderNotifications).not.toHaveBeenCalled();
  });

  it("sends only the canonical catalog name and price for a priced product", async () => {
    const caller = appRouter.createCaller(context());

    await expect(
      caller.orders.submitCashOnDelivery(codInput)
    ).resolves.toMatchObject({ success: true });
    expect(mocks.sendOrderNotifications).toHaveBeenCalledWith(
      expect.objectContaining({
        productName: pricedProduct.name,
        productPrice: pricedProduct.price,
        customerName: codInput.customerName,
      })
    );
    expect(mocks.sendOrderNotifications.mock.calls[0]?.[0]).not.toHaveProperty(
      "productSlug"
    );
  });

  it("uses the current discounted price and rejects the crossed-out original amount", async () => {
    mocks.listCatalogItems.mockResolvedValue([
      { ...pricedProduct, price: "15,120 DH", was: "18,900 DH" },
    ]);
    const caller = appRouter.createCaller(context());
    await expect(
      caller.orders.submitCashOnDelivery(codInput)
    ).rejects.toMatchObject({ code: "BAD_REQUEST" });
    expect(mocks.sendOrderNotifications).not.toHaveBeenCalled();
    await expect(
      caller.orders.submitCashOnDelivery({
        ...codInput,
        productPrice: "15,120 DH",
      })
    ).resolves.toMatchObject({ success: true });
    expect(mocks.sendOrderNotifications).toHaveBeenCalledWith(
      expect.objectContaining({ productPrice: "15,120 DH" })
    );
  });
});
