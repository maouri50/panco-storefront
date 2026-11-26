# Panco category storefront redesign

Recovery point: scooter conversion checkpoint `46bd0f97`. Earlier conversion notes are in `scooter-conversion.md`; older unrelated project tasks remain archived in `prior-project-backlog.md`.

- [x] Re-read the current WebDev, research and screenshot inspection guidance.
- [x] Inspect the supplied Jump Way category page and all 14 ordered screenshot crops.
- [x] Preserve Panco branding, managed products, original scooter imagery and starter prices.
- [x] Replace the campaign homepage with compact white/green category shopping layout.
- [x] Keep language selection (English default, French and Arabic RTL).
- [x] Add functional search, category/price/sale/saved filters, sorting and desktop density controls.
- [x] Show one full-width product card per mobile row rather than hidden horizontal rail.
- [x] Keep separate cart models/quantities and existing single-model COD payload contract.
- [x] Keep exactly four customer fields and green confirmation action.
- [x] Preserve all backend notification/admin/upload code and settings; no live test notifications.
- [x] Run all tests, typecheck, standard build and Vercel build (67 passed, 5 gated live tests skipped).
- [x] Validate mobile/desktop, all locales, filters, cart, images and mocked COD success/error (44 browser scenarios passed).
- [x] Prepare final preview checkpoint and report preview-only hosting boundary.

Validation completed 26 November 2026. Six EN/FR/AR desktop/mobile categories and 24 product views passed, plus 12 extra width/RTL/sticky-header scenarios. A mocked new owner product retained its name, description, genuine discount, primary photo and route; cart quantities persisted independently; homepage/detail COD success and homepage error preservation passed. Final checkout and receipt screenshots were inspected.

No backend, database, credentials, upload settings, notification configuration or independent hosting changes were made for this category redesign. No live order or external notification test was sent. Preview credentials and independent admin sign-in were not reconfigured or verified. Existing notification behavior still depends on the host's configured credentials. The Vercel build passed locally; no GitHub push or Vercel deployment was performed.
