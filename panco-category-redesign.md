# Panco category storefront redesign

The homepage now follows the supplied Jump Way category-shopping rhythm: a compact sticky white header, green Panco identity and shopping controls, centered category title, search/filter/sort toolbar, desktop filter sidebar and three-column default grid. Phone screens show one large contained product image per row with centered model names and MAD prices; tablets use two columns. Genuine owner-entered discounts display a red crossed-out previous price. Original Panco starter imagery remains; Jump Way branding, product photography, specifications and promotion claims were not copied.

Functional controls include search, canonical category filtering, minimum/maximum price, genuine-sale and saved-model filters, stable newest/price/name sorting and desktop grid density. Saved models and cart lines persist safely in local storage. Different models keep separate quantities from 1–9. The existing server accepts one model per order, so the cart clearly offers an order action for each model, rather than silently combining different products.

Cash on Delivery uses the existing procedure and notification pipeline. The homepage checkout has exactly four customer fields, shows the selected first color and correct product/quantity/total, retains the green confirmation action, and provides a receipt or a visible error without clearing customer input. The product-detail route, admin editing and photo-upload code remain unchanged. English remains the default with visible French and Arabic options; Arabic uses RTL layout.

## Validation

Typecheck, 67 unit tests, standard build and Vercel build passed. Five gated live tests were skipped. The browser suite passed 44 scenarios: six localized category views, 24 product views, 12 additional responsive-width checks, one new owner-product/cart/home-and-detail checkout scenario, and one error-preservation scenario. Images loaded, no tested page overflowed, and the sticky header remained visible. Checkout tests intercepted order mutations; no live order or notification was sent.

## Hosting and existing configuration

This is a saved editing preview, not a GitHub push or Vercel deployment. No production catalog migration, backend modification, credential change or hosting change was performed. Existing Telegram/email delivery and independent admin sign-in still depend on the live host's configuration and were not verified in this redesign. See `panco-redesign-reference.md` for the supplied reference and preserved boundaries.
