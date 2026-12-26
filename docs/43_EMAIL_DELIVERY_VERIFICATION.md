# 43 — Email Delivery Verification Status

**Verification Date:** 25 December 2026

| Check | Status | Evidence |
| --- | --- | --- |
| Local `.env*` files present | **Absent** | `ls -la .env*` returned no files |
| `RESEND_API_KEY` configured | **Unconfigured** | Not set locally |
| `ENQUIRY_TO_EMAIL` configured | **Unconfigured** | Not set locally |
| `ENQUIRY_FROM_EMAIL` configured | **Unconfigured** | Not set locally |
| `ENQUIRY_SEND_ACK` enabled | **Default `false`** | Optional owner opt-in |
| Missing-credentials behavior | **Verified (`503`)** | Live `curl` & UI test confirm honest `503` + Airbnb fallback (no fake success) |
| Host HTML + text template rendering | **Verified (unit test)** | `scripts/test-enquiry.mjs` verifies reference ID, escaping, and non-reservation disclaimer |
| Guest ack template rendering | **Verified (unit test)** | `scripts/test-enquiry.mjs` verifies non-reservation wording & Airbnb link |
| **Provider acceptance (live Resend)** | **Unverified — awaiting owner credentials** | Cannot test live API without `RESEND_API_KEY` & verified sender domain |
| **Actual inbox delivery** | **Unverified — awaiting owner credentials & test inbox authorization** | No unsolicited emails sent |

## Steps to Activate Live Delivery
1. Verify sender domain in Resend (`DNS SPF/DKIM`).
2. Set server-only env vars (`RESEND_API_KEY`, `ENQUIRY_TO_EMAIL`, `ENQUIRY_FROM_EMAIL`, optional `ENQUIRY_SEND_ACK=true`) in Vercel / deployment secrets.
3. Submit **one** authorized synthetic test enquiry to an approved test inbox and verify both provider `2xx` acceptance and inbox receipt separately.
