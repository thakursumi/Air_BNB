# Final Complete System Audit — Manishree Residency

**Audit Date:** 26 December 2026  
**Project Path:** `/Users/sumitthakur/Documents/property25/Air_BNB`  
**Git Branch / HEAD:** `main` (`9376139e`, `origin/main` — uncommitted Phases 01–12 working tree preserved; no push/deploy executed)  
**Live URL Checked (Read-Only):** `https://airbnb-lime-one.vercel.app/` (HTTP/2 `200`, **stale pre-Phase-01 build** serving `<title>A private luxury stay in Lucknow</title>` with only `strict-transport-security`)  
**Official Airbnb:** `https://www.airbnb.co.in/rooms/1590674098743485986`  
**Official Instagram:** `https://www.instagram.com/manishreeresidency/`

---

## 1. Architecture Verified Directly From Source

| Layer | Verified Implementation | Status |
| --- | --- | :---: |
| Framework | Next.js `16.5.3` App Router (`vercel.json` runs `next build`, 12/12 static routes prerendered in `752 ms`) | Verified |
| Runtime / Node | Local Node `v20.20.2` (npm `10.8.2`); `package.json` `engines.node` requires `>=22.13.0` for Vinext (`ISS-003`) | Verified |
| Styling | Tailwind CSS `4.2.1` + `app/tokens.css` + `@layer base` resets + phase stylesheets `phase02`–`phase10-5` (`348,548 B` raw CSS chunk) | Verified |
| Media System | Centralized `lib/media-library.ts`: **34** curated records (`0` `actual-property`, `18` `editorial-illustrative`, `16` licensed Wikimedia `destination`), `34` thumbnails (`667,030 B`), `2` `1200×630` OG JPEGs, `1` logo (`100×100` PNG), untouched originals in `public/images/originals/` (`16.15 MiB`) | Verified |
| Booking Engine | Single-residence model (`lib/booking.ts` + `BookingProvider`), IST timezone safe, `sessionStorage` draft `mr-booking-draft-v1`, verified Airbnb params (`check_in`, `check_out`, `adults`) | Verified |
| Enquiry API | `app/api/enquiries/route.ts` (`runtime = "edge"`), strict Zod schema, origin check, 16 KB body cap, honeypot, 5/15 min per-isolate rate limit, 2-min duplicate guard, Resend REST w/ `10s` timeout, honest `503` when unset | Verified |
| Error Handling | Branded `app/not-found.tsx` (HTTP `404`), `app/error.tsx`, `app/global-error.tsx` — zero stack traces exposed | Verified |
| SEO / Feeds | Dynamic `SITE_URL` (`NEXT_PUBLIC_SITE_URL`), `@graph` JSON-LD (`Organization`, `WebSite`, `LodgingBusiness`) + `BreadcrumbList` on 7 inner routes, `sitemap.xml` (8 URLs), `robots.txt` (preview `Disallow: /`) | Verified |

## 2. Static Deep Scan Findings

- `console.log` / `console.debug` / `console.dir` in app code: **`0`**
- `TODO` / `FIXME` / `HACK` / `XXX` / `Lorem ipsum`: **`0`**
- Hardcoded credential/secret patterns: **`0`**
- `dangerouslySetInnerHTML`: **3** occurrences — `app/layout.tsx` & `components/system/breadcrumb-json-ld.tsx` (trusted static JSON-LD, now escaping `<` → `\u003c` in Phase 12), plus unused starter `components/ui/chart.tsx`.
- Internal static `href="/..."`: **13** unique targets (`/` through `/the-stay#spaces`), **`0` broken links**.
- `components/ui/*`: **61** files total; **8** reachable from app (`accordion`, `button`, `calendar`, `carousel`, `dialog`, `popover`, `sheet`, `tooltip`); **53** unused starter files.
- `package.json` `dependencies` (24 total): **13** unused by app + reachable UI (`@base-ui/react`, `@hookform/resolvers`, `@shadcn/react`, `cmdk`, `date-fns`, `drizzle-orm`, `input-otp`, `next-themes`, `react-hook-form`, `react-resizable-panels`, `recharts`, `sonner`, `vaul`) — left untouched pending owner cleanup approval (`ISS-023`).
- Legacy unreferenced files preserved safely: `public/social-card.svg` (`976 B`, comment-only reference), `public/images/lifestyle/linen-mood.jpg` (original backup).

## 3. Routes Audited (All 8 Public + 404 + Error Boundaries)

`/` · `/the-stay` · `/gallery` · `/our-story` · `/explore-lucknow` · `/contact` · `/privacy` · `/terms` · `/_not-found` (`404`) · `app/error.tsx` · `app/global-error.tsx` · `/api/enquiries` (`POST`) · `/robots.txt` · `/sitemap.xml`.

## 4. Phase 12 Independent Fixes Applied

1. **`components/motion/scroll-reveal.tsx`**: Fixed real fast-jump visibility defect where sections jumped past could remain stuck at `opacity: 0` (`data-reveal="hidden"`). Verified `hiddenReveals: 0` across all 8 routes including direct bottom jump on `/`.
2. **`app/layout.tsx` & `components/system/breadcrumb-json-ld.tsx`**: Escaped `<` as `\u003c` in JSON-LD script output.
3. **`docs/55_AI_IMAGE_GENERATION_REGISTER.md`**: Corrected heading count `11 → 12` rejected Wikimedia candidates.
4. **`docs/07_ISSUE_REGISTER.md`**: Reconciled exact summary totals (`21` Fixed, `5` Partially Fixed, `9` Open = `35`).

## 5. Independent Verification Summary

- `npm run typecheck`: **PASS (0 errors)**
- `npm run lint`: **PASS (0 errors, 0 warnings)**
- `npx next build`: **PASS (12/12 static routes, `752 ms`)**
- Unit tests (`test-booking`, `test-destinations`, `test-enquiry`, `test-trust`): **22/22 PASS**
- API smoke tests (`403`, `400`, `400`, `413`, `202`, `503`): **6/6 PASS** (zero real emails sent)
- Live Playwright audit: **0 broken images**, **0 hidden ScrollReveal nodes**, **0 console errors**, **0 CSP violations**, **0 horizontal overflows** across 17 widths on `/` + 35 inner-route checks.
