# HANDOFF.md — DELLA vs MRCOOL Mini Split (V5 Unified Flagship Rebuild)

**Date:** 2026-12-18 · Local release candidate (no store deploy, git commit, or push performed).

## Final Deliverables
- **Landing Page HTML:** [della-vs-mrcool-mini-split.html](della-vs-mrcool-mini-split.html) (single-system scoped CSS, Shopify/PageFly `DM:START`–`DM:END` embed ready)
- **Automated QA Script & Report:** [qa-browser.cjs](qa-browser.cjs) · [qa-report.json](qa-report.json)
- **Rendered Visual Previews:** [1440.png](preview/1440.png) · [1280.png](preview/1280.png) · [390.png](preview/390.png) · [360.png](preview/360.png) · [hero-closeup.png](preview/hero-closeup.png) · [verdict-stage-closeup.png](preview/verdict-stage-closeup.png) · [cost-ledger-closeup.png](preview/cost-ledger-closeup.png) · [spec-sheet-closeup.png](preview/spec-sheet-closeup.png) · [products-grid-closeup.png](preview/products-grid-closeup.png) · [tradeoffs-closeup.png](preview/tradeoffs-closeup.png) · [cta-closeup.png](preview/cta-closeup.png) · [mobile-cards-closeup.png](preview/mobile-cards-closeup.png)

## Bespoke Imagery Created for This Page (Zero Cross-Page Reuse)
All 7 editorial scenes were regenerated specifically for this page using the official DELLA hardware references in `Mini Split for Mobile Home/assets/brand-references/`. The latest revision deliberately varies architecture, material palette, lighting, and lived-in details: soft coastal morning, rain-fresh exterior, diffuse skylit studio, cool winter daylight, controlled late-afternoon bedroom side light, and blue-hour dining. The image service returned approximately 1.57 MP per scene despite the requested higher resolution. All original native raster dimensions are retained and encoded as WebP at quality 92 without upscaling. The original 4K target sizes remain unmet.
- `assets/hero-desktop.webp` (`2011×782`, `290.3 KiB`, 297,292 bytes) — Soft coastal morning interior with continuous pale plaster wall, oatmeal linen sectional, gray limestone table, garden glazing, and DELLA white indoor unit
- `assets/hero-mobile.webp` (`1254×1254`, `368.8 KiB`, 377,646 bytes) — Square alternate view of the same living room, with eucalyptus and charcoal cushions, striped wool rug, and DELLA indoor unit
- `assets/stage-lineset.webp` (`1499×1049`, `488.8 KiB`, 500,538 bytes) — Rain-fresh contemporary courtyard with weathered vertical cedar, gray stucco, wet stone paving, four-rib DELLA outdoor condenser, straight PVC line-set cover and disconnect
- `assets/stage-sunroom.webp` (`1499×1049`, `251.5 KiB`, 257,542 bytes) — Diffuse skylit working studio with walnut credenza, oak desk, gray-green chair, and level, wall-aligned DELLA white indoor unit
- `assets/stage-winter.webp` (`1499×1049`, `415.3 KiB`, 425,218 bytes) — Cool overcast mountain-home facade and warm glazed interior with elevated four-rib DELLA condenser above fresh snow
- `assets/stage-bedroom.webp` (`1499×1049`, `351.7 KiB`, 360,130 bytes) — Moody late-afternoon bedroom with smoked walnut platform bed, charcoal blanket, clay-taupe plaster and DELLA CloudAir indoor unit
- `assets/cta-closing.webp` (`1672×941`, `226.9 KiB`, 232,308 bytes) — Blue-hour dining-living space with recessed walnut shelving, localized warm pendant light, round oak table, and DELLA indoor unit
- Plus 6 clean dual-brand spec-table cutouts (`cmp-della-optima-12k.webp`, `cmp-della-optima-pro-12k.webp`, `cmp-della-optima-dual-18k.webp`, `cmp-mrcool-diy-12k.webp`, `cmp-mrcool-hyperheat-12k.webp`, `cmp-mrcool-dual-18k.webp`) and 9 verified DELLA SKU packshots + `rental-tools.webp`.

## Verified QA Summary (`2026-12-18`)
| Check | Result |
|---|---|
| Responsive Horizontal Overflow (`1440 / 1280 / 1024 / 768 / 390 / 360px`) | **Pass** — `scrollWidth === innerWidth` across all 6 widths (`0px` overflow) |
| Console & Runtime JS Errors | **Pass** — `0` console errors, `0` page errors |
| Visual Assets | **Pass** — `30 / 30` images decoded (`broken: []`), zero cross-page lifestyle photo reuse |
| External Link Hygiene | **Pass** — `34 / 34` external links carry `target="_blank" rel="noopener"`; FAQ #2 Advantage link bug removed |
| Google Ranking Principles & Dec 2026 QRG / AI Search | **Pass** — Full crawler-readable specs & verified prices in static HTML (removed 7-day self-destruct hide timer), `WebPage` + `FAQPage` JSON-LD (6 Q&As), candid `MRCOOL Edge` tab, 3-column DIY-vs-Pro ledger, and 4-topic Forum Buyer Debates module |
| Interactive Flows | **Pass** — 4-tab `Where They Actually Differ` visual stage, dual-control (`12K Everyday/Cold` × `DIY/Pro`) 3-col ledger, 3-tab Spec Sheet + jump filters, 9-card balanced 3×3 Cross-Reference Explorer + chips + `Reset filters`, 4-item Forum Q&A photo swap, deep links (`?match=cold&install=pro`) |
| No-JS Fallback | **Pass** — H1 opacity `1`, all 9 cards & all comparison tables readable, `0px` overflow |

## Shopify / PageFly Deployment Checklist
1. Upload the new `assets/*.webp` and `assets/*.woff2` files listed above to Shopify Files/CDN and map relative `assets/...` URLs (and `<meta property="og:image">`).
2. Embed the `<!-- DM:START Shopify section -->` to `<!-- DM:END Shopify section -->` block + `<style>` block (excluding outer `<!doctype>`/`<body>`).
3. Verify live `/products/{handle}.js` exact-variant (`data-variant-id` + `data-sku`) price & stock hydration on a `dellahome.com` draft theme preview before publishing.
4. Keep all warranty disclosures verbatim (`100-day registration`, original purchaser/address, labor excluded, Year 2+ part shipping on non-pro DELLA DIY installs, and MRCOOL Care continuous subscription requirement).
