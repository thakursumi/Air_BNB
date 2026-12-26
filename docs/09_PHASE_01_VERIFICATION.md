# 09 — Phase 01 Verification Report

**Verification Date:** 25 December 2026
**Environment:** macOS · Node `v20.20.2` · npm `10.8.2` · Next.js `16.3.4` (Turbopack) · Local server `http://127.0.0.1:3100`
**Tools Unavailable in Environment:** `lighthouse`, `chrome`/`chromium` CLI, `playwright`, and Chrome DevTools `evaluate_script` (user deny rule) / `get_css_styles` (MCP error `d.intersection is not a function`). All unmeasured items are explicitly marked **Not Measured** below.

---

## 1. Automated Build, Lint & Type-Check Results

| Check | Command | Exit Code | Result / Exact Notes |
| --- | --- | --- | --- |
| **ESLint** (post-change) | `npm run lint` | `0` | **PASS** — Zero errors, zero warnings |
| **Production Build (Next.js / Vercel)** | `npx next build` | `0` | **PASS** — Compiled in `1148ms`, TypeScript `3.3s`, `12/12` static pages + dynamic `/api/enquiries` generated. `turbopack.root` warning resolved. Expected Next.js 16 warning remains: `Edge Runtime is deprecated` on `/api/enquiries`. |
| **TypeScript** (post-build typegen) | `npx tsc --noEmit` | `0` | **PASS** — Zero type errors |
| **Production Build (Vinext / Cloudflare)** | `npm run build` | `1` | **FAIL (Baseline / Env Mismatch)** — `SyntaxError: The requested module 'node:fs/promises' does not provide an export named 'glob'`. `package.json` requires Node `>=22.13.0`; local env runs `v20.20.2`. |
| **Automated Unit / E2E Tests** | None configured in `package.json` | — | **Not Present** — Planned in Phase 10/12 |
| **Lighthouse / Core Web Vitals** | CLI unavailable | — | **Not Measured** — Install/run in CI or Chrome UI during Phase 11 |
| **Dependency Security Audit** | `npm audit --json` | — | **37 vulnerabilities baseline:** `4 critical` (`next`, `react-server-dom-webpack`, `vite`, `cross-spawn`), `14 high`, `18 moderate`, `1 low`. Image Optimization SVG RCE/SSRF mitigated in `next.config.ts` (`unoptimized: true`, `dangerouslyAllowSVG: false`). Upgrades scheduled for Phase 10. |

---

## 2. WCAG 2.1 Color Contrast Verification (Computed Programmatically via Node)

| Token Pair | Pre-Phase-01 | Post-Phase-01 | WCAG Result |
| --- | --- | --- | --- |
| Primary ink on ivory | `13.38:1` | **`14.11:1`** | AAA PASS |
| Primary ink on cream | — | **`15.45:1`** | AAA PASS |
| Primary ink on champagne | — | **`11.88:1`** | AAA PASS |
| Secondary ink on ivory / champagne | `5.44:1` / `4.74:1` | **`7.41:1` / `6.24:1`** | AAA / AA PASS |
| Muted ink (`--taupe`) on ivory / champagne | `5.69:1` / `4.96:1` | **`6.45:1` / `5.43:1`** | AA PASS |
| Display italic `--terracotta` on ivory / cream / champagne | **`2.95:1` FAIL** / `3.23:1` / **`2.57:1` FAIL** | **`4.79:1` / `5.25:1` / `4.04:1`** | AA / AA / AA-Large PASS |
| Interactive `--terracotta-deep` on ivory / cream / champagne | `4.99:1` / `5.47:1` / `4.35:1` | **`6.10:1` / `6.68:1` / `5.13:1`** | AA PASS |
| Cream button text on `--terracotta-deep` | `5.43:1` | **`6.63:1`** | AA PASS |
| Closing section primary CTA (on champagne) | **`1.26:1` FAIL** (invisible cream!) | **Dark espresso `#2C1F1B` button** | **PASS (visually verified)** |
| Olive review band text / eyebrow | `4.06:1` / **`2.61:1` FAIL** | **`6.94:1` / `5.73:1`** | AA PASS |
| Form placeholder text on paper | **`2.66:1` FAIL** | **`5.49:1`** | AA PASS |
| Semantic Success / Error / Warning | Undefined | **`7.05:1` / `7.35:1` / `6.11:1`** | AAA / AAA / AA PASS |

---

## 3. Live Browser Visual, Functional & Console Verification

Performed via Chrome DevTools subagent against `http://127.0.0.1:3100` (initial full sweep + targeted re-verification after final rebuild).

### Routes & Network Integrity (`1440 × 900`)

| Route | HTTP | Console / Hydration Errors | Asset Requests | Status |
| --- | --- | --- | --- | --- |
| `/` | `200` | **0** *(re-verified: `<no console messages found>`)* | 6/6 images `200`, visually crisp | **PASS** |
| `/the-stay` | `200` | **0** *(re-verified: `<no console messages found>`)* | `manishree-logo.png`, `travel-journal.webp` `304`, crisp | **PASS** |
| `/gallery` | `200` | **0** | 7/7 assets `200`/`304`, crisp | **PASS** |
| `/our-story` | `200` | **0** | `manishree-logo.png`, `chikankari-texture.webp` `304`, crisp | **PASS** |
| `/explore-lucknow` | `200` | **0** | `manishree-logo.png`, `bara-imambara.jpg` `304`, crisp | **PASS** |
| `/contact` | `200` | **0** on load *(expected `503` on submit)* | `manishree-logo.png`, `morning-chai.webp` `304`, crisp | **PASS** |
| `/privacy` | `200` | **0** | `manishree-logo.png` `304` | **PASS** |
| `/terms` | `200` | **0** | `manishree-logo.png` `304` *(owner banner still present — Phase 12)* | **PASS** |
| `/nonexistent-test-page` | `404` | Expected `404` log only | Full serif display `<h1>` (~80–88px) + dark & terracotta CTAs verified post-fix | **PASS** |

### Viewport Visual Matrix (Overflow Checked Visually — Numeric `scrollWidth` Unmeasured)

| Viewport | `/` | Notes |
| --- | --- | --- |
| `360 × 800` | **WARN** | No clipping/overflow seen. Residual visual note: QA subagent still observed a vertical right border line on `01 PRIVATE RESIDENCE` (even though `app/globals.css:562` sets `.fact-ribbon div:nth-child(even) { border-right: 0; }`) and tight `"dd/mm/yyyy"` vs calendar icon spacing — verify via DevTools computed styles in Phase 02. |
| `390 × 844` | **PASS** (minor border note) | Both hero CTAs fit above fold; mobile drawer opens/closes cleanly via `Escape`. |
| `768 × 1024` | **WARN** | Balanced hero/header; minor hero caption wrap + decorative `MR` ring passes lightly behind closing headline (`still legible`). On `/gallery`, narrow column wraps `"Room for your own story"` to 4 lines. |
| `1024 × 768` | **WARN** | Nav fits on 1 row cleanly; Booking Bar CTA wraps onto 2nd right-aligned row (orphan button, Phase 04 upgrade). |
| `1280 × 800` | **PASS** | Clean header, hero, closing section, footer. |
| `1440 × 900` | **PASS** | All sections crisp; closing CTAs, deepened olive review band (`4.98 / 98 reviews / Top 5% / checked 25 Dec 2026`), living-photo veil, and hero MR seal backdrop all verified. |
| `1920 × 1080` | **PASS** | Clean full-bleed layout; minor note: tall hero puts bottom disclaimer near viewport edge. |

### Interactive Flows Verified

| Flow | Result | Evidence |
| --- | --- | --- |
| Mobile nav drawer (`390 × 844`) | **PASS** | Opens 6 links + CTA; `Escape` closes, restores focus, unlocks body scroll |
| FAQ accordion (`/`) | **PASS** | Mutual toggle, `aria-expanded` flips cleanly |
| Booking Bar invalid range (`2027-02-15` → `2027-02-10`) | **PASS** | Post-fix `<form noValidate>` renders `role="alert"` `"Choose a check-out date after check-in."`, opens **no** new tab *(minor polish: inputs cleared after alert in automated test)* |
| Booking Bar single-date-only | **PASS** | Renders `role="alert"` `"Choose both check-in and check-out dates, or clear both to browse Airbnb."`, opens **no** new tab |
| Airbnb URL query-param handoff (live external test) | **PASS** | `?check_in=2027-02-10&check_out=2027-02-12&adults=4` pre-populated live Airbnb booking widget & message-host link |
| Gallery filter + Lightbox | **PASS** | `Bedrooms` shows honest empty state + Airbnb link; `All` restores 6 items; modal traps focus, `ArrowRight` advances, `Escape` restores trigger focus |
| Enquiry Form (`POST /api/enquiries`) | **PASS** | Expected `503` (unconfigured Resend); polite status notice rendered with Airbnb fallback link |

---

## 4. External Live Benchmarks Verified vs Unverified

- **Live Browser Verified (25 Dec 2026):** `airbnb-lime-one.vercel.app/`, `airbnb.co.in/rooms/1590674098743485986`, all 4 local Lucknow competitor Airbnb rooms, `instagram.com/manishreeresidency/`, `aman.com/`, `sixsenses.com/en/`, `stayvista.com/`.
- **Not Visually Loaded (Benchmarked via UX/Design Research):** `rosewoodhotels.com`, `oneandonlyresorts.com`, `oberoihotels.com`, `thehoxton.com`, `saffronstays.com`, `plumguide.com`, `vrbo.com`, plus component showcase pages (verified conceptually & against `package.json` compatibility).

---

## 5. Checks Remaining Unverified (Carry Forward)

1. Numeric `document.documentElement.scrollWidth <= window.innerWidth` assertions (`evaluate_script` blocked).
2. Numeric `img.naturalWidth > 0` DOM assertion (`evaluate_script` blocked; network `200`/`304` + visual review confirmed instead).
3. Computed hex color readout via `get_css_styles` (MCP internal error; contrast computed directly from CSS tokens + verified visually in screenshots).
4. Lighthouse Performance / Accessibility / Best Practices / SEO scores & Core Web Vitals (CLI unavailable).
5. End-to-end live email delivery via Resend (owner secrets `RESEND_API_KEY`, `ENQUIRY_TO_EMAIL`, `ENQUIRY_FROM_EMAIL` not configured yet).
6. Visual check of `360px` `01 PRIVATE RESIDENCE` border & `BookingBar` date input reset behavior after alert.
7. Real-device iOS Safari & Android Chrome testing (Phase 12).
8. `npm run build` via Vinext under Node `>=22.13.0` (Phase 10 / CI environment).
