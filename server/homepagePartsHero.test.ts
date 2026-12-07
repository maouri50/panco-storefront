import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const home = readFileSync(new URL("../client/src/pages/Home.tsx", import.meta.url), "utf8");
const css = readFileSync(new URL("../client/src/categoryStorefront.css", import.meta.url), "utf8");

describe("homepage parts-promo removal", () => {
  it("keeps the Bison parts-finder promotion off the storefront homepage", () => {
    expect(home).not.toContain("catalog-parts-hero");
    expect(home).not.toContain("catalog-parts-orbit");
    expect(home).not.toContain("homepageBison");
    expect(home).not.toContain("BISON_MODEL_REFERENCES");
    expect(css).not.toContain("catalog-parts-orbit-float");
  });

  it("preserves the existing store heading, navigation, product listing and cart controls", () => {
    expect(home).toContain('<h1>{copy.title}</h1>');
    expect(home).toContain('className="catalog-nav"');
    expect(home).toContain('className="catalog-listing"');
    expect(home).toContain('className="catalog-cart-trigger"');
  });
});
