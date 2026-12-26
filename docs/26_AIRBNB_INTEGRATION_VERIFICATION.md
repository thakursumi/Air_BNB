# 26 — Airbnb Integration Verification & Handoff Specification

**Verification Date:** 25 December 2026
**Authoritative Listing:** `https://www.airbnb.co.in/rooms/1590674098743485986`
**Official Short Link (IG bio):** `https://www.airbnb.com/h/manishree-residency`
**Property ID:** `1590674098743485986` · **Timezone:** `Asia/Kolkata` (`IST`, UTC+05:30)

---

## 1. Live Parameter Verification (Tested in Phase 01, Enforced in Phase 06)

Live test performed on `25 December 2026` navigating directly to:
```text
https://www.airbnb.co.in/rooms/1590674098743485986?check_in=2027-02-10&check_out=2027-02-12&adults=4
```

**Observed live behavior on Airbnb:**
- Booking widget **pre-populated** `Check-in: 2027-02-10`, `Checkout: 2027-02-12`, and **`4 guests`**.
- Passed the same parameters into Airbnb's internal **`Message host`** link.
- Airbnb evaluated real availability (`"Those dates are not available"`) and surfaced exact cancellation terms — confirming we must **never** claim locally selected dates are available.

---

## 2. Supported vs Unsupported Handoff Parameters

| Parameter | Status in `buildVerifiedAirbnbHandoff()` | Validation Rule |
| --- | --- | --- |
| `check_in` (`YYYY-MM-DD`) | **Supported & Verified** | Strict calendar validation (incl. leap years), `>=` IST today, paired with `check_out` |
| `check_out` (`YYYY-MM-DD`) | **Supported & Verified** | Strict calendar validation, `>` `check_in` (`nights >= 1`) |
| `adults` (`1`–`8`) | **Supported & Verified** | Integer strictly inside `1..PROPERTY.maximumGuests` (`8`) |
| `children`, `infants`, `pets` | **Intentionally NOT exposed** | Not verified for property-specific policies (pets are explicitly **not allowed**; avoid unsupported selectors) |
| Invalid / past / partial dates | **Safe fallback** | Omits date query params cleanly and never sends corrupted input; forwards clean `adults` if valid or falls back to base `AIRBNB_URL` |

---

## 3. Known Integration Limitations
1. **No live availability sync:** Without an owner-supplied Airbnb iCal feed or authorized partner API, selectable calendar dates on this site are **strictly for planning**.
2. **No nightly rates or totals:** Prices vary dynamically by date/fees on Airbnb (`₹12,235` observed once for `12–14 Jan 2027`, 4 adults — never hardcoded on the website).
3. **External domain behavior:** Query parameters rely on Airbnb's public web routing; if Airbnb changes its URL contract in the future, updating `buildVerifiedAirbnbHandoff()` in `lib/booking.ts` fixes every CTA sitewide.
4. **No paid reservations executed:** Testing stops strictly at URL inspection / external handoff preview.
5. **Dual-capacity notice:** Website uses live Airbnb **`8` guests** (superseding the older `6`-guest baseline referenced in historical docs). Owner should still reconcile Airbnb's `2 floor mattresses` widget vs `4 extra beds` description.
