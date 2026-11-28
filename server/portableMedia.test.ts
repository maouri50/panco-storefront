import { describe, expect, it } from "vitest";
import { scooterImages, scooterProducts } from "../shared/scooterCatalog";

describe("portable Interpanco scooter media", () => {
  it("uses direct HTTPS images that do not depend on a Manus-hosted storefront or server proxy", () => {
    for (const reference of Object.values(scooterImages)) {
      const url = new URL(reference);
      expect(url.protocol).toBe("https:");
      expect(url.hostname).not.toMatch(/manus\.space|manus\.computer/);
      expect(url.pathname).not.toContain("/manus-storage/");
    }
    expect(scooterProducts.every(p => p.image.startsWith("https://"))).toBe(true);
  });
});
