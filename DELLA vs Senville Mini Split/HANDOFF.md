# DELLA vs Senville Mini Split — handoff

Page: `della-vs-senville-mini-split.html` (self-contained CSS/JS; not in `_system/sync.py`). Working copy and research docs live in `Desktop/DELLA vs Senville Mini Split/`.

## Layout (v2, 2026-11-26)
1. Hero — H1 + one sentence (no entrance animation on H1 or hero image). Since 2026-12-04 the hero is short (desktop `clamp(360px,27vw,440px)`, phones 3:2) so the four verdict cards below it sit in the first screen; the verdict H2 and cards have no `.reveal` (first-screen content is never hidden first).
2. Sub-nav — Key Differences · Install & Warranty · Match Senville · Buyer Q&A · FAQs.
3. **Where They Actually Differ** — four verdict cards (DIY → DELLA, everyday 12K → LETO for cooling / Vario for heating, sub-zero → same HSPF2, quietest → Senville), each a link: DIY opens the install section in DIY mode; the others switch the board to their matchup and flash the row that decides it (`data-goto-tab` / `data-goto-row`). Then one head-to-head board with a matchup switch named by use (Everyday 12K / Sub-zero 12K / Multi-Zone). Lead side = navy bar + check. On phones the two model names pin under the sub-nav while the rows scroll (`.tt-pin`, built by JS from the head).
4. **Installation Path & Warranty** — one switch (I'll install it / Licensed HVAC pro); the model pair follows the matchup chosen above. One shared table (`.ledger`, same reading pattern as the board: DELLA · label · Senville), notes underneath. Navy panel: Rental Install Kit (DIY) or Find a Partner Installer (pro).
5. **Match Your Senville Pick to DELLA** — tier list + capacity chips (chips with no results are disabled; pressing the active chip again resets it). Product photos are the official dellahome.com featured images with the backdrop removed (`assets/product-*.webp`, alpha-only edge flood fill, product pixels untouched). Phones: stacked tier list, wrapped chips, compact product rows (no carousel). Live Shopify price/stock on dellahome.com.
6. Forum Q&A accordion → Trust → FAQ (FAQPage JSON-LD) → CTA → phone buy bar ("From $X" = lowest visible in-stock price, or the matching price for one system).

Deep links: `#winter`, `?match=cold|multi|shop|everyday`, `?install=pro`. Tracking: the page defines `window.dellaTrack` itself (2026-12-04) — `gtag('event', …, { send_to: 'G-YZXTKTMN5V' })` on dellahome.com, where PageFly configures that ID in the `pagefly` group, else `dataLayer`. Events (`dvs_verdict`, `dvs_matchup`, `dvs_install_path`, `dvs_filter_group`, `dvs_filter_cap`, `dvs_jump_to_matches`).

## Facts verified 2026-11-26, with Vario and DIY corrections 2026-12-22
- Vario 12K 230V uses [AHRI 217568616](https://dellahome.com/cdn/shop/files/TL-12K2VB-23S-I_O.pdf?v=5751600272356784274). Keep the original product handle despite the 23 in its name.
- AURA −22°F matches only Optima Pro 12K. The −13°F Optima is a separate alternative. HSPF2 measures seasonal efficiency.
- DELLA (product `.js` + PDP spec tables + /pages/warranty-policy): Vario 12K 20 SEER2 / 9.5 HSPF2 / −4°F / 28 dBA / 16.4 ft line set; Optima Pro 12K 25 / 10.5 / −22°F / 30 dB mute; Optima CloudAir 12K 24 / 10 / −13°F; Motto 115V 20 / 8.5 / 5°F, R-32, 16 ft; Vario Tri 28K −13°F. Lifetime parts incl. compressor for registered DIY **and** pro installs (100 days); rental-kit installs add a video link; after year 1 the owner pays part shipping. Rental kit: $100 (7-day) / $150 (15-day) + $300 refundable deposit.
- Indoor noise, from DELLA manuals (spec tables): Vario 12K 230V 28–45 dBA; Optima CloudAir 12K (115V and 230V) 30–46 dBA; Optima Pro CloudAir 12K 30–46 dBA, 9K 26–42 dBA (PDP: "26 dB"); Motto 12K 27 dBA (PDP). CloudAir = "soft, indirect airflow … reducing harsh direct drafts" (PDP). At 12K Senville still lists lower minimums, so the quiet verdict stays Senville.
- Senville (senville.com product, warranty-registration, help center): LETO 230V 21.3 SEER2 / **9.1** HSPF2 (110V 21.2 / 8.7), 5°F, min 22.5 dB (110V 17.5 dB), 5/5 warranty, Alexa USB kit included, Wi-Fi kit sold separately; AURA 12K 25.4 / 10.5, −22°F, 24 dB, AHRI + ENERGY STAR, 5 parts / 10 compressor; multi-zone AURA 2–6 zones, max 48K BTU. [Partial DIY is allowed](https://help.senville.com/support/solutions/articles/151000214047) with a licensed HVAC technician required for testing, evacuation and startup. Senville does not name its manufacturer (Midea is forum lore only). No base pan heater claim on either brand (not stated officially).
- Old Optima 12K handle `optima-series-12000-btu-seer2-24-…` is 404; card now points to `della-optima-cloudair-series-12000-btu-24-seer2-ultra-heat-mini-split-ac-up-to-550-sq-ft`.
- Senville prices seen 2026-11-26 (not on the page): LETO 12K 230V $869.99 (out of stock), 110V $799.99, AURA 12K $1,399.99, AURA Dual 18K $2,099.99.

## Before PageFly
Upload `assets/*` to Shopify Files and swap the relative URLs (and `og:image`). Re-check live prices on a dellahome.com preview.
