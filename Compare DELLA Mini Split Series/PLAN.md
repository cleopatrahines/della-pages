# PLAN.md — Compare DELLA Mini Split Series (V3 Calm-Mode Breakthrough Build)

- **Project Folder:** `C:\Users\18041\Desktop\della-pages\Compare DELLA Mini Split Series`
- **Deliverable:** `compare-della-mini-split-series.html` (standalone Shopify-ready 6-section hub; zero external JS libraries; live `/products/{handle}.js` price & stock hydration)
- **Visual Assets Policy:** 100% bespoke modern-minimalist 4K scenes freshly generated for this page using `Mini Split for Mobile Home/assets/brand-references/` + official `serena-12k.webp` / `umbra-12k.webp`. Zero scenes reused from other Della pages (`room.webp` and `cta-closing.webp` retired).

---

## 1. V3 Asset Inventory

- **Fresh 4K Bespoke Scenes (`assets/`):**
  - `v3-hero-desktop.webp` & `v3-hero-mobile.webp` (Product-Family Hero: white DELLA indoor + black Umbra indoor + blue-badge DELLA outdoor condenser in modern minimalist gallery)
  - `v3-bento-cloudair-macro.webp` (4K macro close-up of CloudAir micro-perforated louver in sunlit minimalist bedroom)
  - `v3-bento-standard-airflow.webp` (4K matching close-up of standard open-vane DELLA white unit for live toggle comparison)
  - `v3-bento-winter.webp` (Authentic blue-badge DELLA outdoor unit on snow stand beside warm minimalist living room window)
  - `v3-bento-multizone.webp` (Modern minimalist 2-story cutaway: 1 blue-badge DELLA condenser → 3 white DELLA wall units)
  - `v3-bento-umbra.webp` (Modern minimalist quiet-luxury living room featuring authentic all-black DELLA Umbra unit)
  - `v3-cta-closing.webp` (Serene modern minimalist living room with matte-white DELLA unit for closing CTA banner)
- **Normalized Official Shopify Product Assets (`assets/products/*.webp` & `assets/compare/*.webp`):** 24 verified live SKU studio tiles & transparent cutouts covering all 8 wall-mounted series (`Econo`, `Motto`, `Umbra`, `Vita`, `Vario`, `Serena`, `Optima`, `Optima Pro`).
- **Localized Fonts (`assets/`):** `Spectral-Regular.woff2`, `Spectral-PageFly-Medium.woff2`, `Spectral-Bold.woff2`, `Poppins-400.woff2`, `Poppins-600.woff2`.

---

## 2. Six-Section V3 Architecture & Interactive Wiring

1. **Section 01 — Hero + Sticky 5-Link Sub-Nav** (+ dynamic URL Ad Message-Match pill when paid query params arrive).
2. **Section 02 — `The DELLA 4-Tier Lineup Ladder` (`#lineup`):**
   - 4 core progression cards (`Motto` → `Vario` → `Optima CloudAir` → `Optima Pro CloudAir`) with live-computed `+$X` delta pills + concise `"Unlocks:"` bullets + 1-click Shop/Compare actions.
   - 1-row `4 Specialized Wall-Mounted Series` strip (`Serena CloudAir`, `Umbra`, `Econo`, `Vita`) + Sizing Calculator strip.
3. **Section 03 — `See What You Actually Upgrade To` (`#upgrades`):**
   - 3-tile asymmetric Bento: Tile 1 CloudAir Macro ↔ Standard Airflow toggle; Tile 2 Cold-Climate Winter visual + 4 clickable US Climate Region pills w/ honest mild-climate anti-upsell advice; Tile 3 Multi-Zone Cutaway ↔ All-Black Umbra finish swatch toggle.
4. **Section 04 — `Compare Series Side by Side` (`#compare`):**
   - 3-column desktop progression (`Motto` | `Vario` | `Optima CloudAir`) collapsing to 2 columns on `<960px` mobile; 4 presets; 4 same-config locks (`12K`, `18K`, `Dual 9K+12K`, `Tri 9K+9K+12K`); `Only show differences` toggle; collapsible Technical Specs & Official Manuals; live-computed `+$X unlocks...` verdict strip; collapsed semantic 8-Series Reference Table.
5. **Section 05 — `Shop by Series or Home Constraint` (`#shop`):**
   - Left sticky Series Sidebar + 4 Hard-Constraint Chips (`115V Only`, `2–6 Rooms`, `CloudAir`, `Cold Climate`) w/ smart HVAC exclusivity note (`All multi-zone systems require 208–230V`); 17 curated official SKU cards w/ hardware identity micro-badges (`CloudAir`, `−22°F`, `115V`, `All-Black`, `3 Rooms`) + `Compare ↑` quick link + live Shopify `/products/{handle}.js` hydration + mobile 4-card expandable relief (`Show all X matching systems`).
6. **Section 06 — `Same Lifetime Coverage Across All 8 Series` + 6-Item Split FAQ + Closing CTA (`#support` & `#faq`):**
   - Asymmetric "1 Primary Lifetime Warranty + DIY Rental Kit Card + 3 Support/Tool Cards" block, 6-item Split FAQ w/ 1:1 `FAQPage` JSON-LD, and `v3-cta-closing.webp` closing banner.

---

## 3. QA & Publishing Plan
- Run upgraded `qa-browser.cjs` (`k3-qa-report.json`) across `1440 / 1280 / 1024 / 768 / 430 / 390 / 360px` checking 0px overflow, all bespoke V3 images loaded (`0` broken), 3-column desktop / 2-column mobile comparator, CloudAir macro toggle, US Climate honest advice toggle, Multi-Zone/Umbra toggle, live delta computation, mobile 4-card expand toggle, FAQ JSON-LD parity, No-JS fallback, keyboard focus, reduced motion, and 0 console/page errors.
- Visually inspect `v3-1440.png`, `v3-1280.png`, `v3-768.png`, `v3-390.png`, plus close-ups of Ladder, Bento, Comparator, and Shop.
- Remove retired `room.webp`, `cta-closing.webp`, and old `v2` preview screenshots if superseded, update `HANDOFF.md`, and push cleanly to `cleopatrahines/della-pages` (`master`) via clean `origin/master` worktree (keeping `Compare DELLA Mini Split Series` listed #1 in `index.html`).
