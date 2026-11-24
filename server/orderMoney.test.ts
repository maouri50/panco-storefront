import { describe, expect, it } from "vitest";
import { formatOrderTotal } from "../shared/orderMoney";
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
});
