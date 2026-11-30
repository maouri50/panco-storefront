import { describe, expect, it } from "vitest";
import {
  calculateCatalogDiscount,
  DISCOUNT_PERCENTAGES,
  removeCatalogDiscount,
} from "../shared/catalogDiscount";
import { isOrderablePrice, formatOrderTotal } from "../shared/orderMoney";

describe("automatic catalog discount maths", () => {
  it("offers exactly the requested seven percentages", () => {
    expect(DISCOUNT_PERCENTAGES).toEqual([10, 20, 30, 40, 50, 60, 70]);
  });
  it.each([
    [10, "5,211 DH"],
    [20, "4,632 DH"],
    [30, "4,053 DH"],
    [40, "3,474 DH"],
    [50, "2,895 DH"],
    [60, "2,316 DH"],
    [70, "1,737 DH"],
  ])(
    "calculates %s%% off from a 5,790 DH original price",
    (percentage, expected) => {
      expect(
        calculateCatalogDiscount({ price: "5,790 DH" }, Number(percentage))
      ).toEqual({ price: expected, was: "5,790 DH" });
    }
  );
  it.each([
    ["2,890 MAD", 70, "867 MAD"],
    ["MAD 1,234.56", 20, "MAD 987.65"],
    ["1.234,56 DH", 20, "987.65 DH"],
    ["1\u202f234,56 د.م.", 20, "987.65 د.م."],
    ["$999.99", 30, "$699.99"],
    ["0.05 DH", 50, "0.03 DH"],
  ])(
    "preserves currency and rounds %s at %s%% to cents",
    (price, percentage, expected) => {
      const change = calculateCatalogDiscount(
        { price: String(price) },
        Number(percentage)
      );
      expect(change?.price).toBe(expected);
      expect(change?.was).toBe(price);
      expect(isOrderablePrice(change!.price)).toBe(true);
    }
  );
  it("changes or repeats a discount without compounding it", () => {
    const first = calculateCatalogDiscount({ price: "5,790 DH" }, 20)!;
    expect(calculateCatalogDiscount(first, 20)).toEqual(first);
    expect(calculateCatalogDiscount(first, 30)).toEqual({
      price: "4,053 DH",
      was: "5,790 DH",
    });
    expect(calculateCatalogDiscount(first, 10)).toEqual({
      price: "5,211 DH",
      was: "5,790 DH",
    });
  });
  it("does not treat a lower or unrelated previous price as an original price", () => {
    expect(
      calculateCatalogDiscount({ price: "5,790 DH", was: "1,000 DH" }, 20)?.was
    ).toBe("5,790 DH");
    expect(
      calculateCatalogDiscount({ price: "5,790 DH", was: "$9,000" }, 20)?.was
    ).toBe("5,790 DH");
  });
  it.each([
    "Price to confirm",
    "",
    "0 DH",
    "-10 DH",
    "5,790 DH each",
    "Call for 100 DH",
    "MAD 100 $",
    "100.1234 DH",
    "1,23,456 DH",
  ])("skips invalid/unconfirmed price %s", price => {
    expect(calculateCatalogDiscount({ price }, 20)).toBeNull();
  });
  it.each([0, 5, 15, 80, 100, -10, NaN])(
    "rejects unsupported discount %s",
    value => {
      expect(() =>
        calculateCatalogDiscount({ price: "5,790 DH" }, value)
      ).toThrow();
    }
  );
  it("restores the original price and clears its crossed-out value", () => {
    expect(
      removeCatalogDiscount({ price: "4,632 DH", was: "5,790 DH" })
    ).toEqual({ price: "5,790 DH", was: null });
    expect(removeCatalogDiscount({ price: "5,790 DH" })).toBeNull();
    expect(
      removeCatalogDiscount({ price: "5,790 DH", was: "$9,000" })
    ).toBeNull();
    expect(
      removeCatalogDiscount({ price: "Price to confirm", was: "5,790 DH" })
    ).toBeNull();
  });
  it("keeps the new amount valid for canonical checkout totals", () => {
    const change = calculateCatalogDiscount({ price: "18,900 DH" }, 20)!;
    expect(change.price).toBe("15,120 DH");
    expect(formatOrderTotal(change.price, 2)).toBe("30240 DH");
  });
});
