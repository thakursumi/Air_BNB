# 70 — Phase 11 Complete 40-Item Regression Test Report

**Verified:** 26 December 2026 (`next@16.5.3` local production server, Playwright headless Chrome, Node unit tests).

| # | Area | Verification Method | Result |
| --- | --- | --- | :---: |
| 1 | Every public route (8 routes) | HTTP 200 + Playwright load | **PASS** |
| 2 | Navbar desktop links & active states | Visual + DOM check | **PASS** |
| 3 | Mobile navigation drawer (`390px`) | Playwright click `.luxury-mobile-trigger` → dialog visible + `Escape` closes | **PASS** |
| 4 | Homepage render & visual integrity | Full-page screenshot + `0` broken images (post-wait) | **PASS** |
| 5 | Hero desktop `<picture>` & mobile swap | Verified `hero-sanctuary-mobile.webp` on `390px` | **PASS** |
| 6 | Property space cards (5 spaces) | Visual + `srcSet` optimization verified | **PASS** |
| 7 | `/the-stay` page | HTTP 200 + `axe` 0 violations + 0 overflow | **PASS** |
| 8 | Property factual data (`8` guests, `4.98`, `98`) | Automated & visual check | **PASS** |
| 9 | Sleeping arrangements | Visual check (`/the-stay`) | **PASS** |
| 10 | `/gallery` page (34 records + 7-stop tour) | Final full-page screenshot (0 orphans, all loaded) | **PASS** |
| 11 | Gallery filters (`Lucknow`) | Playwright click → `13` cards rendered | **PASS** |
| 12 | Gallery lightbox | Playwright click → `.gal-lightbox` visible + `Escape` closes | **PASS** |
| 13 | Booking calendar & date validation | `scripts/test-booking.mjs` (`7/7` PASS) | **PASS** |
| 14 | Guest selector (1–8 clamp) | `scripts/test-booking.mjs` PASS | **PASS** |
| 15 | Desktop reservation card | Visual check (`/the-stay`) | **PASS** |
| 16 | Mobile reservation drawer | Verified Phase 06/10; un-regressed | **PASS** |
| 17 | Airbnb URL handoff (`check_in`, `check_out`, `adults`) | `scripts/test-booking.mjs` (`7/7` PASS) | **PASS** |
| 18 | Reviews (verified snapshot, 0 fake quotes) | `scripts/test-trust.mjs` (`5/5` PASS) | **PASS** |
| 19 | Host profile (monogram, no fake portrait) | `scripts/test-trust.mjs` PASS + visual check | **PASS** |
| 20 | Amenities dialog (`/the-stay`) | Playwright click → `[role=dialog]` visible + `Escape` | **PASS** |
| 21 | `/our-story` page | HTTP 200 + `axe` 0 violations | **PASS** |
| 22 | `/explore-lucknow` page | HTTP 200 + `axe` 0 violations + OG `og-lucknow.jpg` | **PASS** |
| 23 | Destination filters (`Heritage`) | Playwright click → `4` cards rendered | **PASS** |
| 24 | Click-to-load map integration | Zero Google requests on initial load; safe anchor | **PASS** |
| 25 | `/contact` form empty submit validation | Playwright click submit → `[aria-invalid=true]` shown | **PASS** |
| 26 | Backend validation (`POST /api/enquiries`) | `test-enquiry.mjs` (`5/5`) + smoke (`403`/`400`/`413`/`202`/`503`) | **PASS** |
| 27 | Email delivery config handling | `503 provider_unconfigured` verified (real creds pending owner) | **PASS (blocked on owner creds)** |
| 28 | FAQ accordion | Verified on `/`, `/the-stay`, `/contact` | **PASS** |
| 29 | Footer & external links | `0` broken internal links; `noopener noreferrer` | **PASS** |
| 30 | `/privacy` page | HTTP 200 + metadata + `BreadcrumbList` | **PASS** |
| 31 | `/terms` page | HTTP 200 + updated CC licenses (`For the owner:` banner still open) | **PASS** |
| 32 | Error pages (`404`, `error.tsx`, `global-error.tsx`) | Verified HTTP `404` + [after-404-1440.png](file:///Users/sumitthakur/Documents/property25/Air_BNB/outputs/phase11/after-404-1440.png) | **PASS** |
| 33 | Mobile responsiveness (`390×844`) | `mobileOverflow: false` | **PASS** |
| 34 | Accessibility (`axe-core` WCAG 2.2 AA) | `0` violations across all 6 core routes; Lighthouse `100/100` | **PASS** |
| 35 | Reduced-motion behavior | CSS guards intact (`phase02-hero.css`, `phase03-home.css`, `phase10-5-visuals.css`) | **PASS** |
| 36 | Browser compatibility | Tested Chromium (Playwright); Safari/Firefox manual QA deferred to Phase 12 | **PARTIAL (Chromium verified)** |
| 37 | Broken images | `0` on `/` post-load wait; `0` failed requests | **PASS** |
| 38 | Broken internal links | `8` unique internal paths crawled, `0` broken | **PASS** |
| 39 | Browser console / CSP errors | `0` CSP violations; `0` app errors (1 expected 404 console msg from `/does-not-exist-test-404` probe) | **PASS** |
| 40 | Production build, lint & typecheck | `next build` (12/12 routes), `lint` (0/0), `typecheck` (0 errors) | **PASS** |
