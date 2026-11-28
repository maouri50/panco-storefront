import { describe, expect, it } from "vitest";
import { formatOrderTotal, isOrderablePrice } from "../shared/orderMoney";
import { orderTotal } from "./orderNotifications";

describe("COD money formatting", () => {
  it.each([
    ["2,490 MAD", 2, "4980 MAD"],
    ["2 490 MAD", 1, "2490 MAD"],
    ["2.490,50 MAD", 2, "4981 MAD"],
    ["2,490.50 MAD", 1, "2490.50 MAD"],
    ["2490,50 MAD", 1, "2490.50 MAD"],
    ["$78", 2, "$156"],
    ["Contact us", 2, "Contact us × 2"],
  ])("formats %s × %i as %s", (price, quantity, expected) => {
    expect(formatOrderTotal(price, quantity)).toBe(expected);
    expect(orderTotal({ productPrice: price, quantity })).toBe(expected);
  });

  it.each([
    ["5,790 DH", true],
    ["MAD 15,990", true],
    ["0 DH", false],
    ["Price to confirm", false],
    ["1,2,3 DH", false],
    ["-5 DH", false],
  ])("%s orderable: %s", (price, expected) => {
    expect(isOrderablePrice(price)).toBe(expected);
  });
});
