# Interpanco SEO update

The storefront now returns its public React pages as server-rendered HTML. Titles, descriptions, canonical URLs, social-preview tags and product content are available without waiting for browser JavaScript. Google recommends server rendering or prerendering for users and crawlers; it also recommends concise, descriptive page titles and unique descriptions rather than keyword stuffing.[1] [2] [3]

The homepage includes readable English, French and Arabic information about electric scooters, trottinettes électriques and electric mobility in Morocco. Electric bikes are mentioned as an inquiry, not as an invented catalog category: the current catalog focuses on scooters. The normal spelling “trottinette” is used rather than repeating misspellings.

## What follows the admin catalog

Product titles, descriptions, images and prices come from the published catalog. Real, priced products receive Product and Offer JSON-LD with the actual MAD amount. Products whose price still needs confirmation do not receive an invented price. Stock, customer ratings, return policies, shipping charges and performance specifications are not invented. Product and Offer markup can make eligible pages appear in richer search results, but Google decides whether to display them.[4]

Models explicitly marked “Preview model” remain usable in the preview but are noindexed and excluded from merchant markup and the sitemap. No product, customer, order or newsletter record was created or edited for this SEO update. Checkout and notification procedures remain unchanged.

`/sitemap.xml` is generated from the current published, non-preview catalog. It lists product pages and their images, as well as the English, French and Arabic URL variants. `/robots.txt` declares the sitemap and blocks crawling of API, admin and diagnostic paths. The admin HTML also has a noindex tag. Genuine missing pages return HTTP 404. Temporary catalog failures are not converted into product 404s; a failed sitemap read returns HTTP 503 instead of publishing an empty replacement sitemap.

## Independent Vercel hosting

The Vercel build produces the static client assets, the existing API function and a separate storefront renderer. The renderer is bundled into `api/storefront.mjs`, and its built HTML template is included explicitly. It uses the existing Vercel database and does not call the Manus preview server. Keep the existing database, admin, Resend and Telegram environment values in the user's Vercel project.

Vercel uses ordered routes for this SSR conversion: the explicit homepage rule runs before filesystem handling, then existing static files are served, API paths retain their adapter, and other pages reach the storefront renderer. The HTML template stays outside the published static directory. This avoids both a raw static homepage and Vercel's filesystem-level root 404 when the directory has no static index. Ordered-route processing is documented by Vercel.[7]

The canonical production origin is explicitly `https://www.interpanco.com` in `shared/seo.ts`, not a Manus preview URL and not a user-supplied Host header. If the preferred public domain changes, change this constant and redeploy. Language variants use `?lang=fr` and `?lang=ar`; English has a clean canonical URL. The domain's Vercel settings should redirect the non-preferred hostname to the preferred hostname. No DNS settings are changed by this SEO update.

## Google indexing after deployment

1. In Google Search Console, add and verify the domain property `interpanco.com` using the TXT record Google provides. This requires the owner's Google and DNS access.
2. Submit `https://www.interpanco.com/sitemap.xml` in the Sitemaps section.
3. Inspect the homepage and one real product URL, then request indexing. Check the French homepage at `https://www.interpanco.com/?lang=fr` as well.
4. Test a real priced product with Google's Rich Results Test. Missing recommended fields are not filled with fabricated claims.

A sitemap helps discovery but does not guarantee crawling or indexing.[5] SEO cannot repair a DNS or network-access problem. Google and customers still need reliable access to the independent domain.

## Verification commands

Run `pnpm check`, `pnpm test`, `pnpm build` and `pnpm build:vercel`. Start the ordinary production server with `PORT=4101 NODE_ENV=production node dist/index.js`, then run `BASE=http://localhost:4101 bash scripts/verify-ssr.sh` against the starter preview catalog. For a real product, supply `PRODUCT_PATH=/products/your-real-slug PRODUCT_FLAGS=state,ogimage`.

The renderer tests run from source on a fresh checkout and cover metadata escaping, exact cache seeding, multilingual rendering, actual MAD offers, non-merchant preview products, no private prefetch, genuine missing products and database-error propagation.

## References

[1]: https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics "Google Search Central: JavaScript SEO basics"
[2]: https://developers.google.com/search/docs/appearance/title-link "Google Search Central: Title links"
[3]: https://developers.google.com/search/docs/appearance/snippet "Google Search Central: Snippets and meta descriptions"
[4]: https://developers.google.com/search/docs/appearance/structured-data/merchant-listing "Google Search Central: Merchant product structured data"
[5]: https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview "Google Search Central: Sitemap overview"
[6]: https://vercel.com/docs/routing/rewrites "Vercel: Same-application rewrites"
[7]: https://vercel.com/docs/project-configuration/vercel-json#routes "Vercel: Ordered route configuration"

## Verification status (29 November 2026)

The TypeScript check, all 91 active tests, the standard production build, and the Vercel production build pass; six gated live-provider tests remain skipped. The crawler harness passes all 20 checks on both the standard production server and the locally assembled Vercel function. The local Vercel output contains the HTML template only as a server-function input, with no `index.html` in the public static directory. A browser hydration smoke test retained the SSR catalog, page title, canonical URL, and indexable robots metadata. The preview database used during those checks contains illustrative starter models; they are intentionally noindexed and excluded from merchant offers and the sitemap.

The final outage regressions verify strict catalog reads, the sitemap's temporary HTTP 503 response, and fallback metadata. Internal fallback pages retain noindex, while public product fallback pages do not tell Google to deindex a real product during a temporary outage.

These checks do not prove a GitHub push or a fresh Vercel production deployment. Search Console setup and domain verification also require the owner's Google account and DNS access.
