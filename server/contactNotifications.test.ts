import { afterEach, describe, expect, it, vi } from "vitest";
import {
  contactEmailHtml,
  contactSummary,
  sendContactNotifications,
} from "./contactNotifications";

const inquiry = {
  customerName: "Atlas Test",
  email: "atlas@example.com",
  topic: "Care question",
  message: "How should I care for the leather?",
};
const config = {
  resendApiKey: "re_test",
  notificationEmail: "owner@example.com",
  emailFrom: "Interpanco <onboarding@resend.dev>",
  metaAccessToken: "",
  metaPhoneNumberId: "",
  whatsappDestination: "",
  whatsappTemplateName: "",
  whatsappTemplateLanguage: "en_US",
  metaGraphVersion: "v23.0",
  telegramBotToken: "token",
  telegramChatId: "123",
};

afterEach(() => vi.unstubAllGlobals());

describe("Interpanco contact notifications", () => {
  it("renders structured owner-facing contact details", () => {
    expect(contactSummary(inquiry)).toContain("Topic: Care question");
    expect(contactEmailHtml(inquiry)).toContain("Atlas Test");
  });

  it("includes an optional customer phone number in email and Telegram details", () => {
    const withPhone = { ...inquiry, phone: "+212 600 123 456" };
    expect(contactSummary(withPhone)).toContain("Phone: +212 600 123 456");
    expect(contactEmailHtml(withPhone)).toContain("+212 600 123 456");
    expect(contactSummary(inquiry)).not.toContain("Phone:");
  });

  it("escapes a phone number in the owner-facing email", () => {
    expect(
      contactEmailHtml({ ...inquiry, phone: "<script>alert(1)</script>" })
    ).toContain("&lt;script&gt;");
  });

  it("sends the inquiry to configured email and Telegram destinations", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(new Response("{}", { status: 200 }))
      .mockResolvedValueOnce(
        new Response(JSON.stringify({ ok: true }), { status: 200 })
      );
    vi.stubGlobal("fetch", fetchMock);

    await expect(sendContactNotifications(inquiry, config)).resolves.toEqual({
      email: "sent",
      telegram: "sent",
    });
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(fetchMock.mock.calls[1][0]).toContain("/sendMessage");
  });

  it("includes the customer's phone number in both owner notifications", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(new Response("{}", { status: 200 }))
      .mockResolvedValueOnce(
        new Response(JSON.stringify({ ok: true }), { status: 200 })
      );
    vi.stubGlobal("fetch", fetchMock);

    await sendContactNotifications(
      { ...inquiry, phone: "+212 600 123 456" },
      config
    );

    const email = JSON.parse(String(fetchMock.mock.calls[0]?.[1]?.body));
    const telegram = JSON.parse(String(fetchMock.mock.calls[1]?.[1]?.body));
    expect(email.text).toContain("Phone: +212 600 123 456");
    expect(email.html).toContain("+212 600 123 456");
    expect(telegram.text).toContain("Phone: +212 600 123 456");
  });
});
