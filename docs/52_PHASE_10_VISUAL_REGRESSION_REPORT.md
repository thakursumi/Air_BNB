# 52 — Phase 10 Visual Regression & Functional Verification Report

**Date:** 25 December 2026
**Environment:** Local Next.js 16.3.4 production build (`npx next start -p 3100 -H 127.0.0.1`) · Chromium MCP emulation

## 1. Automated Verification Results
- `node scripts/test-booking.mjs`: **7/7 PASS**
- `node scripts/test-trust.mjs`: **5/5 PASS**
- `node scripts/test-destinations.mjs`: **5/5 PASS**
- `node scripts/test-enquiry.mjs`: **5/5 PASS**
- `npm run lint`: **PASS** (`0` errors, `0` warnings)
- `npx next build`: **PASS** (`1101ms` compile, `2.8s` TS post-fix, `12/12` static + dynamic `/api/enquiries`; expected Edge Runtime deprecation warning only)
- `npx tsc --noEmit`: **PASS** (`0` errors)

## 2. Live Multi-Viewport Verification (Initial Sweep + 2-Item Re-Check)
- **`320×640` `/`:** Initial sweep caught overflow (`+46px` clipping header `[≡]`, `MobileBookingBar` `BOOK YOUR S`, Nav Drawer). **Fixed & re-verified PASS** — full-page flush edge-to-edge, complete `BOOK YOUR STAY`, full open Nav Drawer (`Escape` closes & restores focus).
- **`320×640` `/contact` & `SiteFooter`:** **PASS** — clean header, zero clipping, `Google Maps ↗` arrow inline immediately after text.
- **`390×844` `/the-stay`:** **PASS** — header, hero, carousel, sticky subnav, and single `MobileBookingBar` cleanly layered.
- **`844×390` `/` landscape:** **PASS** — transparent→solid header, side-by-side CTAs accessible beneath fixed header, `MobileBookingBar` hidden.
- **`1024×768` `/`:** **PASS** — `PropertyHighlights` now renders as a **single balanced 5-column row** (no `3+2` wrap); `MobileBookingBar` hidden.
- **`1440×900` `/` Skip Link:** Initial sweep caught Tab Stop #9 instead of #1. **Fixed & re-verified PASS** — Tab Stop #1 focuses visible `Skip to content`, `Enter` moves focus to `#main-content`.
- **`1440×900` `/contact`:** **PASS** — upgraded `11–13.5px` body/labels + `18px` checkbox legible and aligned. *(Minor polish: `Check out` sits alone in row 4 col 1.)*
- **`2560×1440` `/`:** **PASS** — full-bleed bands with centered max-width content.
- **`/nonexistent-route-qa`:** **PASS** — branded HTTP `404` page (*"This room isn't here."*).
- **Console & Network:** `0` errors, `0` warnings, `0` hydration issues, `0` unexpected HTTP `>= 400` on all valid routes.

## 3. Tooling Limitations (Honestly Reported)
- `chrome_devtools/evaluate_script`, `get_css_styles`, `axe-core`, `playwright`, and `lighthouse` CLI were unavailable/blocked.
- Real iPhone/Android devices, Safari, Firefox, Edge, VoiceOver/NVDA, and OS `prefers-reduced-motion` toggle were **Not Tested**.
