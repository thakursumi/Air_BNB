# Final Regression Test Report — Manishree Residency

**Audit Date:** 26 December 2026  
**Build Under Test:** `next@16.5.3` production build (`npx next build`, `12/12` static routes, `752 ms`), local `next start` on Node `v20.20.2`, Playwright `chromium-1255`.

---

## 1. Automated Build, Type, Lint & Unit Checks

| Suite | Result | Details |
| --- | :---: | --- |
| `npm run typecheck` (`next typegen && tsc --noEmit`) | **PASS** | `0` errors |
| `npm run lint` (`eslint .`) | **PASS** | `0` errors, `0` warnings |
| `npx next build` (`vercel.json` target) | **PASS** | `12/12` static routes (`752 ms`); Edge Runtime deprecation warning (`ISS-024`) |
| `npm run build` (Vinext Cloudflare target) | **FAIL** *(known `ISS-003`)* | Crashes on Node `v20.20.2` (`node:fs/promises` missing `glob`; requires Node `>=22.13`) |
| `scripts/test-booking.mjs` | **PASS** | `7/7` tests |
| `scripts/test-destinations.mjs` | **PASS** | `5/5` tests |
| `scripts/test-enquiry.mjs` | **PASS** | `5/5` tests |
| `scripts/test-trust.mjs` | **PASS** | `5/5` tests |

## 2. Full End-to-End Feature Matrix (Phase 12 Independent Run)

| # | Feature / Journey | Status | Evidence |
| --- | --- | :---: | --- |
| 1 | All 8 public routes HTTP `200` | **PASS** | `phase12-verification.json` |
| 2 | Custom branded `404` route | **PASS** | HTTP `404`, `404-1440.png` |
| 3 | Navbar desktop/tablet/mobile & hash active state | **PASS** | `0` header overflow `320–2560px`, `mobile-menu-390.png` |
| 4 | Homepage hero & above-the-fold CTAs | **PASS** | `home-{390,768,1440,1920}.png` |
| 5 | `ScrollReveal` fast-jump visibility | **FIXED AND VERIFIED** | `hiddenReveals: 0` across all 8 routes |
| 6 | Property cards & 5-space whole-home framing | **PASS** | `home-1440.png`, `the-stay-1440.png` |
| 7 | Gallery 34-card grid, filters & Photo Tour | **PASS** | `34 → 13` Lucknow filter, zero orphan rows |
| 8 | Gallery lightbox (`ArrowRight`, zoom, `Escape`) | **PASS** | `gallery-lightbox-1440.png`, `lbClosed: true` |
| 9 | Booking calendar, past-date lock & nights pill | **PASS** | `prevMonthDisabled: true`, `11–14 Feb 2027 · 3 nights` |
| 10 | Guest selector (`1–8`) & `sessionStorage` persistence | **PASS** | `guest-selector-1440.png`, persisted on `/the-stay` |
| 11 | Mobile sticky bar & reservation drawer (`Escape` restore) | **PASS** | `reservation-drawer-390.png`, `focusRestored: true` |
| 12 | Airbnb outbound handoff URL params | **PASS** | `?check_in=2027-02-11&check_out=2027-02-14&adults=2` |
| 13 | Reviews & rating transparency | **PASS** | `4.98 / 98`, manual date shown, zero fake quotes |
| 14 | Amenities dialog (`65` items / `11` groups) & tabs | **PASS** | `amenities-dialog-1440.png`, `ArrowRight` tab switch |
| 15 | Host profile & Our Story monograph | **PASS** | `our-story-1440.png`, `our-story-390.png` |
| 16 | Explore Lucknow filters (`19 → 4` Heritage) | **PASS** | `lucknowFilter: { destBefore: 19, destAfter: 4 }` |
| 17 | Click-to-load Google Maps privacy embed | **PASS** | `iframeBefore: 0 → iframeAfter: 1` |
| 18 | Contact client validation & `role="alert"` | **PASS** | `contact-validation-1440.png` (`4` invalid fields) |
| 19 | Contact live email delivery (Resend) | **BLOCKED** | Unset creds → honest HTTP `503` (`ISS-016`) |
| 20 | FAQ accordion toggle & ARIA state | **PASS** | `aria-expanded` `true → false` |
| 21 | Footer, Privacy Policy & Website Terms | **PASS** | Legal draft banner intentionally live (`ISS-028`) |
| 22 | Responsive matrix (`17` widths `/` + `35` inner checks) | **PASS** | `0` horizontal overflows |
| 23 | Broken images (`110` rendered `<img>`) & alt text | **PASS** | `0` broken, `0` missing `alt` |
| 24 | Console errors & CSP violations | **PASS** | `0` console errors, `0` CSP violations |
| 25 | `prefers-reduced-motion: reduce` | **PASS** | Hero `<h1>` immediately `opacity: 1` |
| 26 | Safari / Firefox / Edge / physical devices | **NOT VERIFIED** | Only Chromium installed for Playwright; Chrome 159 for LH |
| 27 | Live Vercel production URL (`airbnb-lime-one.vercel.app`) | **BLOCKED / STALE** | Still serves pre-Phase-01 build until authorized release |
