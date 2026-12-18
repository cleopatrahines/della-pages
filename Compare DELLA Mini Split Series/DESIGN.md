# DESIGN.md — Compare DELLA Mini Split Series (DELLA SYSTEM v2 Buying & Comparison Hub)

- **Status:** Locked for V2 Production Rebuild (Route B — Benchmark-Locked to Completed Della Pages, Owner Delegated 2026-12-18)
- **Primary Visual Benchmarks:**
  1. `DELLA vs Senville Mini Split` (`della-vs-senville-mini-split.html` — DELLA SYSTEM v2 architectural craft, split visual verdict stage, transparent-cutout side-by-side comparator, studio-normalized product tiles, sticky sub-nav, warm sand trust strip, 2-column split FAQ, contained architectural closing CTA)
  2. `Mini Split for Whole House` (`mini-split-for-whole-house.html` — left sticky sidebar + filter chips product explorer, architectural multi-room visual restraint)
  3. `Mini Split for Bedroom` (`mini-split-for-bedroom.html` — bright sunlit residential photography, clean card hierarchy)
  4. `della-memorial-day-design-system.md` & `dellahome.com/pages/coupon-code` — `Spectral` + `Poppins` typography, `#0E1952`/`#0E1953` Navy + `#5884E7` Brand Blue + pale sky accents, strictly non-promotional evergreen polish.
- **Route B Visual Risk Mitigation:** Skipping an AI full-page web mockup is mitigated by locking exact CSS tokens and component grammar to `DELLA vs Senville` & `Whole House`, generating bespoke 4K photographic visuals for the Product-Family Hero and Section 02/03 experience stages, performing staged rendered browser checks (first viewport + core section before full page), and running a 7-viewport Playwright visual QA audit (`1440 / 1280 / 1024 / 768 / 430 / 390 / 360px`).

---

## 1. Visual Tokens & Typographic System

```css
/* Scoped strictly under .dcs-page to isolate from Shopify theme CSS */
.dcs-page {
  --navy-900: #0b133d;
  --navy-800: #0e1952;
  --navy-700: #1c2a6b;
  --blue-500: #5884e7;
  --blue-600: #466fcb;
  --blue-100: #edf2ff;
  --sky-100:  #d8f0f7;
  --sky-50:   #f4f8fd;
  --cream-50: #fffefb;
  --sand-100: #f5f3ed;
  --sand-200: #ebe7dd;
  --ink-700:  #2c3560;
  --ink-600:  #4a5275;
  --ink-400:  #757e99;
  --line:     #e4e1d8;
  --line-blue:#d6e1f4;
  --white:    #ffffff;
  --ok:       #1f7a55;
  --serif:    "Spectral", Georgia, serif;
  --sans:     "Poppins", "Helvetica Neue", Arial, sans-serif;
  --container: 1240px;
  --gutter:   clamp(16px, 4vw, 44px);
  --r-sm:     8px;
  --r-md:     14px;
  --r-lg:     20px;
  --pill:     999px;
  --ease:     cubic-bezier(0.2, 0.7, 0.2, 1);
  --shadow-soft: 0 1px 2px rgba(11, 19, 61, 0.05), 0 14px 34px -16px rgba(11, 19, 61, 0.14);
}
```

### Typography Rules
- **H1 (`Spectral Medium/Regular`):** `clamp(36px, 4.2vw, 54px)`, line-height `1.06`, letter-spacing `-0.02em`.
- **H2 (`Spectral Medium/Regular`):** `clamp(28px, 3.2vw, 44px)`, line-height `1.1`, letter-spacing `-0.018em`.
- **H3 & Product Card Titles (`Spectral Medium`):** `clamp(20px, 2vw, 26px)` (cards: `21–22px`), line-height `1.2`.
- **Prices (`Spectral Bold`):** `23–25px`, `#0E1952`.
- **Body, Tabs, Tables, Buttons (`Poppins 400 / 600`):** `15–16.5px` body (line-height `1.58`), `13–14.5px` UI controls, `11.5–12px` uppercase kickers.
- **Fonts Localized:** Self-hosted `Spectral-Regular.woff2`, `Spectral-PageFly-Medium.woff2`, `Spectral-Bold.woff2`, `Poppins-400.woff2`, `Poppins-600.woff2` in `assets/`.

### Button System (Strict Specificity Guard)
- All buttons explicitly scoped under `.dcs-page .btn` so Shopify's `a { color: inherit }` can never wash out text contrast.
- Primary Navy: `background: var(--navy-800); color: var(--white);` → hover deepens with subtle shadow lift (`var(--navy-700)`).
- Primary Della Blue (optional accent): `background: var(--blue-500); color: var(--white);` → hover `var(--blue-600)`.
- Secondary Outline: `background: var(--white); color: var(--navy-900); border: 1px solid rgba(14,25,82,0.22);` → hover `background: var(--sky-50); border-color: var(--navy-800);`.
- Product Card CTA: full-width Deep Navy `View Product` (`min-height: 46px`, hover cleanly inverts or shifts to `--navy-700` with accessible contrast).
- Minimum touch target height: `44px` mobile, `46–50px` desktop.

---

## 2. Section-by-Section Visual & Interaction Architecture

### 01. Product-Family Hero (`.hero`) + Sticky Sub-Nav (`.subnav`)
- **Hero:** Full-width bright architectural showcase (`clamp(500px, 42vw, 620px)` desktop; stacked editorial crop on `<768px`). Left 46% crisp negative space with subtle soft scrim only if needed for AA+ contrast; right 54% bespoke `assets/hero-family-desktop.webp` displaying DELLA's matte-white wall unit, matte-black Umbra unit, and white condenser in daylight studio lighting.
- **Sticky Sub-Nav:** White translucent bar (`backdrop-filter: blur(10px)` is acceptable only on slim sticky nav bar, NEVER decorative glassmorphism cards), scroll-spy active bottom border in `#0E1952`, 6 links (`Find Your Series · Key Upgrades · Side-by-Side · Shop Series · Support · FAQs`) + right `Shop Series` CTA. Dynamically respects `--hdr` custom property for Shopify header height.

### 02. `Which DELLA Series Is Right for You?` (`#find-series`)
- **6 Horizontal Need Cards/Tabs:** `Everyday Comfort` · `Multiple Rooms` · `Gentle Airflow` · `Cold Winters` · `Design & Style` · `View All 8 Series`. Active tab gets Deep Navy `#0E1952` fill with crisp white text (exact `DELLA vs Senville` top-card polish!).
- **Split Visual Stage (Tabs 1–5):** Single unified `20px`-radius white card with subtle hairline border & soft elevation:
  - Left `52%`: 4K architectural scene photo (`room.webp`, `diff-multi-zone.webp`, `diff-cloudair.webp`, `diff-cold-winter.webp`, `scene-umbra-black.webp`) with quiet pill badge at bottom-left (`Series · Key Spec`).
  - Right `48%`:
    - **Best Match Panel** (soft sky `#F4F8FD` with `#0E1952` left accent rule): Series title, 1-sentence reason, 3 concise spec pills, primary `Shop [Series] ↓` button (syncs & scrolls to `#shop`).
    - **Worth Stepping Up? Panel** (warm sand `#F5F3ED`): Step-up series title, concise upgrade trigger ("Step up when..."), underline arrow link `Compare [Primary] vs [Step-Up] →` (preloads `#compare` & scrolls!).
- **`View All 8 Series` Panel (Tab 6):** Clean 4×2 desktop / 2×4 tablet / 1-col mobile architectural grid displaying all **8 wall-mounted series** (`Econo`, `Motto`, `Umbra`, `Vita`, `Vario`, `Serena`, `Optima`, `Optima Pro`) with standardized mini product cutout, 1-line role, zone & climate pill, and 2 quiet actions (`Compare` / `Shop`).
- **Bottom Sizing Note Strip:** Full-width `#D8F0F7` rounded pill bar (`Unsure what BTU size your rooms need?` + `Sizing Calculator →`).

### 03. `What Makes Each Series Different?` (`#differences`, White Band)
- **Header + Sliding Segmented Control:** 3 tabs (`Gentle Airflow (CloudAir)` · `Cold-Climate Heating` · `Multi-Room Comfort`).
- **Single Interactive Visual Showcase:** Split `20px` architectural frame — large immersive photo (`diff-cloudair.webp` / `diff-cold-winter.webp` / `diff-multi-zone.webp`) paired with concise, high-impact visual proof (e.g., **4-Step Cold-Climate Thermal Ladder** `5°F → -4°F → -13°F → -22°F` rendered in crisp CSS bars; **CloudAir Airflow Breakdown** for Serena/Optima/Optima Pro; **Single vs Multi-Zone Lineup Scope** showing which of the 8 series support 2–6 rooms) + direct CTA that filters `#shop`.
- **Zero Repetition Rule:** Never stack 3 consecutive full-bleed feature banners. One interactive stage keeps total page length tight (~5600–6200px) and scannable.

### 04. `Compare Series Side by Side` (`#compare`)
- **Top Control Bar:** Left H2 + Right 4 Popular Quick-Compare Pills (`Vario vs Motto`, `Vario vs Optima`, `Serena vs Optima`, `Optima vs Optima Pro`).
- **Secondary Lock Bar:** Left **Configuration Lock** (`Single-Zone 12K` · `Single-Zone 18K` · `Dual-Zone 9K+12K` · `Tri-Zone 9K+9K+12K`) + Right accessible toggle switch **`Only show differences`**.
- **2-Column Comparator Card (Strict Parity on Desktop & 390px Mobile):**
  - Top sticky-ready header row: Left label (`Compare`) + Column A (pale sky tint `#F4F8FD`) + Column B (clean white `#FFFFFF`).
  - Each column header holds: accessible `<select>` series picker (filtered automatically to series available in that configuration!), **true-transparent `.webp` studio cutout** (zero box/border/shadow, matching `DELLA vs Senville` `spec-sheet-closeup.png`!), live-hydrated price, and compact `View Product` link.
  - **7 Core Experience Spec Rows** (`Best For`, `System Availability`, `Cooling Efficiency (SEER2)` w/ subtle horizontal bar, `Airflow & Comfort`, `Low-Temp Heating Limit` w/ thermal scale bar, `Indoor Sound Level`, `Power / Voltage`). When `Only show differences` is ON, identical rows smoothly collapse (`hidden`) with an inline counter (`Showing X differences`).
  - **Collapsible `<details>` Technical Drawer:** `Refrigerant (R-454B vs R-32)`, `Line Set Included`, `Series Code`, and direct links to official `support.dellahome.com` User Manuals for both selected series.
  - **Dynamic Buying Verdict Footer (Warm Sand `#F5F3ED`):** 1–2 concise sentences dynamically tailored to the exact `(Series A, Series B, Config)` combination + `Filter matching systems below ↓` button.
- **Collapsed 8-Series Full Reference (`<details>` below comparator):** Clean semantic HTML 8-row overview table of `Econo`, `Motto`, `Umbra`, `Vita`, `Vario`, `Serena`, `Optima`, `Optima Pro` — guarantees full SEO/GEO entity crawlability and spreadsheet-buyer transparency without visual clutter.

### 05. `Shop Your Series` (`#shop`, White Band)
- **Layout:** `216px` Left Sticky Series Sidebar (`All Top Picks`, `Vario Series`, `Optima Series`, `Optima Pro`, `Motto Series`, `Serena CloudAir`, `Umbra / Econo / Vita`) + Right Product Grid (`3 columns` desktop, `2 columns` tablet, `1 column` / clean mobile cards on `<560px`).
- **Top Filter Chips:** `All`, `Single-Zone`, `Multi-Zone`, `CloudAir`, `115V`, `Cold Climate (-13°F / -22°F)` + `Reset filters` + live `Showing X of 17 curated systems`.
- **Studio-Normalized Product Cards (`1000×1000` on uniform `#F5F3ED` ground, `86%` fill):**
  - Role kicker (`Multi-Zone Bestseller · 3 Rooms`, `All-Black Finish · 115V`, etc.)
  - Product photo (`aspect-ratio: 1/1`, clean hover scale `1.03`)
  - `Spectral` card title + 3-row `<dl>` (`Coverage / Zones`, `Efficiency`, `Power / Heat`) + `<details> Full model name`
  - `margin-top: auto` footer block: live-hydrated Shopify price + green `In stock` dot + full-width Navy `View Product` CTA.
- **Dynamic Bottom Collection Bar:** Updates live to the active series' verified `dellahome.com/collections/{real-handle}` URL!

### 06. `Premium DELLA Services` & Planning Tools (`#support`, Warm Sand Band)
- **4-Column Service Grid:** `Limited Lifetime Parts Coverage` (100-day reg), `Free & Fast Shipping`, `30-Day Money-Back`, `24/7 Live Support`.
- **3 Compact White Utility Cards Underneath:** `Mini Split Sizing Calculator →`, `DIY Rental Kit & Partner Installers →`, `User Manuals & Warranty Registration →`.

### 07. Compact 6-Item FAQ (`#faq`) + Architectural Closing CTA
- **2-Column Split FAQ:** Left H2 + compact specialist callout card; Right 6 `<details>/<summary>` accordions with smooth CSS grid-row animation (`Spectral 20px` summary, chevron rotation).
- **Architectural Closing CTA:** Contained `20px` dark-navy-to-photo card (`assets/cta-closing.webp` reused/refined) with `Spectral` white headline + dual buttons (`Shop Single-Zone Systems →` & `Shop Multi-Zone Systems`).

---

## 3. Asset Inventory & Image Treatment Standards

1. **Bespoke 4K Architectural Scenes (Generated via Nano Banana → converted to WebP):**
   - `assets/hero-family-desktop.webp` (16:9 / wide hero composition with clean left text zone, white unit + CloudAir detail + black Umbra unit + outdoor condenser)
   - `assets/diff-cloudair.webp` (sunlit bedroom soft airflow showcase)
   - `assets/diff-cold-winter.webp` (snowy winter condenser + warm window glow)
   - `assets/diff-multi-zone.webp` (clean modern 2-story home cutaway showing 1 condenser → multi-room comfort)
   - `assets/scene-umbra-black.webp` (modern architectural living room featuring matte-black Umbra indoor unit)
   - Reused proven scenes: `assets/room.webp` (everyday living room) & `cta-closing.webp` (copied from `DELLA vs Senville/assets/`).
2. **Official Live Product Images (`1000×1000` Normalized Studio Tiles + Transparent Cutouts):**
   - Downloaded directly from live `cdn.shopify.com` URLs verified in `sources.md` for all 17 curated SKUs across all 8 series (including genuine **black Umbra**, **Serena CloudAir**, **Optima CloudAir**, **Optima Pro CloudAir**, **Vario 1Z/2Z/3Z/4Z**, **Motto**, **Econo**, **Vita**).
   - Processed via Python/Pillow into:
     - `assets/products/{key}.webp`: `800×800` uniform `#F5F3ED` studio canvas, crisp subject centering (`~84%` fill), zero clipped edges.
     - `assets/compare/{key}.webp`: true-transparent PNG/WebP cutouts for Section 04 Side-by-Side Comparator (white background cleanly keyed out so products float cleanly on `#F4F8FD` and `#FFFFFF`).
3. **Localized Fonts:** `Spectral-Regular.woff2`, `Spectral-PageFly-Medium.woff2`, `Spectral-Bold.woff2`, `Poppins-400.woff2`, `Poppins-600.woff2`.

---

## 4. Visual QA Criteria
- Zero horizontal overflow at `1440 / 1280 / 1024 / 768 / 430 / 390 / 360px`.
- Hero feels like a cohesive DELLA ecommerce showcase banner (never a blog header or SaaS dashboard).
- Side-by-side comparator stays strictly 2-column and readable at `390px` & `360px` without horizontal scrollbars.
- Product cards align cleanly at bottoms (`margin-top: auto`) with zero awkward empty vertical bands.
- Contrast ≥ `4.5:1` for all body copy, labels, buttons, and hero text.
- Zero stale/conflicting specs (`Vario 12K` displays live `20 SEER2`), zero `Add To Cart`, zero non-wall-mounted units, zero fake promos.
