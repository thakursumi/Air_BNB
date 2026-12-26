# Final Enquiry Delivery Report — Manishree Residency

**Audit Date:** 26 December 2026  
**Status:** **BLOCKED FOR LIVE DELIVERY** *(Frontend, validation, security & graceful fallback verified; production email credentials unset — zero unsolicited emails sent).*

---

## 1. Current Delivery Status Matrix

| Stage | Status | Evidence |
| --- | :---: | --- |
| Frontend form rendering & UX (`/contact`) | **PASS** | `contact-1440.png`, `contact-390.png` |
| Client-side inline validation & alerts | **PASS** | `contact-validation-1440.png`: `4` `aria-invalid="true"` + live `role="alert"` |
| Server-side Zod validation & XSS/CRLF escaping | **PASS** | `scripts/test-enquiry.mjs` (**5/5**) |
| Origin CSRF / 16 KB limit / honeypot checks | **PASS** | `403`, `413`, `202` silent accept |
| Missing-credential graceful fallback | **PASS** | Returns HTTP **`503`** (`provider_unconfigured`) and directs guests to Airbnb |
| Resend API live acceptance (`providerRes.ok`) | **NOT VERIFIED / BLOCKED** | `RESEND_API_KEY`, `ENQUIRY_TO_EMAIL`, `ENQUIRY_FROM_EMAIL` unset locally |
| Real inbox delivery verification | **NOT VERIFIED / BLOCKED** | Requires owner Resend domain DNS verification (SPF/DKIM) + authorized test inbox |
| Optional guest acknowledgement email | **DISABLED** | `ENQUIRY_SEND_ACK` defaults to `false` until explicitly approved by owner |

## 2. Distinction Between Acceptance vs Inbox Delivery

When Resend credentials are later supplied in Vercel Production secrets:
- **Provider acceptance (`HTTP 200`, `code: "accepted"`, `MR-YYMMDD-XXXXXX`)** confirms only that `api.resend.com` accepted the request.
- **Inbox delivery** must be separately verified by submitting one authorized synthetic test enquiry to an owner-approved inbox (checking Spam/Junk, `Reply-To`, HTML + plain-text rendering, and DKIM/SPF headers).

## 3. Exact Environment Variables Required (`docs/69`)

- `RESEND_API_KEY` — Resend secret key (server-only)
- `ENQUIRY_TO_EMAIL` — single verified owner inbox (after resolving `ISS-006`)
- `ENQUIRY_FROM_EMAIL` — verified domain sender (e.g., `Manishree Residency Enquiries <enquiries@yourdomain.com>`)
- `ENQUIRY_SEND_ACK` — optional (`"true"` only if owner approves automated guest acks)
