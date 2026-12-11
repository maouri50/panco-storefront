import { describe, expect, it } from "vitest";
import { canTrackVisitor, isTrackedStorePath } from "./visitorTracking";

describe("private first-party visitor tracking", () => {
  const browser = { hostname: "www.interpanco.com", protocol: "https:", consent: "allow" as const };
  it("only permits the real production custom domains", () => {
    expect(canTrackVisitor(browser)).toBe(true);
    expect(canTrackVisitor({ ...browser, hostname: "interpanco.com" })).toBe(true);
    for (const hostname of ["localhost", "northshop-zgmh8cdf.manus.space", "panco-storefront.vercel.app", "www.interpanco.com.evil.test", "8328-preview.manus.computer"]) expect(canTrackVisitor({ ...browser, hostname })).toBe(false);
    expect(canTrackVisitor({ ...browser, protocol: "http:" })).toBe(false);
  });
  it("respects browser opt-outs, DNT and Global Privacy Control", () => {
    expect(canTrackVisitor({ ...browser, consent: "unset" })).toBe(false);
    expect(canTrackVisitor({ ...browser, consent: "deny" })).toBe(false);
    expect(canTrackVisitor({ ...browser, doNotTrack: "1" })).toBe(false);
    expect(canTrackVisitor({ ...browser, doNotTrack: "yes" })).toBe(false);
    expect(canTrackVisitor({ ...browser, globalPrivacyControl: true })).toBe(false);
    expect(canTrackVisitor({ ...browser, doNotTrack: "0" })).toBe(true);
  });
  it("limits collection to public storefront route paths without query data", () => {
    for (const path of ["/", "/wheelchairs", "/contact", "/ma-trottinette", "/trouver-mes-pieces", "/products/bison-gt-800w", "/trouver-mes-pieces/bison-gt-1000w"]) expect(isTrackedStorePath(path)).toBe(true);
    for (const path of ["/admin", "/admin/test", "/api/analytics/visit", "/privacy", "/404", "/contact?phone=123", "/products/test#order", "https://evil.test/", "//evil.test/", "/products/../../admin", "/products/some@email.test"]) expect(isTrackedStorePath(path)).toBe(false);
  });
});
