# PLAN.md — Compare DELLA Mini Split Series Implementation & Verification Plan

- **Project Folder:** `C:\Users\18041\Desktop\della-pages\Compare DELLA Mini Split Series`
- **Primary Deliverable:** `compare-della-mini-split-series.html` (standalone Shopify-ready HTML with inline scoped CSS & vanilla ES6 JS; no theme nav/footer)
- **Supporting Deliverables:** `sources.md`, `PRD.md`, `GEMINI_DESIGN_PROMPT.md`, `DESIGN.md`, `PLAN.md`, `HANDOFF.md`, `qa-browser.cjs`, `k1-qa-report.json`, `assets/`, `preview/`
- **Execution Route:** Route B (Benchmark-locked to completed Della pages; bespoke 4K scenes + normalized official Shopify product assets + staged visual verification + 7-viewport Playwright QA)

---

## 1. File & Asset Architecture

```text
Compare DELLA Mini Split Series/
├── compare-della-mini-split-series.html   # Final standalone Shopify-ready landing page
├── sources.md                             # Live verified SKU/collection/manual audit
├── PRD.md                                 # Locked 7-section buying & comparison strategy
├── GEMINI_DESIGN_PROMPT.md                # Full-page visual prompt (preserved for record)
├── DESIGN.md                              # Visual tokens, component specs & asset rules
├── PLAN.md                                # This build & QA execution plan
├── HANDOFF.md                             # Final status, risks, ad-ops deep links & QA proof
├── qa-browser.cjs                         # Automated 7-viewport Playwright QA suite
├── k1-qa-report.json                      # Machine-verified QA output (versioned per round)
├── assets/
│   ├── Spectral-Regular.woff2
│   ├── Spectral-PageFly-Medium.woff2
│   ├── Spectral-Bold.woff2
│   ├── Poppins-400.woff2
│   ├── Poppins-600.woff2
│   ├── hero-family-desktop.webp           # Bespoke 4K Della family hero
│   ├── diff-cloudair.webp                 # Bespoke 4K CloudAir bedroom scene
│   ├── diff-cold-winter.webp              # Bespoke 4K snowy winter exterior scene
│   ├── diff-multi-zone.webp               # Bespoke 4K architectural multi-room cutaway
│   ├── scene-umbra-black.webp             # Bespoke 4K matte-black Umbra living room
│   ├── room.webp                          # Everyday residential living room
│   ├── cta-closing.webp                   # Architectural closing banner scene
│   ├── products/*.webp                    # 17 official SKUs normalized on #F5F3ED (800×800)
│   └── compare/*.webp                     # Transparent studio cutouts for comparator
└── preview/
    ├── v2-1440.png                        # Full-page desktop screenshot
    ├── v2-1280.png                        # Laptop screenshot
    ├── v2-768.png                         # Tablet screenshot
    ├── v2-390.png                         # Mobile screenshot
    └── v2-above-fold-stage1.png           # Staged first-viewport + core section check
```

---

## 2. Canonical Product & Series Data Mapping (All 8 Wall-Mounted Series)

### 2.1 Comparator Configurations (Same-Config Apples-to-Apples)
1. **`12k` (Single-Zone 12K — Default, all 8 series available):**
   - `econo` (`econo-series-11500-btu-seer2-17-mini-split-heat-pump-ac-up-to-400-sq-ft`, 17 SEER2, 115V, 5°F)
   - `motto` (`della-motto-series-12000-btu-20-seer2-mini-split-heat-pump-ac-115v-up-to-550-sq-ft`, 20 SEER2, 115V, 5°F, 27 dB)
   - `umbra` (`della-umbra-series-12000-btu-20-seer2-mini-split-heat-pump-ac-115v-up-to-550-sq-ft`, 20 SEER2, 115V, 5°F, All-Black)
   - `vita` (`della-vita-series-12000-btu-20-seer2-mini-split-heat-pump-ac-up-to-550-sq-ft`, 20 SEER2, 115V/230V, -4°F, 28 dB)
   - `vario` (`vario-series-12000-btu-seer2-23-mini-split-heat-pump-ac-up-to-550-sq-ft`, **20 SEER2 live**, 208–230V, -4°F, 28 dB; note 115V variant exists)
   - `serena` (`della-serena-cloud-air-series-12000-btu-22-seer2-mini-split-heat-pump-ac-up-to-550-sq-ft`, 22 SEER2, 115V/230V, 5°F, CloudAir)
   - `optima` (`della-optima-cloudair-series-12000-btu-24-seer2-ultra-heat-mini-split-ac-up-to-550-sq-ft`, 24 SEER2, 208–230V, -13°F, 30 dB, CloudAir; 115V 23 SEER2 option noted)
   - `optima-pro` (`della-optima-pro-cloudair-series-12000-btu-25-seer2-ultra-hyper-heat-mini-split-ac-up-to-550-sq-ft`, 25 SEER2, 208–230V, -22°F, 30 dB, CloudAir)
2. **`18k` (Single-Zone 18K — 6 series available):** `motto`, `umbra`, `vario`, `serena`, `optima`, `optima-pro` (all verified 208–230V handles from `sources.md`).
3. **`2z` (Dual-Zone 9K+12K — 3 primary multi-zone series):** `vario` (20K), `optima` (18K CloudAir), `optima-pro` (20K CloudAir).
4. **`3z` (Tri-Zone 9K+9K+12K — 3 primary multi-zone series):** `vario` (28K), `optima` (27K CloudAir), `optima-pro` (27K CloudAir).

### 2.2 Curated Product Explorer Pool (Section 05 — 17 Verified SKUs)
- **Default `All Top Picks` (9 visible cards, GEO priority order):** Vario 12K (230V), Optima Pro CloudAir 12K (-22°F), Motto 12K (115V), Serena CloudAir 12K, Optima CloudAir 12K (-13°F), Vario 18K, Vario 20K Dual-Zone (9K+12K), Optima CloudAir 18K Dual-Zone (9K+12K), Vario 28K Tri-Zone (9K+9K+12K).
- **Extended Series Pool (visible when filtering by series/chips — 8 more verified SKUs):** Motto 9.1K (115V), Vario 24K, Vario 36K, Vario 35K Quad-Zone (9K+9K+9K+12K), Optima Pro CloudAir 20K Dual-Zone, Umbra 12K (115V All-Black), Econo 11.5K (115V), Vita 12K.
- **Collection Destination Map:** Every series sidebar option dynamically updates the bottom collection button to the verified real handle in `sources.md`.

---

## 3. Step-by-Step Build Execution

1. **Asset Preparation:**
   - Generate 5 bespoke 4K editorial images via `image-generator` and convert to optimized WebP under `assets/`.
   - Copy `Spectral-PageFly-Medium.woff2` and `cta-closing.webp` from `DELLA vs Senville/assets/` into `assets/`.
   - Run Python asset normalizer to download live `cdn.shopify.com` images for all 17 SKUs, produce uniform `800×800` `#F5F3ED` studio tiles (`assets/products/`) and true-transparent cutouts (`assets/compare/`).
2. **Staged Visual Validation (Stage 1):**
   - Implement clean HTML/CSS/JS shell with Section 01 (Hero + Sub-Nav) and Section 02 (`Find Your Series` 6-tab interactive stage) using real content & final assets.
   - Render via local HTTP server + Playwright Chrome (`1440px` & `390px`), inspect `preview/v2-above-fold-stage1.png`, confirm typography, hero balance, contrast, and spacing before expanding to Sections 03–07.
3. **Full 7-Section Implementation (Stage 2):**
   - Complete Section 03 (`What Makes Each Series Different?` 3-tab showcase + thermal ladder), Section 04 (Side-by-Side 2-column Comparator + Popular Presets + Config Lock + `Only show differences` + Dynamic Verdict + Technical Specs Drawer + 8-Series Semantic Overview Table), Section 05 (State-Synced Product Explorer + Shopify `/products/{handle}.js` Live Hydration), Section 06 (Premium Services + 3 Planning Utility Cards), Section 07 (Split 6-Item FAQ + Architectural Closing CTA).
   - Wire cross-section state sync (`Need Tab → Shop`, `Step-Up Compare → Comparator`, `Difference CTA → Shop`, `Comparator Verdict → Shop`) and URL deep-link handler (`?pair=`, `?need=`, `?feature=`, `?series=`, `?zone=`, `?config=`).
   - Add `window.dataLayer` analytics hooks and `FAQPage` JSON-LD verified 1:1 against visible FAQ text.
4. **Automated & Visual QA (Stage 3):**
   - Run `qa-browser.cjs` across `1440 / 1280 / 1024 / 768 / 430 / 390 / 360px` testing: zero horizontal overflow, zero broken images, zero console errors, all interactive controls, `Only show differences` row filtering, URL deep-link hydration, no-JS fallback readability, keyboard focus states, external `target="_blank" rel="noopener"`, and live FAQ JSON-LD text parity.
   - Visually inspect full-page desktop (`1440px`), tablet (`768px`), and mobile (`390px`) screenshots, fix any visual defects, re-run QA, and write `HANDOFF.md`.

---

## 4. Stop & Release Conditions
- **Stop before git commit/push:** Do NOT run `git commit` or `git push` until owner reviews the QA report & rendered screenshots and explicitly approves committing/pushing.
- **Stop if any live asset/handle fails verification:** Report explicitly in `HANDOFF.md` rather than silently fabricating product data.
