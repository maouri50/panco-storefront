import { describe, expect, it } from "vitest";

const verify = process.env.RUN_RESEND_API_KEY_CHECK === "1" ? it : it.skip;

describe("Resend API key live validation", () => {
  verify(
    "authenticates a full or sending-only key without sending email",
    async () => {
      const key = process.env.RESEND_API_KEY ?? "";
      expect(Boolean(/^re_\S+$/.test(key))).toBe(true);

      const response = await fetch("https://api.resend.com/domains", {
        headers: { Authorization: `Bearer ${key}` },
        signal: AbortSignal.timeout(10_000),
      });
      const payload = (await response.json().catch(() => null)) as {
        name?: string;
        message?: string;
      } | null;
      // Sending-only keys cannot list domains. A specific permission denial
      // still proves the key is recognized, unlike an invalid-key response.
      const message = payload?.message ?? "";
      const invalidKey = /invalid.*(?:api|key)|(?:api|key).*invalid/i.test(
        message
      );
      const expectedRestrictedKey =
        [401, 403].includes(response.status) &&
        !invalidKey &&
        (payload?.name === "restricted_api_key" ||
          /only.*send|sending.*only|restricted.*send|restricted.*permission|not.*permission/i.test(
            message
          ));
      expect(response.ok || expectedRestrictedKey).toBe(true);
    },
    15_000
  );
});
