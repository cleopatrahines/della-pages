# HANDOFF.md — Compare DELLA Mini Split Series (V2 Master Build)

- **Project Path:** `C:\Users\18041\Desktop\della-pages\Compare DELLA Mini Split Series`
- **Primary Deliverable:** `compare-della-mini-split-series.html` (standalone Shopify/PageFly-ready custom HTML, no theme nav/footer)
- **Last Updated:** 2026-12-18
- **Implementation Status:** Complete & Multi-Viewport QA Verified (`k2-qa-report.json` — 100% pass across all 7 viewports)
- **Commit / Push Status:** **Approved by owner (2026-12-18)** — scoped commit (`Compare DELLA Mini Split Series/` + top entry in `index.html`) pushed to `cleopatrahines/della-pages` (`master`).
- **Published GitHub Pages URL:** `https://cleopatrahines.github.io/della-pages/Compare%20DELLA%20Mini%20Split%20Series/compare-della-mini-split-series.html` (also listed first at `https://cleopatrahines.github.io/della-pages/`).

---

## 1. Current Project Files

| File / Directory | Purpose |
|---|---|
| `compare-della-mini-split-series.html` | Final standalone 7-section HTML with inline scoped CSS (`.dcs-page`), vanilla ES6 interactive state engine, live Shopify `/products/{handle}.js` price/stock hydration, URL deep-linking, GA4 `dataLayer` events, and 1:1 `FAQPage` JSON-LD |
| `PRD.md` | Locked v1 Master Strategy (7-section Buying & Comparison Hub, strictly 8 wall-mounted DELLA series, GEO commercial priority, Route B owner delegation recorded) |
| `sources.md` | Live-verified 2026-12-18 audit of all 8 series collections, official support manuals, 24+ HTTP 200 representative SKU handles, and discrepancy log (`Vario 12K` live `20 SEER2` vs legacy `23/21 SEER2` URL slug) |
| `GEMINI_DESIGN_PROMPT.md` | Full-page visual prompt preserved for record |
| `DESIGN.md` | DELLA SYSTEM v2 visual tokens, section specs, asset normalization standards, and visual QA criteria |
| `PLAN.md` | File map, canonical comparison data map, staged build steps, and stop conditions |
| `qa-browser.cjs` | Automated 7-viewport Playwright (`msedge`) QA & screenshot harness |
| `k1-qa-report.json` / `k2-qa-report.json` | Versioned QA reports (`k1` caught 768/430/390/360px sidebar grid overflow; `k2` verified 100% clean pass) |
| `assets/` | Self-hosted `Spectral` (400/500/700) & `Poppins` (400/600) `.woff2` fonts; 5 bespoke 4K architectural WebP scenes (`hero-family-desktop.webp`, `hero-family-mobile.webp`, `diff-cloudair.webp`, `diff-cold-winter.webp`, `diff-multi-zone.webp`, `scene-umbra-black.webp`) + `room.webp` + `cta-closing.webp`; 24 normalized official Shopify studio tiles (`assets/products/*.webp`) & transparent comparator cutouts (`assets/compare/*.webp`) |
| `preview/` | Visual QA proof: `v2-stage1-1440.png`, `v2-stage1-390.png`, `v2-1440.png`, `v2-1280.png`, `v2-768.png`, `v2-390.png`, `v2-closeup-all8.png`, `v2-closeup-diff-winter.png`, `v2-closeup-compare.png`, `v2-closeup-shop.png` |

---

## 2. Approved Strategy & Visual Direction Summary

- **Strict 8-Series Scope (Owner Screenshot Locked):** `Econo`, `Motto`, `Umbra`, `Vita`, `Vario`, `Serena` *(+ CloudAir)*, `Optima` *(+ CloudAir)*, `Optima Pro` *(+ CloudAir)*. Zero `Ceiling Cassette`, `Concealed Ducted`, or `Floor/Ceiling` units.
- **7-Section Buying & Comparison Hub Flow:**
  1. **Product-Family Hero + Sticky Sub-Nav** (`Find My Series` / `Compare Models`)
  2. **`Which DELLA Series Is Right for You?`** (6 1-click Need Tabs including `View All 8 Series` 4×2 map; instant Best Match + Worth Stepping Up recommendation; Sizing Calculator strip)
  3. **`What Makes Each Series Different?`** (3-tab visual upsell showcase: `Gentle Airflow CloudAir`, `Cold-Climate Heating` w/ aligned 4-step operating ladder, `Multi-Room Comfort`)
  4. **`Compare Series Side by Side`** (4 popular quick-compare presets + apples-to-apples configuration lock `12K / 18K / Dual 9K+12K / Tri 9K+9K+12K` + 2-column transparent cutout swapper + `Only show differences` toggle + collapsible Technical Specs & Official Manuals + dynamic pair-aware buying takeaway + collapsed semantic 8-Series overview table)
  5. **`Shop Your Series`** (Left sticky series sidebar + top feature chips + 17 live-verified curated SKUs, 9 shown by default, cross-section state sync, live Shopify `/products/{handle}.js` price/stock hydration, dynamic real collection handle links)
  6. **`Backed Across Every Series`** (4-card trust bar leading with 100-day registered Limited Lifetime Parts Coverage + 3 utility cards: Sizing Calculator, Partner Installer, User Manuals & Warranty Registration)
  7. **Compact 6-Item Split FAQ + Architectural Closing CTA** (`Shop Single-Zone` / `Shop Multi-Zone`)
- **Visual System (Route B):** Benchmark-locked to owner's completed Della pages (`DELLA vs Senville Mini Split`, `Mini Split for Whole House`, `Mini Split for Bedroom`, `della-memorial-day-design-system.md`).

---

## 3. Ad-Ops Deep-Link Rules (Message Match)

Generic organic & broad brand comparison ads should land on the neutral URL (no query params). Only path-explicit ads should use preselection parameters:

| Ad Intent | Recommended URL Query / Hash | Effect on Page |
|---|---|---|
| `DELLA Vario vs Motto` search ad | `?pair=vario-motto#compare` | Preloads Vario vs Motto (12K) in Section 04 |
| `DELLA Vario vs Optima` search ad | `?pair=vario-optima#compare` | Preloads Vario vs Optima CloudAir in Section 04 |
| `DELLA Serena vs Optima` search ad | `?pair=serena-optima#compare` | Preloads Serena CloudAir vs Optima CloudAir in Section 04 |
| `DELLA Optima vs Optima Pro` search ad | `?pair=optima-optima-pro#compare` | Preloads Optima vs Optima Pro (−22°F) in Section 04 |
| Bedroom / Quiet / CloudAir social ad | `?need=airflow&feature=cloudair#differences` | Highlights Gentle Airflow & CloudAir visual stage |
| Cold-climate (`-13°F` / `-22°F`) ad | `?need=cold&feature=winter#differences` | Highlights Cold Winters & 4-step operating ladder |
| Multi-Zone retargeting ad | `?need=multi&series=vario&zone=multi#shop` | Syncs Section 02 & filters Section 05 to Vario Multi-Zone |

---

## 4. QA Verification Summary (`k2-qa-report.json`)

- **Viewports Checked (0px horizontal overflow on all 7):** `1440px`, `1280px`, `1024px`, `768px`, `430px`, `390px`, `360px`.
- **Fonts Loaded:** `Spectral` on H1/headings/prices; `Poppins` on body/tabs/buttons/tables.
- **Images:** `31/31` images loaded (`0` broken). Visual inspection confirmed seamless `#F5F3ED` normalized studio tiles, transparent comparator cutouts, and crisp 4K scenes on desktop (`1440px`), tablet (`768px`), and mobile (`390px`).
- **External Links:** `31/31` external links verified with `target="_blank" rel="noopener"`; zero Cassette/Ducted URL leaks.
- **Interactions Verified:** All 6 Need Tabs (`View All 8 Series` 8 cards), all 3 Visual Difference tabs, `Only show differences` toggle (cleanly filters Vario vs Motto down to 5 differing rows), Popular Presets, 4 Configuration Locks (`Tri-Zone` restricts dropdown to 3 valid multi-zone series), cross-section `Need → Shop` sync banner, Specialty series filter (`Umbra / Econo / Vita`), valid + invalid URL deep-link resilience.
- **Accessibility & Fallback:** No-JS fallback renders H1, 7 comparator rows, 9 default shop cards, and 6 native `<details>` FAQs with `0` overflow; `prefers-reduced-motion: reduce` disables transitions (`0s`); keyboard `Tab` & `ArrowLeft/Right` on tabs verified.
- **FAQ Schema:** `6/6` `FAQPage` JSON-LD entries match decoded visible DOM text 1:1.
- **Console / Page Errors:** `0` console errors, `0` page errors.

---

## 5. Known Risks, Longevity Notes & Next Action

1. **Vario 12K SEER2 Merchandising Watch:** `vario-series-12000-btu-seer2-23-mini-split-heat-pump-ac-up-to-550-sq-ft` currently shows `20 SEER2` on live `dellahome.com`. If DELLA updates that PDP back to `23 SEER2`, update the single string in `CONFIGS['12k'].models.vario` and card #1 in `#shop-grid`.
2. **Serena Multi-Zone PDP Handles:** Legacy `della-serena-series-18000-btu-dual-zone-*` handles returned 404 during audit, so Serena multi-zone routes cleanly via its live collection `/collections/serena-series-multi-zone`.
3. **Live Shopify Hydration Check After Paste:** Prices hydrate automatically via `/products/{handle}.js` when hosted on `dellahome.com` (offline/GitHub Pages preview displays verified `2026-12-18` snapshots). Spot-check hydration in a Shopify draft page before publishing live.
4. **Legacy v1 Cleanup:** Unused v1 prototype assets and legacy `qa.cjs` / `preview/page-*.png` were cleaned out prior to commit.
5. **Next Action:** Paste `compare-della-mini-split-series.html` (with CDN or uploaded asset URLs) into a Shopify draft page on `dellahome.com` to verify live `/products/{handle}.js` price hydration before publishing live.
