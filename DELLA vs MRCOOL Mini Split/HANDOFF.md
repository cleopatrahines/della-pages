# HANDOFF.md — DELLA vs MRCOOL Mini Split (V6 Editorial Polish & Bug-Fix Release)

**Date:** 2026-12-18 · Verified editorial refactor ready for Shopify/PageFly embed and GitHub Pages preview.

## Final Deliverables
- **Landing Page HTML:** [della-vs-mrcool-mini-split.html](della-vs-mrcool-mini-split.html) (single-system scoped CSS, Shopify/PageFly `DM:START`–`DM:END` embed ready)
- **Automated QA Script & Report:** [qa-browser.cjs](qa-browser.cjs) · [qa-report.json](qa-report.json)
- **Rendered Visual Previews:** [1440.png](preview/1440.png) · [1280.png](preview/1280.png) · [390.png](preview/390.png) · [360.png](preview/360.png) · [hero-closeup.png](preview/hero-closeup.png) · [compare-closeup.png](preview/compare-closeup.png) · [install-cost-closeup.png](preview/install-cost-closeup.png) · [install-pro-closeup.png](preview/install-pro-closeup.png) · [details-closeup.png](preview/details-closeup.png) · [products-grid-closeup.png](preview/products-grid-closeup.png) · [cta-closeup.png](preview/cta-closeup.png) · [mobile-compare-closeup.png](preview/mobile-compare-closeup.png) · [mobile-cards-closeup.png](preview/mobile-cards-closeup.png)

## Key V6 Structural, Editorial & Bug-Fix Improvements
1. **Consolidated Comparison Architecture (9 → 7 Clean Sections):** Merged the repetitive 4-tab `Where They Actually Differ` card dashboard and `Side-by-Side Specs` into one scannable 3-tab hub (`#compare`: `12K Single-Zone (115V)`, `Cold Climate (−22°F)`, `Multi-Zone`) with neutral body rows, a concise bottom-line summary, and automatic cost-tier sync into `#install-cost`.
2. **Transparent Installation Cost Table + Dynamic Companion Panel (`#install-cost`):** Replaced SaaS-style outcome cards with a two-brand cost & requirement breakdown showing matched reference kit prices (`$1,004.96` vs. `$1,811.77` on 12K 115V 25 ft; `$1,249.96` vs. `$2,532.00` on 12K −22°F, checked Dec 18, 2026), explicit `$100` rental vs. `$300` refundable deposit (`$400` checkout), and removed the `[data-live-handle]` overwrite that previously replaced `$100` with `$400`. Switching to **Hire an HVAC Pro** now hides the DIY Rental Kit card and swaps in a **Hiring an HVAC Installer?** quote checklist card (`assets/stage-sunroom.webp`).
3. **Editorial Details Section (`#details`):** Replaced the second accordion with three alternating photo-and-copy editorial rows covering the 12 ft line-set coiling trade-off (citing MRCOOL support doc `35457222770196`), MRCOOL’s three series (`DIY 5th Gen` vs. `Easy Pro` vs. `Advantage`), and vacuum decay checks + warranty fine print. Zero repeated images across the entire page.
4. **1-to-1 Quick Matcher + Repaired Product Explorer (`#systems`):** Added a 3-row 1-to-1 MRCOOL-to-DELLA match table directly above the locked `Whole House` 9-card explorer. Removed fake static `"In stock"` labels (stock populates only via live Shopify API on `dellahome.com`), aligned `Cold Climate (−13°F / −22°F)` labeling and Serena/Motto mild-winter (`5°F`) positioning, and fixed Multi-Zone Final CTA deduplication (`#final-secondary` switches to `Shop Single-Zone Systems`).
5. **De-Slopped Copy, Accessibility & Restrained Styling:** Removed `Edge / Counter / Outcome` badges, AI clichés (`Actually`, `Debate Most`, `Instead of...`), duplicate Final CTA trust row, and developer notes. Tightened H2 scale (`30–40px`), radii (`6/10/14px`), and WCAG contrast (`#565e7a` muted ink, `>=12.5px` labels); shortened all 6 FAQs to 1–2 crisp sentences synced verbatim with `FAQPage` JSON-LD; simplified all `alt` text to functional descriptions.

## Bespoke Imagery Created for This Page (Zero Cross-Page Reuse, Zero In-Page Duplication)
All 7 architectural scenes were generated specifically for this page using the official DELLA hardware references in `Mini Split for Mobile Home/assets/brand-references/` and encoded as WebP at quality 92 without upscaling (each used at most once in the DOM):
- `assets/hero-desktop.webp` (`2011×782`, `290.3 KiB`) — Soft coastal morning living room with DELLA white indoor unit
- `assets/hero-mobile.webp` (`1254×1254`, `368.8 KiB`) — Mobile alternate living-room crop (`<picture>` source `<=640px`)
- `assets/stage-lineset.webp` (`1499×1049`, `488.8 KiB`) — Rain-fresh courtyard with four-rib DELLA condenser & straight vertical line-set cover (`#details` row 1)
- `assets/stage-sunroom.webp` (`1499×1049`, `251.5 KiB`) — Skylit studio interior with wall-mounted DELLA indoor unit (`#install-cost` Pro Installer companion card)
- `assets/stage-winter.webp` (`1499×1049`, `415.3 KiB`) — Winter exterior with elevated four-rib DELLA condenser above snow (`#details` row 2)
- `assets/stage-bedroom.webp` (`1499×1049`, `351.7 KiB`) — Late-afternoon minimalist bedroom with DELLA CloudAir indoor unit (`#details` row 3)
- `assets/cta-closing.webp` (`1672×941`, `226.9 KiB`) — Blue-hour dining-living space with DELLA indoor unit (`.cta` Final CTA)
- Plus 6 clean dual-brand spec-table cutouts (`cmp-*.webp`), 9 verified DELLA SKU packshots, `rental-tools.webp`, and 5 local `.woff2` font files (28 total active files in `assets/`).

## Verified QA Summary (`2026-12-18`)
| Check | Result |
|---|---|
| Responsive Horizontal Overflow (`1440 / 1280 / 1024 / 768 / 390 / 360px`) | **Pass** — `scrollWidth === innerWidth` across all 6 widths (`0px` overflow) |
| Console & Runtime JS Errors | **Pass** — `0` console errors, `0` page errors |
| Visual Assets | **Pass** — `22 / 22` `<img>` elements decoded (`broken: []`), `duplicateSrcs: []`, zero cross-page photo reuse |
| External Link Hygiene | **Pass** — `38 / 38` external links carry `target="_blank" rel="noopener"` |
| Structured Data (`JSON-LD`) | **Pass** — Valid `WebPage` + `FAQPage` (`6` Q&As matching visible DOM verbatim) |
| V6 Bug-Fix Regressions | **Pass** — Zero fake static stock, Pro mode swaps out Rental Kit for Pro Installer card, Multi-Zone Final CTAs distinct, `#compare` Cold tab auto-syncs `#install-cost`, Rental Kit fee protected from deposit overwrite |
| Deep Links & Filters | **Pass** — `?match=cold&install=pro`, 3-tab Compare switcher, 9-card Explorer sidebar/chips/empty-state reset |
| No-JS Fallback | **Pass** — H1 opacity `1`, all 9 cards & tables readable, `0px` overflow |

## Shopify / PageFly Deployment Checklist
1. Upload the `assets/*.webp` and `assets/*.woff2` files to Shopify Files/CDN and map relative `assets/...` URLs (and `<meta property="og:image">`).
2. Embed the `<!-- DM:START Shopify section -->` to `<!-- DM:END Shopify section -->` block + `<style>` block (excluding outer `<!doctype>`/`<body>`).
3. Verify live `/products/{handle}.js` exact-variant (`data-variant-id` + `data-sku`) price & stock hydration on a `dellahome.com` draft theme preview before publishing.
4. Keep all warranty disclosures verbatim (`100-day registration`, original purchaser/address, labor excluded, Year 2+ part shipping fees apply on both pro and DIY DELLA claims, and continuous MRCOOL Care subscription requirement for MRCOOL lifetime compressor coverage).
