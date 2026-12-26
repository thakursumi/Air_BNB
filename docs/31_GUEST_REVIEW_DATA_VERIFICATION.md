# 31 — Guest Review Data & Permission Verification

**Verification Date:** 25 December 2026
**Authoritative Listing:** `https://www.airbnb.co.in/rooms/1590674098743485986`
**Data Sync Mode:** **Manual snapshot** (never misrepresented as live or auto-synced)

---

## 1. Verified Aggregate Data (Consumed via `lib/trust.ts`)

| Field | Verified Value | Source | Status |
| --- | --- | --- | --- |
| Overall rating | **`4.98 / 5`** | Live Airbnb listing (25 Dec 2026) | Verified |
| Review count | **`98` reviews** | Live Airbnb listing (25 Dec 2026) | Verified |
| Listing recognition | **`Top 5% of homes` · `Superhost`** | Live Airbnb listing (25 Dec 2026) | Verified |
| Cleanliness | **`4.9 / 5`** | Live Airbnb sub-ratings (25 Dec 2026) | Verified |
| Accuracy | **`5.0 / 5`** | Live Airbnb sub-ratings (25 Dec 2026) | Verified |
| Check-in | **`5.0 / 5`** | Live Airbnb sub-ratings (25 Dec 2026) | Verified |
| Communication | **`5.0 / 5`** | Live Airbnb sub-ratings (25 Dec 2026) | Verified |
| Location | **`5.0 / 5`** | Live Airbnb sub-ratings (25 Dec 2026) | Verified |
| Value | **`5.0 / 5`** | Live Airbnb sub-ratings (25 Dec 2026) | Verified |
| Mention themes (counts, **not** quotes) | Hospitality `84`, Cleanliness `42`, Comfort `34`, Condition `30`, Location `25`, Indoor spaces `23`, Amenities `22`, Accuracy `18` | Live Airbnb mention tags (25 Dec 2026) | Verified |

---

## 2. Verbatim Guest Quotations & Permissions

- **Current published verbatim quotes:** **`0`** (`APPROVED_TESTIMONIALS = []` in `lib/trust.ts`).
- **Why omitted:** No written guest/platform reuse permission is on file. Scraping or copying large quantities of Airbnb reviews without authorization is prohibited by Phase 07 authenticity and privacy rules.
- **Public-facing treatment:** Displays verified aggregate rating, 6 accessible category meters, 8 mention counts explicitly labeled *"Aggregate Airbnb mention counts — summaries, not direct quotes"*, an independent-website non-endorsement notice, and a direct CTA to read all `98` reviews on Airbnb.
- **How to activate later:** Obtain written permission from the guest/owner, verify display name (no email, phone, or private booking details), record `permissionGrantedAt`, and append to `APPROVED_TESTIMONIALS` in `lib/trust.ts`. Both `GuestReviewCard` grid and `ReviewsExplorerDialog` activate automatically.

---

## 3. Structured Data (`JSON-LD`) Verification
- `buildLodgingJsonLd()` in `lib/trust.ts` intentionally **omits** `aggregateRating` and `review` markup copied from Airbnb to stay compliant with Google Search review-snippet policies against self-serving third-party ratings on `LodgingBusiness` pages.
- No private street address, fabricated prices, or fake review submission forms exist anywhere in the codebase.
