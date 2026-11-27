# Resend setup status — 27 November 2026

The user-requested storefront state from checkpoint `358a2fc2` was restored via rollback checkpoint `4ab515e2`. This also restores its original email-first notification behavior; the later Telegram-first code change is not active.

A fresh `RESEND_API_KEY` was entered through the secure project configuration card. An opt-in live Vitest test validated that Resend recognizes it as a Sending-access key, without sending email. The recipient remains `saadyou50@gmail.com` and the default sender is `Panco <onboarding@resend.dev>`.

One clearly labelled email with subject `[Panco setup test] Order email connection check` was submitted to that inbox. Resend accepted it (HTTP200). Inbox/spam arrival still requires owner confirmation. No customer order was created and no Telegram notification was sent.

This setup changes the Manus project/preview environment only. No GitHub push, Vercel environment change, or Vercel redeployment was performed. Independent production hosting still requires the same valid key and recipient in the correct Vercel project, followed by redeployment. A custom sender address requires a verified domain in Resend.

`server/resend.apiKey.test.ts` is gated by `RUN_RESEND_API_KEY_CHECK=1`; ordinary unit-test runs do not call Resend. Credentials remain server-side and are not stored in this file or source control.

Official setup references: https://resend.com/docs/create-an-api-key and https://resend.com/docs/knowledge-base/403-error-resend-dev-domain . The latter restricts the temporary resend.dev sender to the Resend account owner's address.
