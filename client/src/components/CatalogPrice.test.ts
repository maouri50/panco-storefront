import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import CatalogPrice from "./CatalogPrice";

const render = (props: Parameters<typeof CatalogPrice>[0]) =>
  renderToStaticMarkup(createElement(CatalogPrice, props));

describe("catalog price display", () => {
  it("crosses out a genuine original price before the current price", () => {
    expect(
      render({ price: "5,211 DH", was: "5,790 DH", currentAs: "b" })
    ).toBe("<del>5,790 DH</del><b>5,211 DH</b>");
  });

  it("shows only the current price when there is no genuine discount", () => {
    expect(render({ price: "5,790 DH", was: null })).toBe(
      "<strong>5,790 DH</strong>"
    );
    expect(render({ price: "5,790 DH", was: "1,000 DH" })).toBe(
      "<strong>5,790 DH</strong>"
    );
  });
});
