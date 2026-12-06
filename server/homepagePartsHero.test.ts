import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const home = readFileSync(new URL("../client/src/pages/Home.tsx", import.meta.url), "utf8");
const css = readFileSync(new URL("../client/src/categoryStorefront.css", import.meta.url), "utf8");

describe("homepage Bison parts hero", () => {
  it("uses the current Bison catalog images and only read-only model references as a preview fallback", () => {
    expect(home).toContain("catalogBisonModels.length ? catalogBisonModels : BISON_MODEL_REFERENCES");
    expect(home).toContain("homepageBison.image");
    expect(home).toContain("homepageBison.gallery");
    expect(home).not.toContain("lupeo.fr/wp-content");
  });
  it("links the circle and primary CTA to the selected model and current language", () => {
    expect(home).toContain("encodeURIComponent(homepageBison.slug)");
    expect(home).toContain("?lang=${locale}");
    expect(home.match(/href=\{homepageFinderHref\}/g)?.length).toBe(2);
    expect(home).toContain("setHomepageBisonSlug(model.slug)");
  });
  it("keeps the catalog heading intact and exposes accessible model and photo controls", () => {
    expect(home).toContain('<h2 id="catalog-parts-hero-title">');
    expect(home).toContain('<h1>{copy.title}</h1>');
    expect(home).toContain("aria-pressed={homepageBison.slug === model.slug}");
    expect(home).toContain("aria-pressed={homepagePhotoIndex === index}");
  });
  it("uses contained complete product photos and disables circle motion when requested", () => {
    expect(css).toContain("catalog-parts-orbit-float 4.5s");
    expect(css).toContain("catalog-parts-orbit-spin 17s");
    expect(css).toContain(".catalog-parts-orbit, .catalog-parts-orbit__ring { animation: none; }");
    expect(css).toContain("object-fit: contain");
  });
});
