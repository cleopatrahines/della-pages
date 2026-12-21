# HANDOFF: Compare DELLA Mini Split Series

- **File:** `compare-della-mini-split-series.html` (standalone, Shopify/PageFly-ready, no theme header or footer)
- **Preview:** https://cleopatrahines.github.io/della-pages/Compare%20DELLA%20Mini%20Split%20Series/compare-della-mini-split-series.html
- **Updated:** 2026-12-21

## Task card

- **Task:** pick the one DELLA wall-mounted listing that fits my space, my winters and my circuit, and know what spending less or more would change.
- **Input:** space (1 room up to 550 sq ft, 1 room up to 1,000 sq ft, 2 rooms, 3 rooms), coldest nights (above 5°F, down to −4°F, down to −13°F, below −13°F), circuit (115V or 208-230V, 12K only), extra want (CloudAir or black unit).
- **Output:** one listing with its price including a 16 ft line set and a product link that preselects the right variant, plus the nearest cheaper option (what you give up) and the next option up (what it adds).
- **Done:** click through to the product page (`series_pdp_click`, source `match` / `less` / `more` / `ladder`).
- **Next:** line set length, installer or DIY rental kit, warranty registration.
- **Not this task:** ducted, ceiling cassette and floor/ceiling buyers: covered by the reference chart rows and their collection links.

## Page order

1. Hero: H1 and one sentence, no buttons, open-living photo (v4-bento-open-living-4k) with the Senville cream fade. On phones the hero photo is skipped so the finder sits in the first screen.
2. `#match` Find Your Series: form on the left, result on the right (stacked under 1024px). Phones get a bottom bar with the current match while the answers are on screen.
3. `#ladder` Every DELLA Series at the Same Size: one table, four size tabs synced with the finder, rows sorted by price with a 16 ft line set included, including indoor Quiet Mode (dBA) verified from DELLA infographics, manuals, and PDPs, with the match row marked. Cards on screens under 960px.
4. `#differences` What Changes Between Series: CloudAir (+ Serena 22-23 dBA indoor quiet comparison), heating limit, multi-zone, Umbra. Each band has one button that sets the finder.
5. `#series-matrix` series-level reference chart (ranges including Quiet Mode indoor low-fan dBA, plus ceiling cassette, ducted, floor/ceiling).
6. Trust bar copied from DELLA vs Senville (shipping, 30-day returns, 24/7 support, lifetime coverage), 9 FAQs in the Senville FAQ layout (synced 1:1 with FAQPage JSON-LD), Senville-style closing CTA.

Sizes, tokens and section spacing match the DELLA vs Senville page (container 1240, H2 34-50px, section gap 112px) since 2026-12-19 v2. Copy rule: short, no defensive caveats; the tool and tables carry the detail.

## Data rules

- The ladder table rows are the only data source. Each `<tr>` carries `data-v115` / `data-v230` as `handle|variantId|price|seer2`, plus `data-minf`, `data-db` (and optional `data-db115` / `data-dblabel`), `data-hspf`, `data-cloud`, `data-black`, `data-opt`. The finder reads these rows. To change a product, edit its row.
- Prices include a 16 ft line set: in the box on single-zone units except Optima CloudAir, whose row uses the 16FT variant (+$70 at 12K, +$75 at 18K); multi-zone kits add $70 per indoor unit (16 ft option in the product page builder).
- On `dellahome.com` and `*.myshopify.com` previews, the script reads `/products/{handle}.js` and updates prices by variant id (including dual-voltage sub-prices, Optima single-zone 16 ft line-set delta, multi-zone 16 ft line-set add-on price, View links, and lowest-price row order). Static date disclaimers ("Prices as of Dec 19, 2026.") have been removed.
- HSPF2 is the Region IV value in each product page's own "Which series is right for me?" table.
- Events go through `gtag('event', …, {send_to: 'G-YZXTKTMN5V'})` (dellahome has no GTM): `series_finder_change` (start), `series_pdp_click` (done), `series_collection_click`.
- Deep links: `?size=12k|18k|2z|3z&winter=5|-4|-13|-22&volt=115|230&want=none|cloud|black`; older `?config=`, `?need=cold|airflow|multi` and `?pair=vario-optima` (marks both rows) still work.
- No em or en dashes in copy; ranges use a hyphen.

## Open

- Confirm the Shopify page handle before adding a canonical tag.
- Econo HSPF2: its own product page shows 9.5, while the comparison table on the Vario product page shows 8.5 for the same title. The page uses 9.5; ask the product team which is right.
