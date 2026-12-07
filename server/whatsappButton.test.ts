import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { WHATSAPP_CONTACT_URL } from "../shared/contactLinks";

const app = readFileSync(new URL("../client/src/App.tsx", import.meta.url), "utf8");
const finder = readFileSync(new URL("../client/src/pages/PartsFinder.tsx", import.meta.url), "utf8");

describe("floating WhatsApp widget removal", () => {
  it("does not mount the green floating button anywhere in the shared storefront shell", () => {
    expect(app).not.toContain('import WhatsAppButton from "./components/WhatsAppButton"');
    expect(app).not.toContain("<WhatsAppButton />");
  });

  it("retains the owner's verified destination for explicit inline finder help links", () => {
    expect(WHATSAPP_CONTACT_URL).toBe("https://wa.me/saadpan");
    expect(finder).toContain("href={WHATSAPP_CONTACT_URL}");
  });
});
