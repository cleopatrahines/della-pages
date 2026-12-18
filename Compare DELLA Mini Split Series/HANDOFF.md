# HANDOFF.md — Compare DELLA Mini Split Series (V3 Calm-Mode Breakthrough Build)

- **Project Path:** `C:\Users\18041\Desktop\della-pages\Compare DELLA Mini Split Series`
- **Primary Deliverable:** `compare-della-mini-split-series.html` (standalone Shopify/PageFly-ready custom HTML, zero theme nav/footer)
- **Last Updated:** 2026-12-18
- **Implementation Status:** Complete & Multi-Viewport QA Verified (`k8-qa-report.json` — 100% pass across all 7 viewports; 0 broken images, 0 console/page errors, all 8 bespoke Homary modern-minimalist scenes exported as 4K UHD `3840×2160` high-bitrate WebP, plus always-open 11-row English DELLA Master Series Comparison Chart)
- **Commit / Push Status:** **Approved by owner (2026-12-18)** — scoped V3 publish synced to `cleopatrahines/della-pages` (`master`) with `Compare DELLA Mini Split Series` pinned #1 at the top of `index.html`.
- **Published GitHub Pages URL:** `https://cleopatrahines.github.io/della-pages/Compare%20DELLA%20Mini%20Split%20Series/compare-della-mini-split-series.html` (top entry on `https://cleopatrahines.github.io/della-pages/`).

---

## 1. Current Project Files

| File / Directory | Purpose |
|---|---|
| `compare-della-mini-split-series.html` | Final standalone 6-section V3 HTML with inline scoped CSS (`.dcs-page`), vanilla ES6 interactive state engine, live-computed `+$X` upgrade deltas, live Shopify `/products/{handle}.js` price & stock hydration, ad message-match deep-linking, GA4 `dataLayer` events, and 1:1 `FAQPage` JSON-LD |
| `PRD.md` | V3 Master Strategy (First-principles Calm-Mode Breakthrough: 0-Click 4-Tier Lineup Ladder + 4 Sisters, 3-Tile Hardware Proof Bento w/ honest anti-upsell climate guide, 3-Col Desktop / 2-Col Mobile Comparator, Hardware-Badged Shop Explorer w/ mobile 4-card relief, Asymmetric All-8-Series Lifetime Coverage) |
| `DESIGN.md` | V3 DELLA SYSTEM v2 tokens + Homary modern-minimalist (low-metal) art direction + authentic `brand-references` hardware fidelity specs |
| `PLAN.md` | V3 file map, asset inventory, canonical comparison matrix, and verification plan |
| `sources.md` | Live-verified 2026-12-18 audit of all 8 wall-mounted series collections, official support manuals, 34+ live product endpoints, and discrepancy log (`Vario 12K` live `20 SEER2` vs legacy `23/21 SEER2` URL slug) |
| `qa-browser.cjs` | Automated 7-viewport Playwright (`msedge`) QA harness verifying overflow, fonts, bespoke asset purity, external links, 1:1 FAQ JSON-LD parity, all V3 interactive controls, mobile 4-card expand, deep-links, no-JS fallback, and reduced motion |
| `k1`–`k8-qa-report.json` | Complete audit trail (`k1/k2` V2 baseline; `k3/k4` V3 initial build; `k5/k6` 4K Homary interior photography rebuild; `k7/k8` always-open 11-row English DELLA Series Comparison Chart + tablet/mobile zero-swipe cards) |
| `assets/` | Self-hosted `Spectral` (400/500/700) & `Poppins` (400/600) `.woff2` fonts; **8 freshly generated 4K Homary modern-minimalist architectural scene WebPs** (`quality=94, method=6`, zero reused scenes, zero collages/dollhouses): `v4-hero-desktop-4k.webp` (`3840×2160`), `v4-hero-mobile-4k.webp` (`2304×2120`), `v4-bento-cloudair-bedroom-4k.webp` (`3840×2160`), `v4-bento-open-living-4k.webp` (`3840×2160`), `v4-bento-winter-4k.webp` (`3840×2160`), `v4-bento-multizone-4k.webp` (`3840×2160`), `v4-bento-umbra-4k.webp` (`3840×2160`), `v4-cta-closing-4k.webp` (`3840×2160`); plus 24 normalized official Shopify studio tiles (`assets/products/*.webp`) & transparent comparator cutouts (`assets/compare/*.webp`) |
| `preview/` | Final V3 visual proof: `v3-1440.png`, `v3-1280.png`, `v3-768.png`, `v3-390.png`, `v3-closeup-ladder.png`, `v3-closeup-bento.png`, `v3-closeup-bento-alt.png`, `v3-closeup-compare.png`, `v3-closeup-shop.png`, `v3-closeup-warranty.png` |

---

## 2. V3 Calm-Mode Breakthrough Architecture (6 Core Sections)

- **Strict 8-Series Scope (Owner Screenshot Locked):** `Econo`, `Motto`, `Umbra`, `Vita`, `Vario`, `Serena` *(+ CloudAir)*, `Optima` *(+ CloudAir)*, `Optima Pro` *(+ CloudAir)*. Zero `Ceiling Cassette`, `Concealed Ducted`, or `Floor/Ceiling` units anywhere in links or copy.
- **01. Modern-Minimalist Product-Family Hero + Sticky Sub-Nav:** Warm limewash/oak Homary-style interior featuring authentic matte-white DELLA indoor unit, all-black Umbra unit, and white/blue outdoor condenser, paired with an ad message-match pill (`#ad-match-pill`), primary CTA (`Explore the 4-Tier Lineup`), and trust anchors (`Same Limited Lifetime Parts Coverage*`, `All 8 Wall-Mounted Series`). Clean stacked layout on `<=860px` tablet/mobile.
- **02. 0-Click 4-Tier Lineup Ladder + 4 Specialized Wall-Mounted Sisters:**
  - Instant mental model with **zero clicks**: `Tier 01 Motto` (`$769.96`) → `Tier 02 Vario [Most Popular]` (`+$10 vs Motto`) → `Tier 03 Optima CloudAir [Best Upgrade]` (`+$100 vs Vario`) → `Tier 04 Optima Pro [−22°F Flagship]` (`+$370 vs Optima`). All `+$X` deltas recompute live from Shopify prices.
  - 1-row `4 Specialized Wall-Mounted Series` strip directly below (`Serena CloudAir +$30 vs Motto`, `Umbra All-Black`, `Econo Entry`, `Vita R-32`) + Sizing Calculator strip.
- **03. 3-Tile Asymmetric Hardware Proof Bento (Zero Hidden Tabs):**
  - **Wide Tile 1:** Live `CloudAir™ Micro-Louver` macro close-up ↔ `Standard Open Vane` architectural toggle.
  - **Tile 2:** Cold-climate snowy exterior + 4 clickable US climate region pills (`Warm 5°F+`, `Cool −4°F`, `Cold −13°F`, `Extreme −22°F`) featuring **honest anti-upsell guidance** (explicitly telling CA/FL/TX/AZ shoppers to skip Optima Pro and save money).
  - **Tile 3:** 2-story minimalist Multi-Zone architectural cutaway ↔ `All-Black Umbra` minimalist living room toggle.
- **04. 3-Column Desktop / 2-Column Mobile Upgrade Comparator:**
  - Defaults to `Motto` | `Vario` | `Optima CloudAir` at `12K` on desktop (`>960px`) and collapses strictly to 2 zero-overflow columns (`Motto` vs `Vario`) on tablet/mobile (`<=960px`).
  - Live `+$X Step-Up` verdict bar summarizing exact unlocked hardware + when to skip, 4 popular presets, 4 matched capacity locks (`12K / 18K / Dual 9K+12K / Tri 9K+9K+12K`), `Only show differences` toggle, collapsible Technical Specs & Official Manuals, and an **always-open 11-row English Master Series Comparison Chart** (`#series-matrix`, canonical `Della GEO资料.docx` 6-column table with clickable live collection links, filterable `All Lines (11) / Wall-Mounted (8) / Ceiling & Ducted (3)`, converting cleanly to zero-swipe stacked cards at `<=960px`).
- **05. Hardware-Identity Badged Shop Explorer:**
  - Sticky series sidebar + real-world home constraint chips (`115V Only`, `2–6 Rooms`, `CloudAir Soft Breeze`, `Cold Climate`, `Single-Zone`) + smart zero-state guidance (e.g., `Motto + Multi-Zone` explains Motto is single-zone only).
  - Hardware micro-badges on every `#F5F3ED` studio tile (`CloudAir™`, `−13°F Ultra Heat`, `115V`, `−22°F Hyper Heat`, `All-Black Umbra`), `Compare ↑` jump button on all 17 curated SKUs, and **mobile 4-card collapse** (`Show all 9 matching systems`) eliminating excessive mobile scroll.
- **06. Asymmetric All-8-Series Lifetime Parts Coverage + Split 6-Item FAQ + Minimalist Closing CTA:**
  - Elevates DELLA's biggest trust moat (`Limited Lifetime Parts Coverage* — Pro or Eligible DIY Rental Kit + 100-day registration`) across all 8 series, paired with 3 flush-aligned service cards, exact 1:1 `FAQPage` JSON-LD accordion, and sunlit minimalist closing CTA.

---

## 3. Ad-Ops Deep-Link & Message-Match Rules

Generic organic traffic lands on the neutral URL. Paid campaigns can pass query parameters to activate the hero `#ad-match-pill`, pre-configure Section 04 / Section 03 / Section 05, and update the primary hero CTA:

| Ad Intent | URL Query / Hash | Page Behavior |
|---|---|---|
| `DELLA Vario vs Motto` search ad | `?pair=vario-motto#compare` | Shows `Matched Comparison: Vario vs Motto` pill & preloads `Vario / Motto / Optima` |
| `DELLA Serena vs Optima` search ad | `?pair=serena-optima#compare` | Preloads `Serena / Optima / Optima Pro` in Section 04 |
| `DELLA Optima vs Optima Pro` search ad | `?pair=optima-optima-pro#compare` | Preloads `Optima / Optima Pro / Vario` in Section 04 |
| Cold-climate (`-13°F` / `-22°F`) ad | `?need=cold#upgrades` | Activates `Cold-Climate Series Guide` pill, selects `Extreme −22°F` climate pill, preloads `Vario / Optima / Optima Pro` |
| CloudAir bedroom social ad | `?feature=cloudair#upgrades` | Activates `CloudAir™ Quiet Soft-Airflow Series` pill & preloads `Serena / Optima / Optima Pro` |
| Multi-Zone retargeting ad | `?need=multi&series=vario&zone=multi#shop` | Switches comparator to `2z` Dual-Zone & filters Shop Explorer to Vario Multi-Zone |

---

## 4. QA Verification Summary (`k6-qa-report.json`)

- **Viewports Checked (0px horizontal overflow across all 7):** `1440px`, `1280px`, `1024px`, `768px`, `430px`, `390px`, `360px`.
- **Responsive Architecture Verified:** 3-col comparator active on `1440 / 1280 / 1024px`, strictly 2-col on `768 / 430 / 390 / 360px`; Shop Explorer displays `9` cards on desktop/tablet and `4` cards + expandable button (`→ 9`) on `430 / 390 / 360px`.
- **Fonts Loaded:** `Spectral` on H1/headings/prices; `Poppins` on body/controls/tables.
- **Images & 4K Scene Purity:** `29/29` images loaded (`0` broken); `forbidden_old_assets_found: []`; all 8 bespoke Homary architectural scenes (`v4-*-4k.webp`) verified `3840×2160` (`2304×2120` mobile crop) with zero floating switchers overlapping DELLA units (`v3-closeup-bento.png` + `v3-closeup-bento-alt.png`).
- **External Links & Scope Compliance:** `35/35` external links verified with `target="_blank" rel="noopener"`; zero Cassette/Ducted/Floor-Ceiling links or body text.
- **FAQ JSON-LD Parity:** `6/6` schema items match decoded visible DOM text 1:1.
- **Interactive Controls & Resilience:** Live deltas (`+$10`, `+$100`, `+$370`, `+$30`), CloudAir ↔ Standard toggle, Warm climate honest skip verdict, Multi-Zone ↔ Umbra toggle, `Only show differences` (`7 differences` badge), Tri-Zone 3-series dropdown lock, `115V Only` filter (`6` cards), smart zero-state (`Motto + Multi-Zone`), `Compare specs ↑` jump, valid & invalid URL deep-link fallback, No-JS fallback, `prefers-reduced-motion: reduce` (`0s`), keyboard `Tab` focus.
- **Console / Page Errors:** `0` console errors, `0` page errors.

---

## 5. Known Risks & Shopify Go-Live Notes

1. **Vario 12K SEER2 Merchandising Watch:** `vario-series-12000-btu-seer2-23-mini-split-heat-pump-ac-up-to-550-sq-ft` displays `20 SEER2` on live `dellahome.com` despite its legacy URL slug. If DELLA updates that PDP back to `23 SEER2`, update `CONFIGS['12k'].models.vario` and card #1 in `#shop-grid`.
2. **Live Shopify Hydration:** When embedded on `dellahome.com`, `hydrateShopifyLive()` fetches `/products/{handle}.js` for all SKUs, updating card prices, stock badges, 4-tier ladder `+$X` deltas, and comparator verdict deltas automatically. Verify in a Shopify draft page before publishing live.
3. **Asset Paths for Shopify Deployment:** Upload `assets/*.webp`, `assets/products/*.webp`, `assets/compare/*.webp`, and `assets/*.woff2` to Shopify Files/CDN (or theme assets) and update relative `assets/` URLs in `compare-della-mini-split-series.html` before pasting into PageFly / a Shopify page template.
