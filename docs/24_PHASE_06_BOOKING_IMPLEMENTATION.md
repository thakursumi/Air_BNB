# 24 — Phase 06 Booking Experience Implementation

**Phase:** 06 of 12 — Complete Booking Experience and Airbnb Reservation Handoff
**Date:** 25 December 2026
**Goal:** Eliminate duplicate booking state, native date-input fragmentation, and inconsistent reservation handoffs by building a single unified, IST-timezone-safe booking system powering `/`, `/the-stay`, `/gallery`, and `/contact` — preserving Airbnb as the sole authoritative booking channel with zero fake availability, pricing, or confirmations.

---

## 1. Centralized Booking Architecture

| File | Responsibility |
| --- | --- |
| **`lib/booking.ts`** | Single source of truth: `BOOKING_CONFIG` (`listingUrl`, `shortUrl`, `listingId`, `propertyTimezone: "Asia/Kolkata"`, `minGuests: 1`, `maxGuests: 8`, `supportedParams`, `unsupportedParams`, honest messages), `getPropertyTodayIso()`, `isValidIsoDate()`, `parseIsoToLocalDate()`, `formatLocalDateToIso()`, `calculateNights()`, `validateBookingSelection()`, `buildVerifiedAirbnbHandoff()`, `buildEnquiryHref()`, and zero-PII `trackBookingEvent()` |
| **`components/booking/booking-context.tsx`** | Shared `BookingProvider` mounted in `app/layout.tsx`: syncs `{ checkIn, checkOut, guests }` across all widgets, persists draft non-PII selections in `sessionStorage` (`mr-booking-draft-v1`, auto-discarding past/malformed dates on load), exposes `openDrawer()`/`closeDrawer()`, and attaches **one delegated `[data-booking-cta]` click listener** tracking every CTA sitewide |
| **`components/booking/booking-date-range-picker.tsx`** | Shared `react-day-picker` v10 range calendar (`months={2}` desktop Popover, `months={1}` mobile Drawer, `showOutsideDays={false}`, IST past-date disabling, today ring, leap-year support, same-day click safety, Clear/Done footer) |
| **`components/booking/booking-guest-selector.tsx`** | Accessible `- / +` stepper (`1–8`, disabled bounds, `aria-live`, optional occupancy guidance) |
| **`components/booking/booking-summary.tsx`** | Pre-handoff summary (`Entire private residence`, dates, nights, guests, honest Airbnb pricing/availability disclaimer — zero fake totals!) |
| **`components/booking/booking-validation-message.tsx`** | Accessible `role="alert"` inline validation feedback |
| **`components/booking/booking-button.tsx`** | Reusable Airbnb CTA trigger with validation gate + `airbnb_handoff_initiated` telemetry |
| **`components/booking/mobile-booking-drawer.tsx`** | Radix `Sheet` bottom reservation drawer (`max-h-[92svh]`, 1-month calendar, guest stepper, live `BookingSummary`, `Continue to Airbnb ↗`, and `Ask a question about these dates →`) |
| **`components/booking/mobile-booking-bar.tsx`** | **Single** sitewide compact sticky mobile bar (`<1080px`), suppressed on `/contact`, `/privacy`, `/terms`, at `y=0`, and whenever `.home-closing`, `.gal-closing`, or `.site-footer` enters view; opens `MobileBookingDrawer` cleanly |

---

## 2. Unified Booking Surfaces Across the Website
- **Homepage `BookingBar` (`components/booking-bar.tsx`)** — refactored onto `useBooking()`, shared calendar/stepper/validation, mobile opens `MobileBookingDrawer`, includes *"Have a question? Enquire with these dates →"*
- **`/the-stay` `StayBookingCard` (`components/stay/stay-booking-card.tsx`)** — refactored onto `useBooking()`, adds live `BookingSummary` + enquiry link; duplicate `StayMobileBar` removed from `app/the-stay/page.tsx` *(old `components/stay/stay-mobile-bar.tsx` retained unmounted for safety, superseded by `components/booking/mobile-booking-bar.tsx`)*
- **`/contact` `EnquiryForm` (`components/enquiry-form.tsx`)** — reads optional `?checkIn=&checkOut=&guests=` URL params (or shared `BookingProvider` draft) cleanly on mount, adds `#enquiry-form` anchor, keeps `Enquiry is not a reservation` clarity, and forwards selected dates on the `503` Airbnb fallback link
- **All `[data-booking-cta]` links** (header, hero, spaces, reviews, host, gallery, closing CTAs, footer) tracked via the single delegated click listener inside `BookingProvider`

---

## 3. Privacy-Conscious Conversion Analytics
- `trackBookingEvent()` fires a local `CustomEvent("manishree:booking")` and pushes to `window.dataLayer` **only if the owner configures analytics later**.
- Events supported: `booking_cta_clicked`, `reservation_widget_opened`, `date_range_selected`, `guest_count_changed`, `airbnb_handoff_initiated`, `enquiry_cta_clicked`.
- **Zero PII** (no names/emails/phones), **zero third-party tracking scripts**, **zero fake `booking_confirmed` events**.

---

## 4. Files Created / Modified
- **Created:** `lib/booking.ts`, `components/booking/{booking-context,booking-date-range-picker,booking-guest-selector,booking-summary,booking-validation-message,booking-button,mobile-booking-drawer,mobile-booking-bar}.tsx`, `app/phase06-booking.css`, `scripts/test-booking.mjs`, `docs/{24_PHASE_06_BOOKING_IMPLEMENTATION,25_PHASE_06_COMPONENT_REFERENCES,26_AIRBNB_INTEGRATION_VERIFICATION,27_BOOKING_TEST_MATRIX,28_PHASE_06_VISUAL_VERIFICATION}.md`.
- **Modified:** `app/layout.tsx`, `app/globals.css`, `app/the-stay/page.tsx`, `components/booking-bar.tsx`, `components/stay/stay-booking-card.tsx`, `components/enquiry-form.tsx`, `docs/07_ISSUE_REGISTER.md`, `docs/08_DEVELOPMENT_ROADMAP.md`.
