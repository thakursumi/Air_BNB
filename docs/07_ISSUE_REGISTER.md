# 07 — Issue Register (Prioritized)

Every issue identified across codebase, asset, factual, security, accessibility, SEO, responsive, and visual audits is tracked below.

**Severity Scale:**
- **P0 — Critical:** Launch blocker, factual inaccuracy, invisible CTA, RCE/security risk, or broken build.
- **P1 — High:** Major UX, brand trust, accessibility, SEO, or visual quality defect.
- **P2 — Medium:** Polish, maintainability, technical debt, or conversion improvement.
- **P3 — Minor:** Cosmetic refinement or nice-to-have enhancement.

## Summary Counts *(Reconciled in Phase 12)*

| Priority | Total | Fully Fixed | Partially Fixed | Open |
| --- | :---: | :---: | :---: | :---: |
| **P0 — Critical** | 6 | 2 | 1 *(`ISS-004`)* | 3 *(`ISS-001`, `ISS-003`, `ISS-006`)* |
| **P1 — High** | 12 | 8 | 1 *(`ISS-012`)* | 3 *(`ISS-007`, `ISS-016`, `ISS-018`)* |
| **P2 — Medium** | 11 | 5 | 3 *(`ISS-022`, `ISS-026`, `ISS-029`)* | 3 *(`ISS-023`, `ISS-024`, `ISS-028`)* |
| **P3 — Minor** | 6 | 6 | 0 | 0 |
| **Total (Original 35)** | **35** | **21** | **5** | **9** |

*(In addition to the 35 original issues, 26 targeted QA defects found during Phases 06–12 were fixed and verified — see [docs/final-release/FINAL_ISSUE_RESOLUTION_REGISTER.md](file:///Users/sumitthakur/Documents/property25/Air_BNB/docs/final-release/FINAL_ISSUE_RESOLUTION_REGISTER.md).)*

---

## P0 — Critical (6)

| ID | Area | Issue | Evidence | Status | Target / Owner |
| --- | --- | --- | --- | --- | --- |
| **ISS-001** | Assets / Launch | **Zero owner-approved original property photographs** in repository; AI still lifes cannot represent real rooms for commercial launch. | `public/images/` & `docs/asset-manifest.md` (54 real photos live on Airbnb) | Open (Blocked on owner) | Phase 05 / Owner |
| **ISS-002** | Visual / Conversion | **Closing section CTAs invisible on light champagne background** (`#FFFBF6` on `#F4DED1` = `1.26:1` contrast). | `outputs/visual-checks/home-1440.png` & `components/homepage.tsx` | **Fixed (Phase 01)** | Switched to `.button-dark` & dark `.text-link` |
| **ISS-003** | Build / Runtime | **`npm run build` (Vinext) crashes on Node v20.20.2** (`node:fs/promises` missing `glob`); `package.json` requires `>=22.13.0`. | Baseline `npm run build` exited `1` (`npx next build` passes `0`) | Open | Phase 10 / Environment |
| **ISS-004** | Security | **37 `npm audit` vulnerabilities (4 critical: `next`, `react-server-dom-webpack`, `vite`, `cross-spawn`)**, incl. Image Optimization SVG RCE (`GHSA-2464-fhr4-w9xw`). | `npm audit --json` baseline | **Upgraded `next@16.5.3` (Phase 11)**; 3 dev/starter criticals remain | Upgraded `next` & `eslint-config-next` `16.3.4 → 16.5.3` (`37 → 36`, `critical: 4 → 3`); see `docs/67_DEPENDENCY_SECURITY_REPORT.md` |
| **ISS-005** | Data Integrity | **Live Airbnb factual drift:** site stated `6` guests, `4.96` / `79` reviews, `"timing not published"`, and backend Zod rejected `7–8` guests. Live listing shows **`8` guests**, **`4.98` / `98` reviews**, Top 5%, `2:00 pm / 10:00 am`. | Live Airbnb audit (25 Dec 2026) | **Fixed (Phase 01)** | Synced `lib/site-data.ts`, `homepage.tsx`, `site-header.tsx`, `the-stay/page.tsx`, `page.tsx`, `api/enquiries/route.ts` |
| **ISS-006** | Brand Trust | **Conflicting public info on Instagram:** 3 different phone numbers (`+91 9839433009`, `+91 751-8679136`, `+91 9451246627`) and `"Vinay Khand"` vs `"Patrakar Puram, Gomti Nagar"`. | `@manishreeresidency` live audit (25 Dec 2026) | Open | Owner immediate action |

---

## P1 — High (12)

| ID | Area | Issue | Evidence | Status | Target / Owner |
| --- | --- | --- | --- | --- | --- |
| **ISS-007** | Brand Assets | **Logo resolution too low (`100 × 100 px` PNG)** — visibly soft at Retina header/footer and social card (`150px`). | `sips` check + visual inspection | Open | Phase 05 / Owner |
| **ISS-008** | SEO / Social | **`public/social-card.svg` fails social unfurls** (SVG + relative `<image href>` unsupported by WhatsApp, X, Facebook, LinkedIn). | `public/social-card.svg` & `lib/page-metadata.ts` | **Fixed & Verified (Phase 10.5)** | Replaced with static `1200×630` JPEGs (`og-manishree.jpg`, `og-lucknow.jpg`) across `layout.tsx`, `page-metadata.ts`, and `/explore-lucknow` |
| **ISS-009** | Accessibility | **Multiple WCAG contrast failures:** `--terracotta` (`2.95:1` ivory / `2.57:1` champagne), `--olive` review band (`4.06:1` text / `2.61:1` eyebrow), placeholder `#aa9b8d` (`2.66:1`). | Node luminance script | **Fixed (Phase 01)** | `app/tokens.css` & `app/globals.css` — all pairs verified AA/AAA |
| **ISS-010** | Visual / A11y | **`living-photo` bright lamp behind white quote** & weak caption scrims on editorial/gallery images. | `home-1440.png` & `gallery-390.png` | **Fixed (Phase 01)** | Strengthened scrims + `hero-visual-seal` backdrop |
| **ISS-011** | Conversion | **Booking Bar discarded selected dates/guests** and stated dates aren't sent; live Airbnb confirmed `?check_in=&check_out=&adults=` pre-populates cleanly. | Live test (`2027-02-10` to `2027-02-12`, `adults=4`) + Phase 06 (`2027-02-15` to `2027-02-18`, `adults=4`) | **Fixed (Phase 01; unified Phase 06)** | Centralized in `lib/booking.ts` + `BookingProvider` + `/contact` enquiry prefill |
| **ISS-012** | Mobile UX / A11y | **Sub-10px unreadable micro-text & `11px` form inputs** (causes iOS Safari auto-zoom). | `app/globals.css` audit (136 rules `< 12px`, `4–9px` mobile captions) | **Partially Fixed (Phase 01)** | Inputs fixed to `16px` mobile; `4–9px` captions bumped; full `12px+` body sweep in Phase 02 |
| **ISS-013** | Architecture / CSS | **Unlayered CSS resets broke Tailwind v4 utilities** & shadcn variables (`--background`, `--primary`, etc.) were undefined. | `app/globals.css` lines 53–70 | **Fixed (Phase 01)** | Wrapped in `@layer base` + mapped in `app/tokens.css` |
| **ISS-014** | Security | **Missing HTTP security headers** (`nosniff`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `HSTS`) and unconfigured `turbopack.root`. | `next.config.ts` was empty | **Hardened & Verified (Phase 11)** | Added `Content-Security-Policy`, `COOP`, `poweredByHeader: false`, and ordered `Cache-Control` rules; live Vercel still requires redeploy |
| **ISS-015** | SEO / Domain | **Conflicting deployment targets & `SITE_URL` mismatch:** `lib/site-data.ts` points to `chatgpt.site`, live Vercel serves `airbnb-lime-one.vercel.app`. | `vercel.json` vs `.openai/hosting.json` | **Fixed & Verified (Phase 11)** | `SITE_URL` now reads `NEXT_PUBLIC_SITE_URL` defaulting to `https://airbnb-lime-one.vercel.app`; preview `robots.txt` disallows indexing |
| **ISS-016** | Backend / Ops | **Enquiry email delivery unconfigured** (`RESEND_API_KEY`, `ENQUIRY_TO_EMAIL`, `ENQUIRY_FROM_EMAIL` absent → returns HTTP `503`). | Local env check + `app/api/enquiries/route.ts` | Open (graceful fallback works) | Phase 09 / Owner |
| **ISS-017** | Mobile Hero | **Mobile hero image stacks above headline, pushing both CTAs below `844px` fold.** | Live `airbnb-lime-one.vercel.app` mobile check | **Fixed & Verified (Phase 02)** | Full-bleed responsive `<CinematicHero />` keeps both CTAs above the fold on `360`–`1920px` |
| **ISS-018** | Listing Quality | **Airbnb top-5 collage repeats 3 similar sofa angles**; internal mismatch (`2 floor mattresses` widget vs `4 extra beds` description); `Sun Room`/`Sky Room` missing on Airbnb. | Live Airbnb audit (25 Dec 2026) | Open | Owner listing polish |

---

## P2 — Medium (11)

| ID | Area | Issue | Evidence | Status | Target / Owner |
| --- | --- | --- | --- | --- | --- |
| **ISS-019** | A11y / Forms | **Live Booking Bar missing `id`/`name` attributes** (3 browser devtools issues) + invalid-range validation bypassed on scripted submit. | Live Chrome audit on `/` | **Fixed & Verified (Phase 01)** | Added `id`, `name`, `<form noValidate>` + `FormData` validation & single-date alert in `booking-bar.tsx` |
| **ISS-020** | Hydration | **`todayLocal()` called directly during render** in `BookingBar` and `EnquiryForm` (UTC vs IST mismatch risk 00:00–05:30 IST). | `components/booking-bar.tsx`, `enquiry-form.tsx` | **Fixed (Phase 01)** | Migrated to `useSyncExternalStore` |
| **ISS-021** | Routing / UX | **No custom branded `404` page** (`/_not-found` used raw Next.js default) + Tailwind v4 `text-[var(--text-*)]` ambiguity shrunk 404 `<h1>` to 16px. | `app/` tree audit + local QA | **Fixed & Verified (Phase 01)** | Created `app/not-found.tsx` & updated `components/system/*` to `text-[length:var(--text-*)]` |
| **ISS-022** | Repo Hygiene | **`.gitignore` missed `.env*`, `.dev.vars`, `.sites-runtime/`, `.vinext/`, `outputs/`;** runtime artifacts & tarball committed in git history. | `git log` + `.gitignore` | **Partially Fixed (Phase 01)** | `.gitignore` updated; untracking committed runtime files awaits owner approval |
| **ISS-023** | Bloat / Maint. | **60 of 61 `components/ui/*` files & ~18 npm deps unused** from starter template. | Static import scan | Open | Phase 10 (after confirming unused starter removal) |
| **ISS-024** | Runtime | **Next.js 16 warns Edge Runtime is deprecated** on `/api/enquiries`; also in-memory rate limit resets across isolates. | `next build` output | Open | Phase 10 (after deployment target decision) |
| **ISS-025** | Gallery UX | **4 of 7 filter tabs empty** (`Bedrooms`, `Living Room`, `Kitchen`, `Courtyard`) + no pinch-to-zoom lightbox. | `gallery-1440.png` & `gallery-grid.tsx` | **Fixed & Verified (Phase 05)** | Smart populated-only filter rail, URL deep-linking, native React 19 fullscreen lightbox (zoom/pinch/pan/thumbnails/fullscreen/preload/retry), 7-stop Photo Tour (`54` Airbnb count), centralized `lib/media-library.ts` |
| **ISS-026** | Navigation | **Duplicate nav links** (`/the-stay` + `/the-stay#spaces`) & mobile drawer didn't reset on route change without effect. | `components/site-header.tsx` | **Partially Fixed (Phase 02)** | Phase 02 keeps requested 6 links with accurate `hashchange` active-state underline + Radix `Sheet` mobile drawer (consider consolidating in Phase 11 only if owner prefers 5 links) |
| **ISS-027** | Booking UX | **Native `<input type="date">` & `<select>`** lack luxury calendar/night-count UX. | `components/booking-bar.tsx` | **Fixed & Verified (Phase 02; unified Phase 06)** | Shared `BookingDateRangePicker` (`startMonth`, dynamic `aria-label`), `BookingGuestSelector`, `BookingSummary`, single `<MobileBookingBar />`, and `<MobileBookingDrawer />` |
| **ISS-028** | Legal / Launch | **Internal `"For the owner:"` banner visible on `/terms`** + DPDP Act review pending on `/privacy`. | `app/terms/page.tsx`, `app/privacy/page.tsx` | Open | Phase 12 / Owner |
| **ISS-029** | Content / Conversion | **No approved verbatim guest quotes, bed-size specs, or grouped 71-amenity matrix**; `home-ritual-section` duplicates gallery imagery. | Live Airbnb vs `lib/site-data.ts` | **Architecture & Matrices Fixed (Phases 03–07)** | `lib/trust.ts` + `GuestReviewCard` + conditional `ReviewsExplorerDialog` + derived `57/5/3` (`65` items / `11` groups) + `/our-story` host profile complete; owner-approved quotes, host portrait & bed widths remain open |

---

## P3 — Minor (6)

| ID | Area | Issue | Evidence | Status | Target / Owner |
| --- | --- | --- | --- | --- | --- |
| **ISS-030** | Docs | **`README.md` line 39 contradicted `docs/asset-manifest.md`** (called logo a typographic fallback). | `README.md` vs `docs/asset-manifest.md` | **Fixed (Phase 01)** | Updated `README.md` |
| **ISS-031** | API Hardening | **Resend `fetch` lacked timeout & origin check ignored `x-forwarded-host` behind proxies.** | `app/api/enquiries/route.ts` | **Fixed (Phase 01)** | Added `AbortSignal.timeout(10000)` + forwarded host check |
| **ISS-032** | Visual Polish | **Hero displays `"01 — 05"` slider index** even though only 1 hero image exists. | Live mobile + desktop hero | **Fixed & Verified (Phase 02)** | Removed fake slider chrome; real slider activates only when `HERO_PROPERTY_SLIDES.length >= 2` |
| **ISS-033** | Visual Polish | **`/contact` middle icon uses plain text `↗`** while left/right use Lucide icons. | `contact-1440.png` & `app/contact/page.tsx` | **Fixed & Verified (Phase 09)** | Replaced with crisp circular Lucide `ArrowUpRight`, `MapPin`, `Camera` icons |
| **ISS-034** | Build / DX | **Stale `.next/types/validator.ts` fails `tsc` after adding new route** until `next build` / `next typegen` regenerates it. | `task-126` caught `TS2305` before rebuild | **Fixed & Verified (Phase 11)** | Added `"typecheck": "next typegen && tsc --noEmit"` to `package.json` |
| **ISS-035** | Perf / Assets | **`linen-mood.jpg` is 425 KB JPEG** (heavier than WebP equivalents) & `bara-imambara.jpg` is 389 KB panorama; Vercel `/` `<title>` lacked template suffix (cache/older commit). | `ls -lh` + live Vercel check | **Fixed & Verified (Phases 10.5 & 11)** | 34 media records optimized (`-74.9%`, thumbs 651 KB, `srcSet` on `/` + thumbs in `HomeLucknow`), root `/` `<title>` fixed with `title.absolute` |

---

*Note: Carbon monoxide alarm is listed as unavailable on Airbnb — not a website bug, flagged as an owner hospitality/safety note in `docs/02_MARKET_BENCHMARKING.md`. Also note `outputs/manishree-residency.tar.gz` and unused `examples/d1/` remain untouched per safety rules.*

---

## Phase 06 Additional QA Defects Resolved (Outside Original 35)

- **Duplicate mobile sticky bar removed from `/the-stay`** (`<StayMobileBar />` unmounted; superseded by single global `<MobileBookingBar />`).
- **Mobile sticky bar breakpoint at `1024px`** aligned from `max-width: 1079px` to `max-width: 1023px` (+ `330px` sticky aside at `1024–1120px`).
- **`MobileBookingDrawer` `Escape` focus return** wired via `lastDrawerTriggerRef` + Radix `onCloseAutoFocus` (skipping when navigating to `/contact`).
- **Past-month navigation arrow** disabled on current month via `startMonth={minDate}`.
- **Date trigger accessible label** updated dynamically to announce selected dates and night count.

---

## Phase 07 Additional QA Defects Resolved (Outside Original 35)

- **`/our-story` dark-section host contrast bug** fixed (`.story-host-stats`, caretaker note & limitations note now render `--mr-peach-soft` / `--mr-cream` on `--mr-espresso`).
- **`HomeAmenities` `7+1` tab wrap at `1440×900`** fixed via tightened padding/gap so all 8 WAI-ARIA keyboard tabs sit on one row.
- **`StayAmenities` mobile Sheet description** aligned verbatim with desktop Dialog (`"65 documented items across 11 groups (summarized from 71 listed on Airbnb, verified 25 December 2026)."`).

---

## Phase 08 Additional QA Defects Resolved (Outside Original 35)

- **`/explore-lucknow` hero link contrast** fixed (`OPEN DESTINATION MAP ↓` uses `--mr-peach-soft` via `.dest-hero-actions .home-text-link`).
- **`/explore-lucknow` `+20px` overflow at `360×800`** fixed (`Patrakar Puram on Google Maps` + mobile wrap rule).
- **Mobile sticky bar `360px` truncation** resolved (`"Entire stay · 8 guests"` renders on one line with zero ellipsis).

---

## Phase 09 Additional Improvements & QA Notes

- **Enquiry API hardened** (`lib/enquiry.ts` + `app/api/enquiries/route.ts`): strict Zod `.strict()`, IST date checks, paired-date checks, CRLF/XSS escaping, HTML+text email templates, `MR-YYMMDD-XXXXXX` reference IDs, `2-min` duplicate guard, optional guest ack (`ENQUIRY_SEND_ACK`), zero-PII logs.
- **Privacy & Terms synchronized** with Phase 06 `sessionStorage` draft (`mr-booking-draft-v1`), Phase 08 click-to-load Google Maps, and `25 December 2026` dates (`ISS-028` owner sign-off banner retained intentionally).
- **Minor P3 note:** Mobile 2-column footer wraps `Public area on Google Maps` onto 2 lines (`↗` right-aligned) — readable, queued for Phase 10/11 polish.

---

## Phase 10 Responsive & Accessibility Fixes Resolved (`R10-01`–`R10-10`)

- **`320×640` `/` overflow fixed** (wrapped `.home-cta-*` at `≤ 640px` + contained `.amenity-tabs` / `.home-amenities` — cleared header `[≡]`, `MobileBookingBar`, and Nav Drawer clipping).
- **`Skip to content` Tab Stop #1** (moved above `<SiteHeader />` in `app/layout.tsx`).
- **Contact & Footer legacy `10px` micro-text bumped** to `11–13.5px`; consent checkbox bumped to `18×18px`; header mobile subline `9px` → `10px`.
- **`.trust-search-field:focus-within`** visible `2px` focus ring added.
- **`1024×768` `PropertyHighlights`** shifted breakpoint to `1023px` (balanced 5-column single row).
- **`SiteFooter` mobile `Google Maps ↗`** switched to `display: inline` (arrow no longer detaches).
## Phase 10.5 & Phase 11 Additional Defects Resolved

- **Gallery masonry orphan row gaps** resolved via exact 3-column rhythm (`21` + `1` full-width `Bara Imambara` panorama + `12` = `34`).
- **`/explore-lucknow` `Bara-imambara.jpg` metadata mismatch** corrected (`2938×973`, `File:Bara-imambara.jpg`).
- **All 4 `axe-core` WCAG 2.2 AA violations cleared** (`HomeIntro` `<dl>` → `<ul>`, `.space-bento-num` → `--mr-terracotta-deep`, `.gal-filter-btn small` opacity removed) — Lighthouse Accessibility **`93 → 100`** on desktop & mobile.
- **Branded React error boundaries added** (`app/error.tsx` & `app/global-error.tsx`).
- **Structured data upgraded** to `@graph` (`Organization` + `WebSite` + `LodgingBusiness`) + `BreadcrumbList` across all 7 inner routes.
- **Cache-Control header precedence** corrected so `/images/thumbs/:path*` serves `max-age=604800`.
- **Root `/` `next` `title.template` omission fixed** (`title.absolute` = 49 chars).
- **Mobile `< 360px` `MobileBookingBar`** compact padding/gap rules added in `app/phase04-stay.css`.


---

## Phase 12 Final Audit Fixes Resolved

- **`ScrollReveal` fast-jump visibility fix** (`components/motion/scroll-reveal.tsx`): revealed sections when `entry.boundingClientRect.top < window.innerHeight` and added a passive scroll listener fallback that disconnects on reveal, eliminating invisible `opacity: 0` bands when jumping directly to bottom or anchor links (`home-1440.png` verified `hiddenReveals: 0` across all 8 routes).
- **JSON-LD script escaping hardened** (`app/layout.tsx`, `components/system/breadcrumb-json-ld.tsx`): escaped `<` as `\u003c` inside `JSON.stringify(...)` payloads.
- **`docs/55_AI_IMAGE_GENERATION_REGISTER.md` heading count** corrected (`11 → 12` rejected Wikimedia candidates).
