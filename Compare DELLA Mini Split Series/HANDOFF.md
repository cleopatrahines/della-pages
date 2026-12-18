# HANDOFF.md — Compare DELLA Mini Split Series (V5 Editorial Redesign)

- **Project Path:** `C:\Users\18041\Desktop\della-pages\Compare DELLA Mini Split Series`
- **Primary Deliverable:** `compare-della-mini-split-series.html` (standalone Shopify/PageFly-ready custom HTML, zero theme nav/footer)
- **Last Updated:** 2026-12-18
- **Implementation Status:** Complete & Multi-Viewport QA Verified (`k10-qa-report.json` — 100% pass across all 7 viewports; 0 banned AI-template strings, 0 fake progress bars, 0 broken images, 0 console/page errors)
- **Published GitHub Pages URL:** `https://cleopatrahines.github.io/della-pages/Compare%20DELLA%20Mini%20Split%20Series/compare-della-mini-split-series.html` (top entry on `https://cleopatrahines.github.io/della-pages/`).

---

## 1. Key V5 Architectural & Engineering Fixes

1. **Typography & Brand Alignment:** Self-hosted `Inter Tight` (400/500/600) body typography paired with `Spectral` (400/500/700) headings & prices to match live `dellahome.com`, replacing rounded SaaS card/pill styling with crisp `4px` DELLA controls and hairline architectural dividers.
2. **Eliminated SaaS Pricing-Card & Bento Templates:**
   - Replaced the 4 boxed SaaS tier cards (and arbitrary `25/52/78/100%` progress bars + demoted 4-sister box strip) with a **frameless 4-model core lineup strip** on one shared surface + an **equal-footing 8-series Need Directory** giving `Econo`, `Motto`, `Vario`, `Serena CloudAir`, `Optima CloudAir`, `Optima Pro`, `Umbra`, and `Vita` direct one-click comparison entry.
   - Replaced the forced 3-tile Bento grid with **4 independent editorial stories** (`A softer breeze where you sleep.` CloudAir vs Standard toggle, `How cold does it get where you live?` linear `5°F → −4°F → −13°F → −22°F` temperature scale without state-level overgeneralizations, `One outdoor unit for 2 to 6 rooms`, and a dedicated standalone `Umbra all-black finish` band).
3. **Fixed Comparator Logic & Pricing Honesty Bugs:**
   - **Desktop/Mobile Parity:** Comparator defaults to strictly **2 columns** (`Vario` vs `Optima CloudAir`) on both desktop and mobile so clicking `Vario vs Motto` or `Optima vs Optima Pro` produces the exact same comparison across devices; desktop users can optionally click `+ Add 3rd series` (and remove it cleanly).
   - **Symmetrical Trade-Off Engine:** Replaced "higher price = upgrade" assumptions with a 3-column summary (`What [Higher-Priced] adds` / `What [Lower-Priced] keeps` / `When you can skip the higher tier`). Verified on `Serena vs Umbra`: explicitly credits Umbra for the all-black cabinet while noting Serena keeps `CloudAir` and higher `22 SEER2` cooling efficiency.
   - **Line-Set Transparency:** Explicitly discloses `Includes 16.4 ft line set` (`Vario`, `Motto`, etc.) vs `Base unit (Line Set: None)` (`Optima`, `Optima Pro` default Shopify variants) right in the comparator header, spec rows, summary note, and live `/products/{handle}.js` variant hydration.
   - **Removed All Fake Progress Bars:** Replaced arbitrary SEER2/heating meters with pure numbers and units.
4. **Focused Shop Sync & 1-to-1 Collection Links:**
   - Replaced the redundant 17-card mini-collection page (and its `Umbra/Econo/Vita` bucket mismatch) with **Shop Your Selected Series** (dynamically showing the exact 2–3 models selected in the comparator) + direct, individual collection links for all 8 wall-mounted series (`if-series`, `ja-series`, `jbp-series`, `qc-series`, `tl-series`, `serena-series`, `tp-series`, `ultra-hyper-heat-22-f`).
5. **De-Badged Full Specifications Chart & Technical Copy Polish:**
   - Kept the always-open 11-row English `DELLA Mini Split Series Reference Chart` (`All Lines (11) / Wall-Mounted (8) / Other Types (3)`) with crisp plain columns (`Series`, `System Type`, `Best For`, `CloudAir / 115V`, `SEER2*`, `Climate Range*`, `Refrigerant`) and sticky-column horizontal scroll on small viewports.
   - Fixed FAQ #5 to distinguish `SEER2` (cooling efficiency) from `HSPF2` (heating efficiency), simplified all 6 FAQ titles (1:1 synced with `FAQPage` JSON-LD), and scrubbed all AI-template copy & internal concept comments (`Actually`, `Unlock`, `30 seconds`, `BREAKTHROUGH`, `BENTO`, `Check PDP`, `Home Constraint`).

---

## 2. QA Verification Summary (`k10-qa-report.json`)

- **Viewports Checked (0px overflow on all 7):** `1440`, `1280`, `1024`, `768`, `430`, `390`, `360px`.
- **Fonts Loaded:** `Spectral` (H1/headings/prices) + `Inter Tight` (body/controls/tables).
- **Hygiene & Logic Checks:** `banned_terms_found: []`, `progress_bar_elements: 0`, `faq_mentions_hspf2: true`, `desktop_vs_mobile_vario_motto_identical: true`, `serena_vs_umbra_recognizes_cloudair_loss: true`, `all_8_series_collection_links_present: true`, `exact_match: true` (6/6 FAQ JSON-LD), `0` broken images, `0` console/page errors.
- **Rendered Visual Proof (`preview/`):** `v5-1440.png`, `v5-1280.png`, `v5-768.png`, `v5-390.png`, `v5-closeup-lineup.png`, `v5-closeup-compare.png`, `v5-closeup-stories.png`, `v5-closeup-shop.png`, `v5-closeup-matrix.png`.
