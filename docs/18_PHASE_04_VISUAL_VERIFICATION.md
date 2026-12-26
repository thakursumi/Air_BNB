# 18 — Phase 04 Visual & Functional Verification Report

**Verification Date:** 25 December 2026
**Environment:** Local production server `http://127.0.0.1:3100` (`npx next build` + `npx next start`) · Chrome DevTools browser QA.
**Tooling Transparency:** `evaluate_script` is denied by user policy, so numeric `scrollWidth <= innerWidth`, `img.naturalWidth`, computed hex readouts, and Lighthouse/CWV (`LCP`, `CLS`, `INP`) were **Not Measured** programmatically. All findings reflect live Chrome screenshots, accessibility snapshots, console logs, and network logs.

---

## 1. Automated Build, Lint & Type Checks (Post-Fix)

| Command | Exit | Result |
| --- | --- | --- |
| `npm run lint` | `0` | **PASS** — 0 errors, 0 warnings |
| `npx next build` | `0` | **PASS** — Compiled `1117ms`, TypeScript `3.2s`, `12/12` static routes + dynamic `/api/enquiries`, **0 CSS warnings** (only expected Next.js Edge Runtime deprecation warning on `/api/enquiries`) |
| `npx tsc --noEmit` | `0` | **PASS** — 0 errors |
| `npm run build` (Vinext/Cloudflare) | `1` *(unchanged baseline)* | Local Node `v20.20.2` lacks `fs/promises.glob` (requires `>=22.13.0`, Phase 10) |

---

## 2. Live Browser Verification — `/the-stay` + `/` Spot-Check

*(Initial comprehensive QA pass ran before hitting a 429 quota interruption and identified 5 UI defects; all 5 were fixed, rebuilt, and re-verified cleanly in a fresh spot-check session.)*

### A. Defect Fixes Re-Verified (`http://127.0.0.1:3100`)

| Item | Result | Evidence |
| --- | --- | --- |
| `/` (`1440×900`) — 8 Amenities tabs wrap (Phase 03 carry-forward) | **PASS** | All 8 tabs wrap cleanly with **zero horizontal scrollbar** (7 row 1 + `Safety & Security` row 2; minor orphan-tab aesthetic polish optional) |
| `/the-stay` (`1440×900`) — `VIEW ALL 54 PHOTOS ON AIRBNB ↗` arrow contrast | **PASS** | Crisp light cream arrow on dark espresso button (verified resting & hovered) |
| `/the-stay` (`1440×900`) — Amenities Radix `Dialog` (`11 Categories`) stacking | **PASS** | Floats cleanly **above** fixed header (`z-[var(--z-modal)] = 100`), dimmed backdrop covers header, `max-h-[82vh]`, closes via `Escape` |
| `/the-stay` (`1440×900`) — Sticky Booking Card 2-month calendar popover | **PASS** | Fits comfortably inside `900px` viewport with `DONE` footer visible and **zero bottom clipping** |
| `/the-stay` (`390×844`) — Hero eyebrow wrapping | **PASS** | Wraps cleanly onto 2 lines (`PATRAKAR PURAM, GOMTI NAGAR, LUCKNOW` / `COMPLETE PRIVATE RESIDENCE`) with **zero trailing middot** |
| `/the-stay` (`390×844`) — Embla carousel Next arrow tap & hover contrast | **PASS** | Advanced `The Lounge` → `The Sun Room`; arrow stays crisp dark-on-light on hover (no white-on-cream inversion) |
| `/the-stay` (`390×844`) — Mobile sticky booking bar scroll lifecycle | **PASS** | **Hidden at `y=0`**, **visible mid-page** (`Entire residence · 8 guests · Check Dates ↗`), **hidden at closing CTA**, **hidden at footer** |
| `/the-stay` (`390×844`) — Amenities Radix bottom `Sheet` drawer | **PASS** | Floats cleanly above dimmed header (`90svh`), scrolls internally, closes via `Escape` |

### B. Prior Full-Pass Checks Confirmed Before Fix Rebuild
- Compact hero, `1+4` desktop showcase photo grid (`12`, `7`, `7`, `12`, `9`), sticky subnav active-section tracking (`#spaces`, `#amenities`), header underline shift (`/the-stay` vs `/the-stay#spaces`), Sleeping Arrangements + honest `2 vs 4` discrepancy note, 5 alternating editorial spaces (`#the-kitchen` anchor), Accessibility highlights, House Rules 12-row table, Trust Band, Radix FAQ accordion, and sticky desktop Booking Card stopping cleanly before Trust Band / Footer.
- **Note on breakpoints:** Desktop `1440×900`, `1920×1080` (partial showcase check), and mobile `390×844` were visually verified; `360px`, `375px`, `430px`, `768px`, `1024px`, and `1280px` exhaustive post-fix screenshots were **not** re-run after the fix rebuild to preserve quota and are queued for Phase 05/11 full regression.

### C. Console & Network Integrity
- **`0` console errors / warnings** across `/`, `/the-stay` (`1440×900`), and `/the-stay` (`390×844`).
- **`0` failed network requests** (`38` requests on `/`, `34` on `/the-stay` desktop, `28` on `/the-stay` mobile — all HTTP `200`/`304`).

---

## 3. Remaining Limitations & Carry-Forwards
1. **Owner-approved property photography (P0 launch blocker):** Tonal plates stand in honestly across `StayPhotoShowcase` and `StaySpacesSection` until authorized originals from the 54-photo Airbnb tour are supplied locally (`lib/site-data.ts`).
2. **Minor visual polish:** Row 2 of `/` Amenities tabs (`1440px`) holds 1 orphan tab (`Safety & Security`); easy grid/tighter-padding balance in Phase 11.
3. **Unmeasured tooling items:** Lighthouse/CWV (`LCP`, `CLS`, `INP`), numeric `scrollWidth`/`naturalWidth` (`evaluate_script` denied), and full `360`–`1280px` post-fix screenshots on `/the-stay`.
4. **Pending owner confirmations:** Bed widths, `2 vs 4` extra-bed reconciliation, specific wheelchair turning clearances, cancellation schedule wording, Resend email secrets, and canonical domain (`SITE_URL`).
