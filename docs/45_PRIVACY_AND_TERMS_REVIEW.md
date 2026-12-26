# 45 — Privacy Policy & Website Terms Alignment Review

**Review Date:** 25 December 2026
**Status:** Updated to match implemented site behavior — **draft pending owner / qualified legal review** (e.g. India DPDP Act 2023 applicability).

## Corrections Applied
1. **`app/privacy/page.tsx` (`26 Oct 2026` → `25 Dec 2026`):**
   - Explicitly lists `category` field and explicit privacy consent.
   - Accurately describes Resend email forwarding when configured, zero website database storage, and `503` unconfigured fallback.
   - Added disclosure for `sessionStorage` booking draft (`mr-booking-draft-v1`), local zero-PII `manishree:booking` events, and click-to-load Google Maps Embed (zero Google requests until opt-in).
2. **`app/terms/page.tsx` (`26 Oct 2026` → `25 Dec 2026`):**
   - Clarifies independent website vs enquiries vs official Airbnb bookings (not endorsed by Airbnb).
   - Notes manually maintained property snapshots (`25 December 2026`).
   - Documents photography / AI-generated illustration rights & CC BY 2.5 destination attribution.
   - Retains visible `"For the owner:"` review banner (`ISS-028`) until owner legal sign-off.

## Owner Legal Decisions Pending
- Final approved business contact / grievance email for privacy requests.
- Confirmation of whether enquiry email retention window should be stated explicitly once Resend is active.
- Removal of `"For the owner:"` draft banner on `/terms` only after legal sign-off.
