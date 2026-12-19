# Data Sources & Live Verification Log — Compare DELLA Mini Split Series

- **Project Folder:** `C:\Users\18041\Desktop\della-pages\Compare DELLA Mini Split Series`
- **Verification Date:** 2026-12-18
- **Scope:** Strictly the **8 Wall-Mounted DELLA Mini Split Series** approved by owner (`Econo`, `Motto`, `Umbra`, `Vita`, `Vario`, `Serena`, `Optima`, `Optima Pro`, including CloudAir editions where applicable). Non-wall-mounted forms (`Ceiling Cassette`, `Concealed Ducted`, `Floor/Ceiling`) are explicitly out of scope.
- **Truth Hierarchy:** Live `dellahome.com` PDP JSON & official `support.dellahome.com` User Manuals / AHRI docs override local GEO docs, calculator datasets, and URL slugs whenever a discrepancy is found.

---

## 1. Authoritative Brand, Policy & Reference Inputs

| Source | Path / URL | Usage |
|---|---|---|
| Della GEO Business Strategy | `C:\Users\18041\Desktop\Della GEO资料.docx` | Commercial series priority (Vario Multi-Zone → Vario Single-Zone → Motto Single-Zone → CloudAir), Lifetime Warranty priority, target US states & scenarios |
| Della Calculator Product Dataset | `C:\Users\18041\Desktop\della-pages\dataset_v1.2.0\della_calculator_products_v1.2.0.json` | Candidate SKU discovery, climate tier taxonomy (`5°F`, `-4°F`, `-13°F`, `-22°F`), zone counts |
| Memorial Day Design System | `C:\Users\18041\Desktop\della-pages\della页面设计规范\della-memorial-day-design-system.md` | Della brand typography (`Spectral` + `Poppins`), palette (`#0E1953`, `#5884E7`, `#EDF2FF`, `#F4F7FF`, `#DDF7FF`), non-promo guardrails |
| Completed Della Reference Pages | `DELLA vs Senville Mini Split/della-vs-senville-mini-split.html`, `Mini Split for Whole House/mini-split-for-whole-house.html`, `Mini Split for Bedroom/mini-split-for-bedroom.html`, `mini-split-for-apartment.html`, `mini-split-for-shed.html`, `mini-split-for-basement.html` | Primary visual, interaction, product-card, FAQ, and trust-bar design benchmarks |
| Della Official Support & Manuals | `https://support.dellahome.com/hc/en-us/sections/39323143355163-Mini-Split-AC` | Official series codes (`IF`, `JA`, `JPB`, `TC`, `TL`, `M`, `TP`), refrigerant types, voltage encoding (`1V`=115V, `2V`=208/230V), AHRI/manual links |

---

## 2. Verified Live Shopify Collection Handles & Support Manual URLs (All 8 Series)

> **Critical Engineering Note:** `dellahome.com` uses legacy model-prefix handles for most series collections (e.g., `/collections/tl-series` for Vario, NOT `/collections/vario`). Every handle below was verified live via `https://dellahome.com/collections.json` and `https://support.dellahome.com/api/v2/help_center/en-us/sections/39323143355163/articles.json` on 2026-12-18.

| Series | Manual Code | System Form | Refrigerant | Series Climate Range* | SEER2 Range* | Verified Collection URL(s) | Official Support Manual URL |
|---|---|---|---|---|---|---|---|
| **Econo** | `IF` | Single-Zone only | R-32 | `5°F` to `122°F` *(confirm by model)* | `17` | `https://dellahome.com/collections/if-series` | `https://support.dellahome.com/hc/en-us/articles/39394642322203-Econo-Series-IF` |
| **Motto** | `JA` | Single-Zone only | R-32 | `5°F` to `118°F` | `19 – 20.5` | `https://dellahome.com/collections/ja-series` | `https://support.dellahome.com/hc/en-us/articles/39328025006747-Motto-Series-JA` |
| **Umbra** | `JPB` | Single-Zone only *(All-Black)* | R-32 | `5°F` to `118°F` *(older legacy listings `19°F`–`118°F`)* | `19 – 20.5` *(legacy `17`)* | `https://dellahome.com/collections/jbp-series` | `https://support.dellahome.com/hc/en-us/articles/39395015014171-Umbra-Series-JPB` |
| **Vita** | `TC` / `QC` | Single-Zone & Multi-Zone | R-32 | 1Z: `-4°F` to `127°F` · MZ: `-13°F` to `131°F` | 1Z: `20–21` · MZ: `22–25` | `https://dellahome.com/collections/qc-series` | `https://support.dellahome.com/hc/en-us/articles/39395340489499-Vita-Series-TC` |
| **Vario** | `TL` | Single-Zone & Multi-Zone (`1–6 Zones`) | R-454B | 1Z: `-4°F` to `122°F` · MZ: `-13°F` to `131°F` *(select outdoor units `-22°F`)* | 1Z: `19–21` *(see discrepancy note)* · MZ: `19–22.5` | 1Z/All: `https://dellahome.com/collections/tl-series`<br>MZ: `https://dellahome.com/collections/vario-series-multi-zone` | `https://support.dellahome.com/hc/en-us/articles/39323223163803-Vario-Series-TL` |
| **Serena** *(+ CloudAir)* | `M` / `MX` | Single-Zone & Multi-Zone | R-32 | 1Z: `5°F` to `125°F` · MZ: `-13°F` to `125°F` | `22` | 1Z/All: `https://dellahome.com/collections/serena-series`<br>MZ: `https://dellahome.com/collections/serena-series-multi-zone` | `https://support.dellahome.com/hc/en-us/articles/39395126672923-Serena-Series-M` |
| **Optima** *(+ CloudAir)* | `TP` / `TPX` | Single-Zone & Multi-Zone (`1–6 Zones`) | R-454B | 1Z & MZ: `-13°F` to `131°F` *(select MZ outdoor units `-22°F`)* | 1Z: `23–24` · MZ: `22–24` | 1Z/All: `https://dellahome.com/collections/tp-series`<br>MZ: `https://dellahome.com/collections/optima-series-multi-zone`<br>Ultra Heat: `https://dellahome.com/collections/ultra-heat` | `https://support.dellahome.com/hc/en-us/articles/39325504966043-Optima-Series-TP` |
| **Optima Pro** *(+ CloudAir)* | `TPH` / `TPHX` | Single-Zone & Multi-Zone (`1–6 Zones`) | R-454B | `-22°F` to `131°F` *(Ultra Hyper Heat)* | 1Z: `22.5–25` · MZ: `24–27` | 1Z: `https://dellahome.com/collections/ultra-hyper-heat-22-f`<br>All `-22°F`: `https://dellahome.com/collections/22-f-131-f-mini-split-heat-pump` | `https://support.dellahome.com/hc/en-us/articles/39325504966043-Optima-Series-TP` *(Optima documentation hub)* |

*\*Operating ambient temperature ratings are minimum operating conditions by model, not a guarantee of full rated heating output at the lowest temperature. Always confirm capacity at local winter design conditions.*

### Verified Support & Utility Destination URLs
- **Single-Zone Hub:** `https://dellahome.com/collections/mini-split-single-zone`
- **Multi-Zone Hub:** `https://dellahome.com/collections/mini-split-multi-zone`
- **Mini Split Sizing Calculator:** `https://dellahome.com/pages/mini-split-sizing-calculator`
- **Find a Partner Installer:** `https://dellahome.com/pages/find-a-installer`
- **DIY Install Kit Rental:** `https://dellahome.com/products/della-diy-install-kit-rental-for-air-conditioners-hvac`
- **Warranty Policy & Registration:** `https://dellahome.com/pages/warranty-policy`
- **User Manuals & Troubleshoot:** `https://support.dellahome.com/hc/en-us/categories/39323161385883-User-Manuals-Troubleshoot`

---

## 3. Live-Verified Representative SKU Table (HTTP 200 on 2026-12-18)

All handles below returned `HTTP 200 OK` from `https://dellahome.com/products/{handle}.json` on `2026-12-18`. Prices below are **audit-date reference snapshots only** — production HTML must hydrate live price and stock via `/products/{handle}.js` (never hardcode prices in prose/FAQ/editorial copy).

### 3A. Matched Single-Zone `12K` Benchmark (All 8 Series — Apples-to-Apples)

| Series | Role / Slot | Verified Shopify Handle | Live SKU | Live Title (Verified 2026-12-18) | Live SEER2 | Voltage | Min Operating Temp | Live Indoor dB (Min/Rated) | Snapshot Price | CloudAir |
|---|---|---|---|---|---|---|---|---|---|---|
| **Econo** | `1Z-12K-115V` | `econo-series-11500-btu-seer2-17-mini-split-heat-pump-ac-up-to-400-sq-ft` | `IF-11K1VR-17S-I+O` | DELLA Econo Series 11500 BTU 17 SEER2 Mini Split Heat Pump AC - Up to 550 Sq.Ft. | `17` | `115V` | `5°F` | Check PDP | `$679.96` | No |
| **Motto** | `1Z-12K-115V` *(GEO #10)* | `della-motto-series-12000-btu-20-seer2-mini-split-heat-pump-ac-115v-up-to-550-sq-ft` | `12K1VRH-20S-JA-I+O` | DELLA Motto Series 12000 BTU 20 SEER2 Mini Split Heat Pump AC – 115V, Up to 550 Sq.Ft. | `20` | `115V` | `5°F` | `27 dB` | `$769.96` | No |
| **Umbra** | `1Z-12K-115V` *(All-Black)* | `della-umbra-series-12000-btu-20-seer2-mini-split-heat-pump-ac-115v-up-to-550-sq-ft` | `12K1VRH-20S-JPB-I+O` | DELLA Umbra Series 12000 BTU 20 SEER2 Mini Split Heat Pump AC - 115V, Up to 550 Sq.Ft. | `20` | `115V` | `5°F` | Check PDP | `$859.96` | No |
| **Vita** | `1Z-12K-115V` | `della-vita-series-12000-btu-20-seer2-mini-split-heat-pump-ac-up-to-550-sq-ft` | `TC-12K1VR-20S-I+O` | DELLA Vita Series 12000 BTU 20 SEER2 Mini Split Heat Pump AC - Up to 550 Sq.Ft. | `20` | `115V` | `-4°F` | `28 dB` | `$769.96` | No |
| **Vario** | `1Z-12K-230V` *(GEO #6)* | `vario-series-12000-btu-seer2-23-mini-split-heat-pump-ac-up-to-550-sq-ft` | `TL-12K2VB-23S-I+O` | DELLA Vario Series 12000 BTU **20 SEER2** Mini Split Heat Pump AC - Up to 550 Sq.Ft. | **`20`** *(see §4)* | `208–230V` | `-4°F` | `28 dB` | `$779.96` | No |
| **Vario** | `1Z-12K-115V` | `vario-series-12000-btu-seer2-21-mini-split-heat-pump-ac-up-to-550-sq-ft` | `TL-12K1VB-21S-I+O` | DELLA Vario Series 12000 BTU **20 SEER2** Mini Split Heat Pump AC - Up to 550 Sq.Ft. | **`20`** *(see §4)* | `115V` | `-4°F` | `28 dB` | `$799.96` | No |
| **Serena** | `1Z-12K-115V` *(CloudAir)* | `della-serena-cloud-air-series-12000-btu-22-seer2-mini-split-heat-pump-ac-up-to-550-sq-ft` | `12K1VR-22S-MX-I+O` | DELLA Serena CloudAir Series 12000 BTU 22 SEER2 Mini Split Heat Pump AC - Up to 550 Sq.Ft. | `22` | `115V` | `5°F` | Quiet CloudAir *(verify exact dB on PDP/manual)* | `$799.96` | **Yes** |
| **Optima** | `1Z-12K-230V` *(CloudAir)* | `della-optima-cloudair-series-12000-btu-24-seer2-ultra-heat-mini-split-ac-up-to-550-sq-ft` | `TPX-12K2V-24S-I+O-X` | DELLA Optima CloudAir Series 12000 BTU 24 SEER2 Ultra Heat Mini Split AC - Up to 550 Sq.Ft. | `24` | `208–230V` | `-13°F` | `30 dB` | `$879.96` | **Yes** |
| **Optima** | `1Z-12K-115V` *(CloudAir)* | `della-optima-cloudair-series-12000-btu-23-seer2-ultra-heat-mini-split-ac-up-to-550-sq-ft` | `TPX-12K1V-23S-I+O-X` | DELLA Optima CloudAir Series 12000 BTU 23 SEER2 Ultra Heat Mini Split AC - Up to 550 Sq.Ft. | `23` | `115V` | `-13°F` | `30 dB` | `$899.96` | **Yes** |
| **Optima Pro** | `1Z-12K-230V` *(CloudAir)* | `della-optima-pro-cloudair-series-12000-btu-25-seer2-ultra-hyper-heat-mini-split-ac-up-to-550-sq-ft` | `TPHX-12K2V-25S-I+O` | DELLA Optima Pro CloudAir Series 12000 BTU 25 SEER2 Ultra Hyper Heat Mini Split AC - Up to 550 Sq.Ft. | `25` | `208–230V` | `-22°F` | `30 dB` | `$1,249.96` | **Yes** |

### 3B. Additional GEO Priority Single-Zone (`9K / 18K / 24K / 36K`) & Matched Multi-Zone (`Dual / Tri / Quad`)

| Series | Role / Slot | Verified Shopify Handle | Live Title | Live SEER2 | Min Temp | Snapshot Price | CloudAir |
|---|---|---|---|---|---|---|---|
| **Motto** | `1Z-9K` *(GEO #7)* | `della-motto-series-9100-btu-20-5-seer2-mini-split-heat-pump-ac-up-to-400-sq-ft` | DELLA Motto Series 9100 BTU 20.5 SEER2 Mini Split Heat Pump AC - Up to 400 Sq.Ft. | `20.5` | `5°F` | `$649.96` | No |
| **Motto** | `1Z-18K` | `della-motto-series-18000-btu-19-seer2-mini-split-heat-pump-ac-up-to-1000-sq-ft` | DELLA Motto Series 18000 BTU 19 SEER2 Mini Split Heat Pump AC – Up to 1000 Sq.Ft. | `19` | `5°F` | `$979.96` | No |
| **Vario** | `1Z-18K` *(GEO #8)* | `vario-series-18000-btu-seer2-21-mini-split-heat-pump-ac-up-to-1000-sq-ft` | DELLA Vario Series 18000 BTU 21 SEER2 Mini Split Heat Pump AC - Up to 1000 Sq.Ft. | `21` | `-4°F` | `$1,049.96` | No |
| **Vario** | `1Z-24K` *(GEO #9)* | `vario-series-24000-btu-seer2-21-mini-split-heat-pump-ac-up-to-1500-sq-ft` | DELLA Vario Series 24000 BTU 21 SEER2 Mini Split Heat Pump AC - Up to 1500 Sq.Ft. | `21` | `-4°F` | `$1,499.96` | No |
| **Vario** | `1Z-36K` *(GEO #5)* | `tl-series-36000-btu-seer2-19-mini-split-heat-pump-ac-up-to-2500-sq-ft` | DELLA Vario Series 36000 BTU 19 SEER2 Mini Split Heat Pump AC (R-454B) - Up to 2500 Sq.Ft. | `19` | `-4°F` | `$2,199.96` | No |
| **Serena** | `1Z-18K` *(CloudAir)* | `della-serena-cloud-air-series-18000-btu-22-seer2-mini-split-heat-pump-ac-up-to-1000-sq-ft` | DELLA Serena CloudAir Series 18000 BTU 22 SEER2 Mini Split Heat Pump AC - Up to 1000 Sq.Ft. | `22` | `5°F` | `$1,049.96` | **Yes** |
| **Optima** | `1Z-18K` *(CloudAir)* | `della-optima-cloudair-series-18000-btu-23-seer2-ultra-heat-mini-split-ac-up-to-1000-sq-ft` | DELLA Optima CloudAir Series 18000 BTU 23 SEER2 Ultra Heat Mini Split AC - Up to 1000 Sq.Ft. | `23` | `-13°F` | `$1,424.96` | **Yes** |
| **Optima Pro** | `1Z-18K` *(CloudAir)* | `della-optima-pro-cloudair-series-18000-btu-23-5-seer2-ultra-hyper-heat-mini-split-ac-up-to-1000-sq-ft` | DELLA Optima Pro CloudAir Series 18000 BTU 23.5 SEER2 Ultra Hyper Heat Mini Split AC - Up to 1000 Sq.Ft. | `23.5` | `-22°F` | `$1,849.96` | **Yes** |
| **Vario** | `2Z-9K+12K` *(GEO #3)* | `vario-series-20000-btu-dual-zone-mini-split-ac-9k-12k-up-to-950-sq-ft` | DELLA Vario Series 20000 BTU Dual Zone Mini Split AC (9K + 12K) - Up to 950 Sq.Ft. | `20` | `-13°F` | `$1,909.96` | No |
| **Optima** | `2Z-9K+12K` *(GEO #4)* | `optima-series-18000-btu-dual-zone-mini-split-ac-9k-12k-up-to-950-sq-ft` | DELLA Optima CloudAir Series 18000 BTU Dual Zone Mini Split AC (9K+12K) - Up to 950 Sq.Ft. | `24` *(verify PDP)* | `-13°F` | `$2,009.96` | **Yes** |
| **Optima Pro** | `2Z-9K+12K` | `della-optima-pro-cloudair-series-20000-btu-dual-zone-mini-split-ac-9k-12k-up-to-950-sq-ft` | DELLA Optima Pro CloudAir Series 20000 BTU Dual Zone Mini Split AC (9K+12K) - Up to 950 Sq.Ft. | `27` | `-22°F` | `$2,609.96` | **Yes** |
| **Vario** | `3Z-9K+9K+12K` *(GEO #1)* | `vario-series-28000-btu-tri-zone-mini-split-ac-9k-9k-12k-up-to-1350-sq-ft` | DELLA Vario Series 28000 BTU Tri-Zone Mini Split AC (9K+9K+12k) - Up to 1350 Sq.Ft. | `20` | `-13°F` | `$2,589.96` | No |
| **Optima** | `3Z-9K+9K+12K` | `optima-series-27000-btu-tri-zone-mini-split-ac-9k-9k-12k-up-to-1350-sq-ft` | DELLA Optima CloudAir Series 27000 BTU Tri-Zone Mini Split AC (9K+9K+12k) - Up to 1350 Sq.Ft. | `24` *(verify PDP)* | `-13°F` | `$2,739.96` | **Yes** |
| **Optima Pro** | `3Z-9K+9K+12K` | `della-optima-pro-cloudair-series-27000-btu-tri-zone-mini-split-ac-9k-9k-12k-up-to-1350-sq-ft` | DELLA Optima Pro CloudAir Series 27000 BTU Tri-Zone Mini Split AC (9K+9K+12K) - Up to 1350 Sq.Ft. | `26.5` | `-22°F` | `$3,539.96` | **Yes** |
| **Vario** | `4Z-9K+9K+9K+12K` *(GEO #2)* | `vario-series-35000-btu-quad-zone-mini-split-ac-9k-9k-9k-12k-up-to-1750-sq-ft` | DELLA Vario Series 35000 BTU Quad Zone Mini Split AC (9K+9K+9K+12K) - Up to 1750 Sq.Ft. | `19` *(verify PDP)* | `-13°F` | `$3,519.96` | No |
| **Vita** | `2Z-12K+18K` | `della-vita-series-28000-btu-dual-zone-mini-split-ac-12k-18k-up-to-1550-sq-ft` | DELLA Vita Series 28000 BTU Dual Zone Mini Split AC (12K+18K) - Up to 1550 Sq.Ft. | `22` | `-13°F` | `$2,309.96` | No |

---

## 4. Documented Data Discrepancies & Guardrails (Audit Findings)

1. **Vario 12K SEER2 Conflict (`20 SEER2` Live vs. `23 / 21 SEER2` in URL & GEO Doc):**
   - `vario-series-12000-btu-seer2-23-mini-split-heat-pump-ac-up-to-550-sq-ft` (`TL-12K2VB-23S-I+O`, 230V) and `vario-series-12000-btu-seer2-21-mini-split-heat-pump-ac-up-to-550-sq-ft` (`TL-12K1VB-21S-I+O`, 115V) both display **`20 SEER2`** in live `dellahome.com` titles and descriptions as of 2026-12-18.
   - **Rule:** Display **`20 SEER2`** for the Vario 12K representative units on-page (matching live `dellahome.com` PDPs) and note `"Check current product page for exact AHRI SEER2 by voltage/model"`. Do not claim 23 SEER2 on a card linking to a 20 SEER2 live PDP.
2. **Dataset `series` Field Bucketing Anomaly:**
   - Local `della_calculator_products_v1.2.0.json` accidentally labels 6 Single-Zone `Vita` SKUs (`della-vita-series-*`, R-32) under `series: "Vario"`. Always classify series by live product title + official SKU prefix (`TL` = Vario, `TC`/`QC` = Vita).
3. **Serena Multi-Zone Handle Gap:**
   - Old `della-serena-series-18000-btu-dual-zone-*` handles returned 404. While `https://dellahome.com/collections/serena-series-multi-zone` is live (12 SKUs), Serena is represented in the V1 comparator via verified `12K` & `18K` Single-Zone CloudAir SKUs and routed to the live Serena Multi-Zone collection when users look for multi-room Serena options.
4. **Noise dB Measurement Parity:**
   - Different PDPs publish either quiet-mode indoor dBA (`26–30 dB`) or max/outdoor dB (`45 dB` on some multi-zone listings). Only compare indoor dBA across models where comparable indoor ratings exist; never place an outdoor 45 dB figure next to an indoor 27 dB figure.

## 5. New architectural scene imagery (2026-12-18)

Eight unique AI-generated architectural photographs follow the Architectural Mineral Minimalism brief. The white indoor and outdoor unit references are the files `della-indoor-white.png`, `della-outdoor-wall.png`, and `della-system-blue.png` from `Mini Split for Mobile Home/assets/brand-references`. Serena/CloudAir and Umbra use the matching indoor units from `assets/products/serena-12k.webp` and `assets/products/umbra-12k.webp`.

The selected image-generation sources were 1672 × 941 (desktop scenes) and 1192 × 1320 (mobile). A real 4× [Real-ESRGAN General x4v3 neural super-resolution model](https://huggingface.co/qualcomm/Real-ESRGAN-General-x4v3) ran locally through ONNX Runtime DirectML. Source-faithful local detail reconstruction used the [FSRCNN 4× pretrained neural model](https://github.com/Saafke/FSRCNN_Tensorflow) around selected tiny logos, displays, and grille details. The neural results were then cropped and reduced to the delivery dimensions, encoded in WebP quality 94 with method 6. The outputs are AI-super-resolved 4K scene assets; the generator's native frames were smaller.

| Asset | Selected image-generation source |
|---|---|
| `v4-hero-desktop-4k.webp` | `exec-942b34a1-2f52-4a5e-a274-ab35d43915dc.png` |
| `v4-hero-mobile-4k.webp` | `exec-6d5caa45-697d-476b-9545-9810ab529f97.png` |
| `v4-bento-cloudair-bedroom-4k.webp` | `exec-22f65df3-59da-44d1-8fcd-2187a65cea1a.png` |
| `v4-bento-open-living-4k.webp` | `exec-a443ba88-83e6-4268-850e-7afcd431af18.png` |
| `v4-bento-winter-4k.webp` | `exec-71fac8e8-175b-4822-bb94-0c9737f77fe9.png` |
| `v4-bento-multizone-4k.webp` | `exec-9221a855-5a52-4afc-b3ff-41fb076b689a.png` |
| `v4-bento-umbra-4k.webp` | `exec-fe0d83ce-f16c-4403-895c-8acd0a2a56e5.png` |
| `v4-cta-closing-4k.webp` | `exec-ec4da142-3f30-4856-8e9e-76c4f916a0e8.png` |

Original generator files are in the Codex generation folder for this task. `validate-4k.py` checks format and output dimensions and exports unscaled detail crops in `preview/v4-4k-details/`.

Winter image orientation revision: the condenser, raised stand and mounting pad were edited to align parallel to the exterior wall, then processed through the same neural super-resolution pipeline.

## 6. Live check, 2026-12-19 (prices, line sets, HSPF2)

Read from `https://dellahome.com/products/{handle}.js` (variants, prices) and each product page's spec list and "Which series is right for me?" table.

| Size | Series | Variant used | Price | Line set | HSPF2 (Region IV) | Heats down to |
|---|---|---|---|---|---|---|
| 12K | Econo 11.5K | 115V 50314772644128 | $679.96 | 16 ft in box | 9.5 own page (8.5 in the Vario page table) | 5°F |
| 12K | Vita | 115V 51676421456160 / 230V 51676341731616 | $769.96 / $749.96 | 16.4 ft in box | 10 | −4°F |
| 12K | Motto | 115V 50630684344608 | $769.96 | 16 ft in box | 8.5 | 5°F |
| 12K | Vario | 115V 50314624532768 (`-21` handle) / 230V 50314672013600 (`-23` handle) | $799.96 / $779.96 | 16.4 ft in box | 9.5 | −4°F |
| 12K | Serena CloudAir | 115V 51408023388448 / 230V 51408025616672 | $799.96 / $779.96 | 16.4 ft in box | 9.5 | 5°F |
| 12K | Umbra | 115V 51459396632864 | $859.96 | 16.4 ft in box | 8.5 | 5°F |
| 12K | Optima CloudAir | 16FT/115V 51670293283104 (`-23` handle) / 16FT/230V 51670381822240 (`-24` handle) | $969.96 / $949.96 (None: $899.96 / $879.96) | variant: None, 10, 16, 25, 33, 50 ft | 10 | −13°F |
| 12K | Optima Pro | 230V 51672628658464 | $1,249.96 | 16.4 ft in box | 10.5 | −22°F |
| 18K | Motto | 50630733889824 | $979.96 | 16 ft in box | 9 | 5°F |
| 18K | Vario | 50314713563424 | $1,049.96 | 16.4 ft in box | 9.5 | −4°F |
| 18K | Serena CloudAir | 51408485515552 | $1,049.96 | 16.4 ft in box | 9.5 | 5°F |
| 18K | Umbra | 51459484451104 | $1,069.96 | 16.4 ft in box | 9 | 5°F |
| 18K | Optima CloudAir | 16FT 51672516264224 | $1,499.96 (None: $1,424.96) | variant | 10 | −13°F |
| 18K | Optima Pro | 51672721424672 | $1,849.96 | 16.4 ft in box | 10 | −22°F |
| 2 rooms | Vario Dual 20K | 50576039313696 | $1,909.96 + 2 × $70 | per head in builder | 10.5 | −13°F |
| 2 rooms | Optima CloudAir Dual 18K | 50589452206368 | $2,009.96 + 2 × $70 | per head in builder | 10.5 | −13°F |
| 2 rooms | Optima Pro Dual 20K | 51814819463456 | $2,609.96 + 2 × $70 | per head in builder | 10 | −22°F |
| 3 rooms | Vario Tri 28K | 50576037576992 | $2,589.96 + 3 × $70 | per head in builder | 10.5 | −13°F |
| 3 rooms | Optima CloudAir Tri 27K | 50589451452704 | $2,739.96 + 3 × $70 | per head in builder | 10.5 | −13°F |
| 3 rooms | Optima Pro Tri 27K | 51814819922208 | $3,539.96 + 3 × $70 | per head in builder | 10.5 | −22°F |

Multi-zone builder line set prices per indoor unit: none $0, 10 ft not available, 16 ft $70, 25 ft $105, 33 ft not available, 50 ft $270.

Corrections from this check: Optima Pro single-zone includes a 16.4 ft line set (earlier notes said none). The earlier "$100 more" Vario vs Optima gap compared Optima without a line set to Vario with one; like for like it is $170 at 230V.
