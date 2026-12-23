# Trade Quote Widget — product demo site

Static GitHub Pages site for the Trade Quote Widget: landing page, live demo, and screenshots.

Canonical live URL: https://drrtw2000-coder.github.io/local-trade-quote-preview/

## Files

- `README.md` — this public site guide.
- `index.html` — product landing page with the working widget embedded (fictional demo business), live configurator, canonical/Open Graph/Twitter metadata and one inert `application/ld+json` SoftwareApplication + Offer block.
- `demo/index.html` — full fictional-business demo page.
- `assets/quote.js`, `assets/config.js`, `assets/quote-config.json`, `assets/configurator.js`, `assets/site.css`, `assets/demo.css` — local-only assets; no external requests.
- `screenshots/` — three screenshots of the demo.
- `robots.txt` — allows crawlers and points to the canonical sitemap.
- `sitemap.xml` — lists only the canonical live preview URL.
- `llms.txt` — plain-text summary of price, contents, live configurator, tests, instant Polar File Download delivery, support, refund status and honest limits. No checkout links or private offers.
- `verify.mjs` — offline self-check (`node verify.mjs`): metadata, JSON-LD, configurator markup/assets, files, links and public-safety scans (no local paths, private offers, non-example emails, or invisible characters).
- `.nojekyll` — serve files as-is on GitHub Pages.

Price: $39 USD one-time via live Polar checkout: https://buy.polar.sh/polar_cl_bvDBFItAsoPKsMYykOxscR4GJMS7lFFsCKxIu1TymbK . Delivery is instant after purchase: the 50,623-byte ZIP is a Polar File Download benefit on the order confirmation / customer portal; if anything goes wrong, reply to the Polar receipt or open an issue at https://github.com/drrtw2000-coder/nonpagebench-store/issues with the order ID. Refund policy has not been published yet (owner decision). License: Trade Quote Widget Single-Business Commercial License v1.0, Copyright (c) 2026 drrtw2000-coder.

`index.html` carries the visible $39 checkout link/button, instant-delivery note and a client-side **live configurator** (`assets/configurator.js` + `#configure` section): visitors can change business name + first service base range and re-mount the same `assets/quote.js` in place; JSON config can be copied locally, with no network/cookies/storage. `assets/site.css` adds minimal `.checkout-cta` and configurator styling.

The demo business, prices, phone number and `.example` email are fictional. Estimates are non-binding ranges, not quotes. The widget is not a booking, payment or CRM system and includes no backend. See `index.html` for the full list of limits. The preview page includes 65 offline tests in the product source (the buyer ZIP carries the 30-test suite) and a live client-side configurator.
