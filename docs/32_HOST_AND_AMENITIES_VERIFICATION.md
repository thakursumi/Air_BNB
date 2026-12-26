# 32 — Host Credibility, Amenities & Accessibility Verification

**Verification Date:** 25 December 2026
**Authoritative Listing:** `https://www.airbnb.co.in/rooms/1590674098743485986`

---

## 1. Host Profile Verification (`HOST_PROFILE` in `lib/trust.ts`)

| Field | Verified Value | Status |
| --- | --- | --- |
| Host name | `Anushree` | Verified (Airbnb) |
| Recognition | `Superhost · Homemaker` | Verified (Airbnb, 25 Dec 2026) |
| Tenure | `11 months hosting` | Verified (Airbnb, 25 Dec 2026) |
| Response rate | `100% response rate` | Verified (Airbnb, 25 Dec 2026) |
| Response time | `Responds within an hour` | Verified (Airbnb, 25 Dec 2026) |
| Identity check | `Identity verified on Airbnb` | Verified (Airbnb, 25 Dec 2026) |
| Caretaker support | `Mr. Anand` noted by guests on Airbnb; taxi coordination via host | Verified |
| Languages spoken | *Not listed / omitted (`undefined`)* | Pending owner verification |
| Owner-approved host portrait | *Missing (`photoSrc: undefined`, `photoApproved: false`)* | Pending owner asset (renders typographic monogram) |
| Unsupported claims excluded | No 24/7 concierge, no guaranteed instant reply, no complimentary meals | Enforced via `limitationsNote` |

---

## 2. Amenities Verification (`STAY_AMENITY_GROUPS` → `getAmenitySummaryStats()`)

Computed directly from code (zero hardcoded estimates):

- **Groups:** **`11`**
- **Documented line items:** **`65`** *(summarized from **`71`** items listed on Airbnb on 25 December 2026)*
  - **Available:** **`57`**
  - **Upon request / chargeable:** **`5`** (extra bed `₹1,000/night`, utensil cleaning `₹100/day`, green gas on actuals, driver bed `₹700/night`, taxi coordination)
  - **Not available:** **`3`** (non-vegetarian cooking in kitchen, included meals/refreshments, **carbon monoxide alarm**)

*(Homepage `HomeAmenities` distills the same dataset into `8` keyboard-accessible WAI-ARIA tab categories linking directly to `/the-stay#amenities`.)*

---

## 3. Accessibility & Guest Confidence Verification
- **11 Airbnb-reviewed features surfaced honestly:** single-level ground-floor home, disabled parking spot, step-free guest entrance (`>32 in / 81 cm`), step-free access to Bedroom 1, Bedroom 2, Lounge, Full kitchen, Full Bathroom 1, WC, fixed grab bars, and step-free shower in Bathroom 1.
- **No universal wheelchair claim:** Explicit disclaimer advises guests with specific turning-radius or doorway needs to confirm directly with `Anushree` before travelling.
- **Reconciliation pending (owner action):** Airbnb sleeping widget displays `2` floor mattresses while description notes up to `4` extra beds; surfaced honestly in `/the-stay` sleeping section and house rules.

---

## 4. Missing Owner-Approved Content Checklist (Launch Blockers / Enhancements)
1. Owner-approved portrait photograph of `Anushree` (min `800×1000 px`, JPG/WebP).
2. Written guest/platform reuse permissions for verbatim review quotes (with approved display names & stay dates).
3. Confirmation of languages spoken by host & caretaker.
4. Reconciliation of exact extra-bed count (`2` vs `4`) and exact bed widths/dimensions.
5. Carbon monoxide alarm hospitality note (listed unavailable on Airbnb).
