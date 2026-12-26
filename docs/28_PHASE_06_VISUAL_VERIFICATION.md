# 28 — Phase 06 Visual & Live Browser Verification

**Date:** 25 December 2026
**Environment:** Local Next.js 16.3.4 production build (`npx next start -p 3100 -H 127.0.0.1`)
**Method:** Live Chrome browser QA across `/`, `/the-stay`, `/gallery`, `/contact`, `/privacy`, and `/terms` (initial full pass + 4-item post-fix spot-check) — zero paid Airbnb reservations submitted.

---

## 1. Automated Verification Results

| Check | Command | Result |
| --- | --- | --- |
| Booking unit tests | `node scripts/test-booking.mjs` | **PASS — 7/7** (`23.56ms`) |
| Linting | `npm run lint` | **PASS — 0 errors, 0 warnings** |
| Production build | `npx next build` | **PASS — 12/12 static routes + dynamic `/api/enquiries`** (`1040ms` compile, `4.0s` TS; expected Edge Runtime deprecation warning on `/api/enquiries` only) |
| TypeScript check | `npx tsc --noEmit` | **PASS — 0 errors** |

---

## 2. Live Browser QA Summary (Initial Pass + Post-Fix Re-Verification)

- **Console messages (`includePreservedMessages: true`):** **`0` errors, `0` warnings, `0` hydration issues** across all visited routes.
- **Network requests:** Initial `/` load `42/42` HTTP `200`/`304`; preserved window across routes `0` responses `>= 400`.
- **Homepage `/` (`1440×900`):**
  - Two-month range calendar (`December 2026` & `January 2027`), zero outside days, terracotta today hairline ring, past dates (`1–24 Dec 2026`) disabled.
  - Selecting `15 Feb 2027 → 18 Feb 2027` displays `3 nights` in footer and Booking Bar, auto-closes cleanly.
  - `Clear dates` resets selection and enquiry query string (`?guests=2#enquiry-form`). Single-date submit triggers `role="alert"` (`"Select a check-out date at least one night after check-in, or clear dates to browse Airbnb."`), preserves check-in, and blocks external navigation.
  - `Escape` closes popover and restores focus to the date trigger.
  - Guest stepper disables `-` at `1 guest` and `+` at `8 guests`.
  - Enquiry link opens `/contact?checkIn=2027-02-15&checkOut=2027-02-18&guests=4#enquiry-form` and prefills check-in, check-out, and `4 guests`. *(Note: native Blink exposes unchecked `required` consent checkbox as `invalid="true"` in the AXTree prior to interaction — standard browser semantics.)*
- **`/the-stay` (`1440×900` & `1024×768`):**
  - Full document navigation hydrates `15 Feb – 18 Feb 2027`, `3 nights`, and `4 guests` from `sessionStorage` into `StayBookingCard`.
  - `BookingSummary` displays `Entire private residence`, dates, length of stay, guest count, and honest pricing disclaimer (no invented rates).
  - Sticky card clears the header and subnav mid-page and stops cleanly before the Trust Band, FAQs, Closing CTA, and Footer.
  - External Airbnb button opens listing with verified query params (`check_in=2027-02-15&check_out=2027-02-18&adults=4`; Airbnb appends its own `source_impression_id`). Zero `children`/`infants`/`pets`. No reservation submitted; tab closed immediately.
- **Phase 05 Gallery Spot-Check (`/gallery`, `1440×900` & `768×1024`):**
  - `07 The Courtyard` spans horizontally across all 3 columns (`1440×900`) and 2 columns (`768×1024`) with no orphan slot.
  - 5th gallery card spans cleanly at `768×1024`.
  - Lightbox `0.99` backdrop shows zero readable header/logo ghosting; `Escape` restores focus to the photo trigger.
- **Mobile (`390×844` & `360×800`):**
  - Exactly **1** `MobileBookingBar` on `/`, `/the-stay`, and `/gallery` mid-page; hidden at `y=0` and near closing CTA / footer.
  - Suppressed on `/contact`, `/privacy`, and `/terms`.
  - `MobileBookingDrawer` fits cleanly at both `390×844` and `360×800` (all 7 calendar columns, `Clear dates`, guest stepper, `BookingSummary`, `CONTINUE TO AIRBNB`, enquiry link).
- **Responsive Spot-Check (`1024×768`, `1280×800`, `1920×1080`):**
  - `1280×800` and `1920×1080`: clean single-row Highlights and Booking Bar; `MobileBookingBar` hidden.
  - `1024×768` (initial pass caught `MobileBookingBar` visible concurrently with desktop Booking Bar): **fixed** by moving breakpoint from `1079px` to `1023px` (plus `330px` sidebar width at `1024–1120px` on `/the-stay`).

---

## 3. Defects Found & Fixed During Phase 06 QA (4/4 Re-Verified PASS)

| # | Defect | Fix Applied | Spot-Check Result |
| --- | --- | --- | --- |
| 1 | `Go to the Previous Month` stayed enabled on current month (`December 2026`) | Added `startMonth={minDate}` in `components/booking/booking-date-range-picker.tsx` | **PASS** — `disableable disabled` in AXTree; focus lands on Next |
| 2 | Date trigger kept static `aria-label` after selecting dates | Added dynamic `triggerAriaLabel` in `components/booking-bar.tsx` and `components/stay/stay-booking-card.tsx` | **PASS** — announces `"Selected dates: 15 Feb 2027 to 18 Feb 2027, 3 nights. Activate to change dates."` |
| 3 | `MobileBookingBar` rendered at `1024×768` alongside inline desktop Booking Bar | Aligned `.stay-mobile-bar` / `.stay-booking-aside` / `.stay-layout-grid` breakpoint to `max-width: 1023px` in `app/phase04-stay.css` (+ `330px` aside at `1024–1120px`) | **PASS** — hidden on `/`, sticky `StayBookingCard` fits cleanly on `/the-stay` |
| 4 | Closing `MobileBookingDrawer` with `Escape` did not restore focus to `BOOK YOUR STAY` | Captured `lastDrawerTriggerRef` in `components/booking/booking-context.tsx` and hooked `onCloseAutoFocus` in `components/booking/mobile-booking-drawer.tsx` (skipping when navigating to `/contact`) | **PASS** — focus restored to `BOOK YOUR STAY` button after close animation |

---

## 4. Tooling & Measurement Limitations (Honestly Reported)

- `chrome_devtools/evaluate_script` is blocked by a user-configured deny rule, and `get_css_styles` returns an internal MCP error; JS-computed `scrollWidth`, `naturalWidth`, exact computed hex colors, and programmatic `window.dataLayer` payloads were **Not Measured** in the browser (visual inspection + accessibility snapshots + unit tests used instead).
- Lighthouse and Playwright CLI are not installed in this environment; **Core Web Vitals / Lighthouse scores are Not Measured**.
- macOS Chrome clamped `resize_page`, so exact mobile/tablet/desktop dimensions were tested via Chrome device emulation (`emulate`).
- Key Highlights strip at `1024×768` wraps `3 + 2` (cosmetic baseline from Phase 02, left untouched to keep scope focused on Phase 06).
