import { describe, expect, it } from "vitest";
import { promoOrderPricing, type PromoDefinition } from "../shared/promoMoney";

const product = { id: 7, price: "5,790 DH", published: true };
const promo: PromoDefinition = { code: "ROAD-150", amountDh: 150, scope: "all", productIds: [], active: true };

describe("fixed-DH promo pricing", () => {
  it("accepts arbitrary integer discount values from 100 through 600", () => {
    for (const amountDh of [100, 150, 200, 250, 300, 350, 400, 450, 500, 550, 600]) {
      expect(promoOrderPricing({ ...promo, amountDh }, product, 1)?.discountPerUnit).toBe(amountDh);
    }
    expect(promoOrderPricing({ ...promo, amountDh: 99 }, product, 1)).toBeNull();
    expect(promoOrderPricing({ ...promo, amountDh: 601 }, product, 1)).toBeNull();
    expect(promoOrderPricing({ ...promo, amountDh: 150.5 }, product, 1)).toBeNull();
  });

  it("subtracts the fixed discount per scooter and multiplies it by quantity", () => {
    expect(promoOrderPricing(promo, product, 2)).toEqual({
      promoCode: "ROAD-150",
      discountPerUnit: 150,
      discountTotal: "300 DH",
      subtotal: "11,580 DH",
      total: "11,280 DH",
      unitPrice: "5,640 DH",
    });
  });

  it("only discounts published products in scope and never makes an order free", () => {
    expect(promoOrderPricing({ ...promo, scope: "selected", productIds: [8] }, product, 1)).toBeNull();
    expect(promoOrderPricing(promo, { ...product, published: false }, 1)).toBeNull();
    expect(promoOrderPricing({ ...promo, amountDh: 600 }, { ...product, price: "600 DH" }, 1)).toBeNull();
    expect(promoOrderPricing({ ...promo, active: false }, product, 1)).toBeNull();
  });

  it("rejects invalid or non-DH prices and out-of-range quantities", () => {
    expect(promoOrderPricing(promo, { ...product, price: "Price to confirm" }, 1)).toBeNull();
    expect(promoOrderPricing(promo, { ...product, price: "$5,790" }, 1)).toBeNull();
    expect(promoOrderPricing(promo, product, 0)).toBeNull();
    expect(promoOrderPricing(promo, product, 10)).toBeNull();
  });
});
