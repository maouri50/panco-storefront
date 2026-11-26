import { afterEach, describe, expect, it, vi } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

const context: TrpcContext = {
  req: { protocol: "https", headers: {} } as TrpcContext["req"],
  res: {} as TrpcContext["res"],
  admin: null,
  isAdmin: false,
};

const order = {
  productName: "Panco Urban",
  productPrice: "2,490 MAD",
  productImageUrl: "https://images.example.test/panco-urban.jpg",
  color: "Graphite",
  quantity: 1,
  customerName: "Telegram Test",
  phone: "+212600000000",
  address: "Preview only, no delivery",
  city: "Marrakech",
};

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

describe("Cash on Delivery Telegram delivery", () => {
  it("confirms the order when Telegram succeeds even if email is not configured", async () => {
    vi.stubEnv("RESEND_API_KEY", "");
    vi.stubEnv("ORDER_NOTIFICATION_EMAIL", "");
    vi.stubEnv("META_WHATSAPP_ACCESS_TOKEN", "");
    vi.stubEnv("META_WHATSAPP_PHONE_NUMBER_ID", "");
    vi.stubEnv("META_WHATSAPP_OWNER_NUMBER", "");
    vi.stubEnv("TELEGRAM_BOT_TOKEN", "123456:telegram-test-token");
    vi.stubEnv("TELEGRAM_OWNER_CHAT_ID", "123456789");

    const fetchMock = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ ok: true, result: { message_id: 101 } }), {
        status: 200,
      })
    );
    vi.stubGlobal("fetch", fetchMock);

    const result = await appRouter
      .createCaller(context)
      .orders.submitCashOnDelivery(order);

    expect(result).toMatchObject({
      success: true,
      telegramSent: true,
      whatsappSent: false,
    });
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock.mock.calls[0]?.[0]).toBe(
      "https://api.telegram.org/bot123456:telegram-test-token/sendPhoto"
    );
  });
});
