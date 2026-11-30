import { readFileSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

const state = vi.hoisted(() => ({ path: "/", locale: "en" as "en" | "fr" | "ar" }));
vi.mock("wouter", () => ({ useLocation: () => [state.path, vi.fn()] }));
vi.mock("../client/src/contexts/LocaleContext", () => ({ useLocale: () => ({ locale: state.locale }) }));

import WhatsAppButton, { isWhatsAppCustomerPage, WHATSAPP_CONTACT_URL } from "../client/src/components/WhatsAppButton";
const stylesheet = readFileSync(new URL("../client/src/components/WhatsAppButton.css", import.meta.url), "utf8");
const render = () => renderToStaticMarkup(createElement(WhatsAppButton));

describe("Interpanco WhatsApp contact button", () => {
  it("uses the owner's verified username link, not a guessed telephone number", () => {
    state.path = "/";
    state.locale = "en";
    expect(WHATSAPP_CONTACT_URL).toBe("https://wa.me/saadpan");
    const html = render();
    expect(html).toContain('href="https://wa.me/saadpan"');
    expect(html).toContain('target="_blank"');
    expect(html).toContain('rel="noopener noreferrer"');
    expect(html).toContain('aria-hidden="true"');
    expect(html).not.toContain("<script");
    expect(html).not.toContain("<img");
  });

  it.each(["/", "/contact", "/products/soflow-so-one", "/products/kukirin-g2-pro/"])("renders on customer route %s", path => {
    state.path = path;
    expect(isWhatsAppCustomerPage(path)).toBe(true);
    expect(render()).toContain('class="whatsapp-float"');
  });

  it.each(["/admin", "/admin/orders", "/404", "/api/trpc", "/products/", "/products/model/edit", "/not-found"])("stays absent on non-customer route %s", path => {
    state.path = path;
    expect(isWhatsAppCustomerPage(path)).toBe(false);
    expect(render()).toBe("");
  });

  it.each([
    ["en", "Chat with Interpanco on WhatsApp"],
    ["fr", "Contacter Interpanco sur WhatsApp"],
    ["ar", "تواصل مع إنترپانكو على واتساب"],
  ] as const)("provides an accessible label in %s", (locale, label) => {
    state.path = "/contact";
    state.locale = locale;
    expect(render()).toContain(`aria-label="${label}"`);
    expect(render()).toContain(`title="${label}"`);
  });

  it("keeps the button fixed at bottom-right with safe-area and reduced-motion support", () => {
    expect(stylesheet).toContain("position: fixed");
    expect(stylesheet).toContain("border-radius: 50%");
    expect(stylesheet).toContain("background: #25d366");
    expect(stylesheet).toContain("safe-area-inset-bottom");
    expect(stylesheet).toContain("safe-area-inset-right");
    expect(stylesheet).toContain("@media (max-width: 680px)");
    expect(stylesheet).toContain("prefers-reduced-motion: reduce");
    expect(stylesheet).toContain(".whatsapp-float:focus-visible");
  });

  it("hides behind the existing checkout, cart and menu dialogs instead of blocking them", () => {
    expect(stylesheet).toContain('[role="dialog"][data-state="open"]');
    expect(stylesheet).toContain(".direct-order-modal");
    expect(stylesheet).toContain(".checkout-overlay");
    expect(stylesheet).toContain(".bag-drawer--open");
    expect(stylesheet).toContain(".mobile-menu");
    expect(stylesheet).toContain("visibility: hidden");
    expect(stylesheet).toContain("pointer-events: none");
  });
});
