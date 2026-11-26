# Panco category redesign reference notes

Reference requested by the user: https://jump-way.ma/categorie-produit/trottinettes-electriques/
Attached mobile reference: `/home/ubuntu/upload/1000030311.jpg` (1080 × 10242 px). It is a long mobile screenshot; ordered overlapping crops are being inspected because detailed item labels and card spacing are too small in the full-height view.

## Verified from the category page text
- Category-first shopping page titled “Trottinettes électriques”; products are presented as a listing rather than a campaign-led homepage.
- A “Showing 1–24 of 149 results” count appears above product cards, along with a show-sidebar/filter toggle, grid-density controls, and a sort menu (popularity, rating, newest, price ascending/descending).
- Cards include product imagery, optional sale/code badges, centered product name, and “Ajouter au panier” button; at least one variable product uses “Sélectionner les options.”
- Footer includes service/delivery claims and manufacturer-brand names; Panco must not reuse those unsupported claims, brands, or their product/specification data.
- The retrieved page has textual category/controls/card details, but visual dimensions and exact colors are being checked in the browser and attached screenshot.

## Design constraints for Panco
Keep Panco identity and the four current illustrative scooter models with their existing MAD starter prices. Do not copy Jump Way logo, photos, model names, promotion codes, discount claims, or factual specifications. Preserve the existing locale selector, product routes, cart/Cash on Delivery form, admin/upload path, and server-side Telegram/email notification pipeline. Keep work in preview; do not intentionally deploy to the user’s independent GitHub/Vercel hosting.

## Screenshot inspection, ordered crops 1–14
All 14 overlapping crops inspected top-to-bottom. Crop 1 shows the browser chrome, compact white shop header (hamburger, green identity, account/cart with total), then a plain white toolbar with show-sidebar and sort icon. Crops 2–3 show a large near-square promotional scooter artwork and centered metadata: regular-weight title, red crossed-out prior price above bold dark current price, and bright green rectangular shopping button. Crops 4–7 repeat the same frame rhythm for the next two models, with almost full-width images and modest white spacing between products. Crops 8–12 show the same layout for the following three scooters. Crops 13–14 show a final partly visible scooter with multiple circular color swatches above its two-line title and prices. The final crop ends mid-card; no footer is present in the attached reference. Repeated overlap content reconciled without treating it as extra cards. Technical specs, Black Friday artwork and commercial claims belong to Jump Way and will not be reused as Panco facts.

The current desktop page was opened in the browser on 26 November 2026. It shows a compact white identity/search/cart header, green category navigation row, dark category-title band, left search/brand/price/spec sidebar, and a three-column listing. Panco will use the compact white/green shopping hierarchy and dynamic category/price filters, avoiding fake technical filters because no verified specifications are available.

Chosen implementation: white compact Panco category storefront, persistent existing announcement configuration, language dropdown, functional catalog search/category/price/sale/saved filters, stable newest-first and price/name sorting, desktop grid density, one full-width image/card per mobile row, green shopping action, accessible cart and exactly four-field COD overlay. Keep original illustrative photos and starter prices without invented discounts. The cart will retain separate scooter models and quantities; the existing server order contract accepts one model per order, so checkout is explicitly per model rather than silently combining unrelated model quantities.
