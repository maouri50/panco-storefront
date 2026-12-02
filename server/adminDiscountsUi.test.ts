import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import AdminDiscounts from "../client/src/components/AdminDiscounts";

const items = [
  {
    id: 1,
    name: "KUKIRIN G2 PRO",
    price: "5,790 DH",
    was: undefined,
    published: true,
  },
  {
    id: 2,
    name: "UNPRICED SCOOTER",
    price: "Price to confirm",
    was: undefined,
    published: false,
  },
];
const render = (props: Partial<Parameters<typeof AdminDiscounts>[0]> = {}) =>
  renderToStaticMarkup(
    createElement(AdminDiscounts, {
      items,
      busy: false,
      pending: false,
      notice: "",
      onApply: vi.fn(),
      ...props,
    })
  );

describe("admin automatic discount controls", () => {
  it("offers both discount modes, all sixteen percentage choices, and the one/all-scooter selector", () => {
    const html = render();
    for (const percentage of [
      1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 20, 30, 40, 50, 60, 70,
    ])
      expect(html).toContain(`value="${percentage}"`);
    expect((html.match(/type="radio"/g) || []).length).toBe(18);
    expect(html).toContain('aria-label="Discount type"');
    expect(html).toContain("Fixed DH");
    expect(html).toContain("fixed discount from 50 to 500 DH");
    expect(html).toContain('aria-label="Discount target"');
    expect(html).toContain('value="all"');
    expect(html).toContain("drafts excluded");
    expect(html).toContain("Remove discount");
  });
  it("previews the currently edited scooter with a crossed-out original price", () => {
    const html = render({ selectedId: 1 });
    expect(html).toContain("Preview: 10% off");
    expect(html).toContain("<del>5,790 DH</del>");
    expect(html).toContain("<strong>5,211 DH</strong>");
    expect(html).toContain("Apply 10% discount");
  });
  it("keeps the saved original price when previewing an existing discount", () => {
    const html = render({
      selectedId: 1,
      items: [{ ...items[0], price: "4,632 DH", was: "5,790 DH" }],
    });
    expect(html).toContain("<del>5,790 DH</del>");
    expect(html).toContain("<strong>5,211 DH</strong>");
    expect(html).toContain("discounts do not stack");
  });
  it("shows why an unpriced selected scooter is skipped", () => {
    const html = render({ selectedId: 2 });
    expect(html).toContain("Skipped — price not confirmed or unsupported");
    expect(html).toMatch(/type="submit" disabled=""/);
  });
  it("requires a target rather than applying to all automatically", () => {
    const apply = vi.fn();
    const html = render({ onApply: apply });
    expect(html).toContain("Choose a scooter or all scooters");
    expect(html).toMatch(/type="submit" disabled=""/);
    expect(apply).not.toHaveBeenCalled();
  });
  it("disables the form while saving and renders accessible result/error messages", () => {
    const html = render({
      selectedId: 1,
      busy: true,
      pending: true,
      notice: "Discount applied",
      error: "Retry after refresh",
    });
    expect(html).toContain('<fieldset disabled="">');
    expect(html).toContain("Saving prices…");
    expect(html).toContain('role="status">Discount applied');
    expect(html).toContain('role="alert">Retry after refresh');
  });
});
