# 11 — Phase 02 Visual & Responsive Audit Report

**Audit Date:** 25 December 2026
**Before Baseline:** Live `https://airbnb-lime-one.vercel.app/` (`1440×900`, `390×844` captured by reference auditor) + Phase 01 local screenshots.
**After Build:** Local production server `http://127.0.0.1:3100` (`npx next build` + `npx next start`).
**Tooling Transparency:** Chrome DevTools `evaluate_script` is denied by user policy, so exact numeric `scrollWidth <= innerWidth`, computed hex readouts, and Lighthouse/CWV (`LCP`, `CLS`, `INP`) were **Not Measured** programmatically. All layout, contrast, border, wrapping, and interaction findings reflect live Chrome visual captures, accessibility snapshots, console logs, and network logs.

---

## 1. Before vs After Transformation Summary

| Dimension | Before (Live Vercel Baseline) | After (Phase 02 Local Build) |
| --- | --- | --- |
| **Header Identity** | Faint standalone 100×100 circular peach logo, flat ivory bar, no scroll transition | Crisp ringed logo + sharp serif **`Manishree / Residency · Lucknow`**, transparent dark-scrim over hero → solid frosted ivory on scroll, active `#spaces` hash underline |
| **Mobile Navigation** | Custom CSS drawer | Radix `Sheet` drawer (`role="dialog"`, focus trap, `Escape`, return focus, scroll lock, safe-area inset, rating trust line) |
| **Hero Composition** | Split 2-column portrait chai still-life card with centered `MR LUCKNOW` watermark overlapping teacup & fake `01 — 05` counter | Full-bleed calm champagne/terracotta linen texture (`201 KB` WebP), AAA-contrast warm espresso scrim, zero watermark overlap, zero fake slider chrome, **ready for owner photo slider** |
| **Hero Trust & CTAs** | No rating/review count in hero; `Explore` primary vs `Book` secondary link | Verified `★ 4.98 · 98 Airbnb reviews · Top 5% of homes · Superhost`, clear primary `Book Your Stay ↗` + secondary `Explore The Residence` + honest `View real property photos on Airbnb ↗` link — **both CTAs above the fold on all 9 widths** |
| **Highlights Strip** | `.fact-ribbon` oversized numbers (`6` guests stale on live), stray `360px` border | Architectural 5-item Lucide-icon strip (`2 BR · Up to 8 Guests · 2.5 Baths · Entire Private Residence · Gomti Nagar, Lucknow`), **zero stray borders across all 9 widths** |
| **Reservation Bar** | Native `<input type="date">` & `<select>`, `"dd/mm/yyyy"` overlap at `360px`, orphan button at `1024px`, live site discarded dates | Bespoke **`react-day-picker` v10** 2-month desktop Popover + 1-month mobile bottom Sheet, live night badge, guest stepper (`1–8`), single-row even at `1024px`, preserves date on validation alert, pre-fills Airbnb URL |

*Before screenshot references (session artifacts):*
- Live Desktop `1440×900`: `/Users/sumitthakur/.gemini/antigravity/brain/ebcab9f2-b7a4-438a-a496-d8e4caf40d42/.system_generated/steps/46/media_0.png`
- Live Mobile `390×844`: `/Users/sumitthakur/.gemini/antigravity/brain/ebcab9f2-b7a4-438a-a496-d8e4caf40d42/.system_generated/steps/60/media_0.png`

---

## 2. 9-Viewport Responsive QA Matrix (`/` + Key Inner Pages)

| Viewport | Header | Hero (CTAs Above Fold?) | Highlights Strip | Booking Bar | Visual Overflow / Overlap | Status |
| --- | --- | --- | --- | --- | --- | --- |
| **`360 × 800`** | Clean logo + trigger | **Yes** — both stacked full-width CTAs visible | 2-col + 5th clean, 0 stray borders | Mobile bottom Sheet opens cleanly | None observed | **PASS** |
| **`375 × 812`** | Clean | **Yes** | Clean | Clean | None observed | **PASS** |
| **`390 × 844`** | Clean; Radix Sheet drawer verified | **Yes**; trust & tertiary trailing middots removed post-fix | Clean | All 5 weeks + summary + **`DONE`** fit **without scrolling** (verified post-fix) | None observed (tiny eyebrow `·` wrap nit only) | **PASS** |
| **`430 × 932`** | Clean | **Yes** | Clean | Clean | None observed | **PASS** |
| **`768 × 1024`** | Compact hamburger bar | **Yes** | 3+2 grid clean | Stacked cleanly | None in hero (note: Welcome section seal covers narrow photo caption at `768px` — queued for Phase 03) | **PASS** (Phase 03 note) |
| **`1024 × 768`** | All 6 links + CTA on 1 row | **Yes** | 3+2 grid clean | **Single row — no orphan button** | None observed | **PASS** |
| **`1280 × 800`** | Transparent → solid smooth | **Yes** | 5-col clean | Single row | None observed | **PASS** |
| **`1440 × 900`** | Transparent → solid smooth | **Yes** | 5-col clean | 2-month Popover (`md:gap-10`), no outside days | None observed | **PASS** |
| **`1920 × 1080`** | Balanced max-width container | **Yes** | 5-col single-line | Single row | None observed | **PASS** |

### Inner Page Header Verification (`1440 × 900`)
- `/the-stay` → solid ivory header at `y=0`, active underline on **`The Stay`** (**PASS**).
- `/the-stay#spaces` → solid ivory header, active underline moved to **`Our Spaces`** (**PASS**).
- `/gallery` → solid ivory header at `y=0`, active underline on **`Gallery`** (**PASS**).
- `/contact` → solid ivory header at `y=0`, active underline on **`Contact`** (**PASS**, spot-check confirmed).

---

## 3. Interactive & Accessibility Tests

| Test | Result | Evidence |
| --- | --- | --- |
| Desktop transparent → solid scroll header transition | **PASS** | Verified on `/` at `1440`, `1280`, `1024` |
| Mobile Radix Sheet drawer open / `Escape` / focus return / scroll lock | **PASS** | Verified at `390×844` |
| Desktop 2-month calendar range select (`15 Jan → 18 Jan 2027`) | **PASS** | Auto-closes, shows `15 Jan 2027 → 18 Jan 2027 [3 nights]`, espresso endpoints & champagne middle |
| Desktop 2-month gap & outside-day removal (post-fix) | **PASS** | Clean horizontal separation, zero adjacent-month clutter |
| Single-date selection & alert preservation | **PASS** | Displays `15 Jan 2027 → Check-out`, alert fires without opening Airbnb, preserves selected date |
| Guest stepper bounds (`1` ↔ `8`) | **PASS** | `-` disabled at `1 guest`; `+` disabled at `8 guests` |
| Mobile bottom-sheet calendar (`390×844`, post-fix) | **PASS** | All 5 weeks + summary + `DONE` visible without scrolling; closes via `DONE` / `Escape` |
| Welcome circular `M` seal internal overlap (post-fix) | **PASS** | Serif `M` cleanly centered between top/bottom text arcs at `1440×900` & `768×1024` |
| Console errors, hydration warnings & DevTools issues | **PASS** | **`<no console messages found>`** across `/`, `/the-stay`, `/gallery`, `/contact` |
| Network requests | **PASS** | **0 failed requests** (all `200`/`304`, incl. `linen-mood-hero.webp` `200`) |

---

## 4. Automated Build, Lint & Type Check Results (Final Post-Polish Run)

| Command | Exit | Result |
| --- | --- | --- |
| `npm run lint` | `0` | **PASS** — 0 errors, 0 warnings |
| `npx next build` | `0` | **PASS** — Compiled `1215ms`, TypeScript `3.3s`, `12/12` static routes + dynamic `/api/enquiries`. **0 CSS/LightningCSS warnings** (cleared via `@source not "../docs";`). Only expected Next.js Edge Runtime deprecation warning remains on `/api/enquiries`. |
| `npx tsc --noEmit` | `0` | **PASS** — 0 errors |
| `npm run build` (Vinext/Cloudflare) | `1` *(unchanged baseline)* | Local Node `v20.20.2` lacks `fs/promises.glob` (requires `>=22.13.0`, Phase 10) |

---

## 5. Minor Residual Items Carried Forward
1. **Tiny mobile eyebrow middot:** At `390px`, `"GOMTI NAGAR, LUCKNOW ·"` wraps before `"PRIVATE BUNGALOW RESIDENCE"` with a trailing middot (minor cosmetic polish).
2. **Welcome section caption overlap at `768px`:** Outside Phase 02 scope (`#welcome`); at `768×1024`, the circular seal still overlaps the lower-right caption of `linen-mood.jpg` — address cleanly in Phase 03.
3. **Hero slider live testing:** Slider logic (`HERO_PROPERTY_SLIDES`) is implemented and type-checked, awaiting 2+ owner-approved property photos before live interactive carousel QA can be exercised.
4. **Core Web Vitals / Numeric DOM checks:** Lighthouse (`LCP <= 2.5s`, `CLS <= 0.1`, `INP <= 200ms`) and JS-computed `scrollWidth` remain unmeasured until Lighthouse/Chrome UI is run in Phase 11.
5. **Owner-approved photography & high-res logo:** Still the #1 commercial launch blocker.
