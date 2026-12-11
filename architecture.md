# Interpanco architecture

Preserve React, TypeScript, Vite SSR, tRPC, Express, MySQL/Drizzle, Vercel functions and production Blob media. /home/ubuntu/north-atelier is the migrated editing preview; /home/ubuntu/panco-storefront-sync is the preserved repository for the owner's current GitHub/Vercel production release. Synchronize intended source changes without resetting either repository or publishing Manus hosting.

## Visitor analytics

A non-rendering React route effect posts only an allowlisted path to /api/analytics/visit after a visible public-page navigation and explicit visitor consent. A compact allow/decline notice is shown until a preference is saved; settings remain accessible at /privacy. Browser privacy signals override an allow choice. The endpoint is write-only and fails safely; it requires a consent marker, the production Vercel environment, the real custom domain and a same-origin browser request. Server-side edge headers supply approximate city/country and IP. Daily HMAC keys provide coarse non-cookie daily visitor estimates; raw IP and user agent are never stored. Masked IP and coarse device category are kept with counts and last page, with a rolling 30-day retention. Existing owner cookies are validated to exclude owner browsing.

The existing adminProcedure protects analytics.summary. The admin panel polls every 30 seconds while visible, provides 1/7/30-day UTC filters, never invents values when unavailable, and explains estimated sessions/visitors and city uncertainty. Additive table setup is lazy and idempotent, with committed SQL. Analytics is independent of orders, payments, catalog mutations and notification providers.

## Visual design

Reuse the existing paper-ledger admin style: warm shell/bone panels, fine borders, Playfair Display headings, DM Mono body text and the existing green confirmation token for totals and trend bars. Mobile metrics stack into two columns, trend and city sections stack vertically, and recent activity has an explicitly labelled horizontal table scroll. No decorative assets or external analytics widget are introduced.
