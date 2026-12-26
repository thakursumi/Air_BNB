# 27 — Phase 06 Booking End-to-End Test Matrix (30 Scenarios)

*Honest execution log — every scenario marks whether it was verified by **automated unit test** (`scripts/test-booking.mjs`), **live browser QA**, **code audit**, or **Not Tested / Pending**.*

| # | Scenario | Verification Method | Result |
| --- | --- | --- | --- |
| 1 | Open reservation widget | Browser QA (desktop popover + mobile drawer) | **PASS** *(re-verifying after Phase 06 rebuild)* |
| 2 | Select valid check-in date | Browser QA + unit test | **PASS** |
| 3 | Select valid check-out date | Browser QA + unit test | **PASS** |
| 4 | Change selected dates | Browser QA | **PASS** *(re-verifying cross-widget sync)* |
| 5 | Clear selected dates | Browser QA (`Clear dates` button) | **PASS** |
| 6 | Attempt past-date selection | Unit test (`2026-12-24` vs IST `2026-12-25`) + DayPicker `disabled` | **PASS** |
| 7 | Attempt invalid date range | Unit test (same-day + reversed + partial) + Browser QA alert | **PASS** |
| 8 | Select one guest | Unit test + Browser QA (`-` disabled at `1`) | **PASS** |
| 9 | Select maximum permitted guests (`8`) | Unit test + Browser QA (`+` disabled at `8`) | **PASS** |
| 10 | Attempt to exceed max capacity (`9`, `99`) | Unit test (`validateBookingSelection` rejects `9`; `clampGuestCount(99) === 8`) | **PASS** |
| 11 | Navigate across different calendar months | Unit test (`2026-12-30` → `2027-01-03` = 4 nights) + Browser QA | **PASS** |
| 12 | Navigate across different years | Unit test (`2026` → `2027`) + Browser QA | **PASS** |
| 13 | Leap-year date handling | Unit test (`2028-02-29` valid, `2028-02-27→03-01 = 3 nts`; `2027-02-29` rejected, `2027-02-27→03-01 = 2 nts`) | **PASS** |
| 14 | Open Airbnb booking destination | Live external test (Phase 01) + URL unit test (Phase 06) | **PASS** *(no reservation booked)* |
| 15 | Supported parameter transfer (`check_in`, `check_out`, `adults`) | Live Airbnb verification + unit test | **PASS** |
| 16 | Unsupported/invalid parameter fallback | Unit test (past/invalid inputs omitted cleanly; `children`/`pets` absent) | **PASS** |
| 17 | Open & close mobile reservation drawer | Live browser QA (`390×844` & `360×800` Radix Sheet) | **PASS** (fits cleanly, zero clipping) |
| 18 | Keyboard navigation (Tab / Escape / Arrows) | Live browser QA (popover + drawer + lightbox + `startMonth` prev disabled) | **PASS** (re-verified post-fix) |
| 19 | Focus restoration on drawer/popover close | Live browser QA (`Escape` on popover & `MobileBookingDrawer`) | **PASS** *(fixed `onCloseAutoFocus` + `lastDrawerTriggerRef`; re-verified)* |
| 20 | Sticky desktop booking card (`/the-stay`) | Live browser QA (`1440×900` & `1024×768`) | **PASS** (clears header/subnav, stops before Trust Band) |
| 21 | Single mobile sticky booking bar | Live browser QA (`390×844` on `/`, `/the-stay`, `/gallery`, `/contact`, `/privacy`, `/terms`; `1024×768`) | **PASS** *(breakpoint aligned `< 1024px`; single bar, suppressed on legal/contact/top/footer)* |
| 22–25 | Homepage / Stay / Gallery / Footer booking CTAs | Delegated `[data-booking-cta]` code audit + live Airbnb handoff click | **PASS** *(opens verified listing w/ `check_in`/`check_out`/`adults`, no booking submitted)* |
| 26 | Enquiry alternative with pre-filled dates | Unit test (`buildEnquiryHref`) + live browser QA (`/contact?checkIn=2027-02-15&checkOut=2027-02-18&guests=4#enquiry-form`) | **PASS** (check-in, check-out, `4 guests` prefilled) |
| 27 | Reduced-motion behavior | CSS `@media (prefers-reduced-motion: reduce)` verified in stylesheet | **PASS** (code-audited; OS toggle untested) |
| 28 | Browser back navigation / cross-route draft persistence | Live browser QA (`/` → full nav `/the-stay` via `BookingProvider`/`sessionStorage`) | **PASS** (`15 Feb – 18 Feb 2027`, `3 nights`, `4 guests` persisted) |
| 29 | Console errors / hydration warnings | Live browser QA (`includePreservedMessages: true`) | **PASS** (`0` console messages, `0` HTTP `>= 400`) |
| 30 | Responsive layouts (`360–1920px`) | Live browser QA (`360×800`, `390×844`, `768×1024`, `1024×768`, `1280×800`, `1920×1080`) | **PASS** *(1024px bar fixed; Key Highlights wraps `3+2` at `1024px`)* |
