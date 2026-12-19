# HANDOFF: DELLA vs MRCOOL Mini Split (V7, task-first rebuild)

**Date:** 2026-12-19. Replaces V6 (2026-12-18). Single file, Shopify/PageFly embed between `<!-- DM:START Shopify section -->` and `<!-- DM:END Shopify section -->`.

## What the page does now
The buyer's task: "I'm looking at a MRCOOL DIY system. Is the matching DELLA system worth the vacuum step, and which exact variant do I order?"

| Section | Purpose |
|---|---|
| Hero | H1 plus one sentence on the real difference (pre-charged line vs one vacuum step and a line length that fits). No price, no buttons. |
| `#match` Find Your DELLA Match | Decision tool. Inputs: MRCOOL model (select), line run 5 to 60 ft (range), who installs (radio). Output: the DELLA system and exact kit variant, cost table, difference, verdict and a PDP link with `?variant=`. "Another MRCOOL model" shows a contact block. |
| `#specs` Side-by-Side Specs | One table that follows the select (all 3 tables visible without JS). Includes the rows where MRCOOL wins (SEER2, 18 dBA, 5/7-year coverage out of the box). |
| `#install` What Changes When You Install DELLA | 4 rows that differ (line length, connect, vacuum, register), plus the rental kit card. |
| `#warranty` Warranty, Year by Year | The only place warranty is explained in full. Other places link here. |
| `#systems` Find a Comparable DELLA System | Locked Whole House explorer, 9 SKUs. Cards restyled to the Senville card design. New cut-out product photos with no background (`assets/product-*.webp`). The matched card gets a navy outline. The filter follows the match once the shopper uses the tool, until they touch a filter. |
| Trust bar, FAQ (7), Final CTA | Locked layouts. FAQ text matches the FAQPage JSON-LD word for word. Final CTA and the mobile buy bar link to the matched variant. |

## Copy rule (user 2026-12-19)
Keep copy short and not defensive. The tool does the job; text only says what differs. Caveats go into the table cell they belong to, not into extra paragraphs. No price in the hero.

## Matching rules (all in the `DATA` object in the script)
- 12K 115V: Optima CloudAir 12K. The kit is the shortest of 10/16/25/33/50 ft that is at least the run. Above 50 ft, the tool points to a specialist.
- Cold climate: Optima Pro 12K, fixed 16.4 ft kit. A longer run says to add a DELLA line set (sold separately, not in the total, confirm the size with support). The pipe size for this model is unverified, so the page doesn't name one.
- Multi-zone: Optima Dual 18K vs DIYM218HP0909. Neither bundle includes line sets.
- MRCOOL lines are 25 ft. Spare length is coiled horizontally near the condenser. Shortening takes a licensed technician (MRCOOL support article 35457222770196). V6 said MRCOOL lines "cannot be shortened". That was wrong and is now fixed.
- "Hiring an installer" drops the $100 rental and suggests the no-line-set CloudAir ($899.96) for 12K.

## Prices and facts checked 2026-12-19
- DELLA (products.js): CloudAir 12K: none $899.96, 10 ft $934.96, 16 ft $969.96, 25 ft $1,004.96, 33 ft $1,059.96, 50 ft $1,169.96. Optima Pro 12K $1,249.96. Serena $799.96. Motto $769.96. Vario 18K $1,049.96. Vario 24K $1,499.96. Optima Dual 18K $1,959.96. Vario Dual 20K $1,909.96. Optima Tri 27K $2,689.96. Rental: $100 for 7 days or $150 for 15 days, plus a $300 deposit, $10 a day late.
- MRCOOL Direct: DIY 12K 115V $1,811.77. Hyper Heat 12K $2,532. Dual 18K $2,619 (no line sets). These are the lowest prices found that day (Home Depot $2,193.87 for the 12K). **They are hard-coded. Recheck them before every republish and update the date in `#fit-note`.**
- Removed from V6 because they can't be verified: the ~$126.56/yr MRCOOL Care fee (only from a reseller blog; MRCOOL doesn't publish it), the Easy Pro / Advantage warranty terms (sources conflict), and the Hyper Heat indoor dBA.
- DELLA warranty, confirmed by the user 2026-12-19: lifetime parts coverage applies only when the unit is registered within 100 days. Without registration, only the 1-year limited warranty applies. The summary at the top of dellahome.com/pages/warranty-policy just says "lifetime parts coverage"; the page follows the body text.

## Tracking (GA4 G-YZXTKTMN5V via `window.dellaTrack`, `send_to` included)
`dvm_tool_start` (first use of the tool), `dvm_match`, `dvm_run`, `dvm_install`, `dvm_pdp_click` {place: match / card / cta / buybar / match-bare, sku, mrcool, run, install} (this is task done), `dvm_rental_click`, `dvm_contact_click`, `dvm_filter_group`, `dvm_filter_cap`, `dvm_faq_open`, `dvm_jump`.

## Deep links
`?model=diy12|cold|multi&run=20&install=pro`. V6's `?match=everyday|cold|multi` still works.

## Before publishing on Shopify
1. Confirm the page handle. The canonical and JSON-LD use `https://dellahome.com/pages/della-vs-mrcool-mini-split`.
2. Upload `assets/*` to Shopify Files and rewrite the `assets/...` URLs (including og:image).
3. On a draft preview on dellahome.com, check that live prices load (the script only fetches `/products/{handle}.js` on dellahome.com) and that the hero figure, tool totals and cards update.
4. The Google Fonts link in the head is for the GitHub Pages preview only. The dellahome theme already loads Inter Tight and Spectral.
5. Links to dellahome open in the same tab. External sources open in a new tab.

## QA (2026-12-19, headless Chrome)
- Widths 1440 / 768 / 390 / 360: no horizontal overflow, no console errors, no broken images.
- Tool states checked: runs of 15, 25, 30 and 55 ft; cold at 12 and 25 ft; pro; multi DIY and pro; other. The specs panel, explorer, final CTA and buy bar all follow the match.
- No JS: all 3 spec tables and all 9 cards are visible.
- No em or en dashes, no `ch` widths, no `text-wrap`.
- Previews: `preview/1440.png`, `preview/390.png`, `preview/360.png`.
- `qa-browser.cjs` is the V6 script. It tests removed sections and uses a Playwright path on another machine. Don't rely on it for V7.

## Removed assets
V6 card photos (gray or sand backgrounds, a broken Motto cutout) and the 4 `stage-*.webp` editorial images (the `#details` section is gone). They can be restored from git history if needed.
