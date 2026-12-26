# Final Airbnb Integration Report — Manishree Residency

**Audit Date:** 26 December 2026  
**Official Listing URL:** `https://www.airbnb.co.in/rooms/1590674098743485986` *(short link: `https://www.airbnb.com/h/manishree-residency`)*

---

## 1. End-to-End Integration Verification (No Paid Booking Executed)

| Pathway / Check | Verified Behavior | Status |
| --- | --- | :---: |
| Single-residence rule | All 5 spaces (`The Sun Room`, `The Sky Room`, `The Lounge`, `The Kitchen`, `The Courtyard`) belong to one complete ground-floor booking — zero separate room bookings or pricing | **PASS** |
| Verified property facts (`lib/site-data.ts`) | `8` guests max, `2` bedrooms, `2` beds, `2.5` baths, `4.98` rating / `98` reviews, Top 5%, Superhost, Instant Book, `After 2:00 pm / Before 10:00 am` (manually verified `25 Dec 2026`) | **PASS** |
| IST timezone safety | `test-booking.mjs` verifies `00:00–05:30 IST` boundary advances ahead of UTC with zero off-by-one drift | **PASS** |
| Date-range validation & night calc | Leap years, month/year rollover, past-date rejection, `prevMonthDisabled: true` on current month (`December 2026`) | **PASS** |
| Guest selector & clamp | Stepper clamps cleanly `1–8` guests; `sessionStorage` draft (`mr-booking-draft-v1`) persists across `/`, `/the-stay`, `/contact` | **PASS** |
| Live Airbnb URL handoff (stubbed `window.open`) | Captured exact outbound URL: `https://www.airbnb.co.in/rooms/1590674098743485986?check_in=2027-02-11&check_out=2027-02-14&adults=2` | **PASS** |
| Unsupported param fallback | Malformed/partial dates drop cleanly to base `AIRBNB_URL` (`test-booking.mjs` **7/7**) | **PASS** |
| Mobile sticky bar & reservation drawer | Single global `.stay-mobile-bar`, opens `Plan your stay` drawer, `Escape` restores focus to bar button (`focusRestored: true`) | **PASS** |
| Contact enquiry prefill | `buildEnquiryHref()` carries valid selected dates & guests into `/contact#enquiry-form` | **PASS** |
| Availability / pricing honesty | Explicitly labeled *"Planning calendar only · live availability is on Airbnb"*; zero fake inventory or reservation confirmations | **PASS** |

## 2. Outstanding Owner Listing Hygiene (`ISS-018`)

- Airbnb top-5 hero collage repeats 3 similar sofa angles — recommend replacing with `Sun Room`, `Sky Room`, `Kitchen`, and `Courtyard`.
- Airbnb sleeping widget states `2 floor mattresses` vs description `4 extra beds` (disclosed honestly on `/the-stay`).
- Airbnb captions do not yet include poetic names `The Sun Room` and `The Sky Room`.
- Carbon monoxide alarm is listed as unavailable on Airbnb (flagged as owner hospitality/safety note, not a website bug).
