# 46 — Phase 09 End-to-End Test Matrix (30 Scenarios)

*Honest log — every scenario marks exact verification method and status (`PASS`, `UNVERIFIED`, or `NOT TESTED`).*

| # | Scenario | Verification Method | Result |
| --- | --- | --- | --- |
| 1 | Submit valid synthetic enquiry (no creds) | Live HTTP `curl` + live browser QA | **PASS** (HTTP `503`, honest banner, zero fake success) |
| 2 | Reject missing required fields | Unit test + live browser empty submit | **PASS** (inline `role="alert"` + `aria-invalid`) |
| 3 | Reject malformed email | Unit test + live HTTP `400` | **PASS** |
| 4 | Reject invalid guest count (`9`) | Unit test + live HTTP `400` | **PASS** |
| 5 | Reject invalid date range (past/partial/reversed/same-day) | Unit test + live HTTP `400` | **PASS** |
| 6 | Reject oversized message (`> 1200` chars) | Unit test (`validateEnquiryPayload`) | **PASS** |
| 7 | Reject invalid JSON / `> 16 KB` / unexpected keys / cross-origin | Live HTTP `400`, `413`, `400`, `403` | **PASS** |
| 8 | Reject missing consent | Unit test + live HTTP `400` + browser inline alert | **PASS** |
| 9 | Verify honeypot silent acceptance | Live HTTP `202` (`website` populated) | **PASS** |
| 10 | Verify rate limiting (`5 / 15 min / IP`) | Code audit (`route.ts`) | **PASS (code-audited)** *(per-isolate `Map`)* |
| 11 | Verify duplicate-submission signature guard | Unit test (`computeSubmissionSignature`) | **PASS** *(2-min TTL in `route.ts`)* |
| 12 | Simulate network failure | Code audit (`catch` retains form values) | **PASS (code-audited)** |
| 13 | Simulate email-provider failure (`502`) | Code audit (`!providerRes.ok` → `502`) | **PASS (code-audited)** |
| 14 | Verify missing-provider-configuration (`503`) | Live HTTP `curl` + live browser QA | **PASS** |
| 15 | Live Resend provider acceptance (`2xx`) | Requires `RESEND_API_KEY` + sender domain | **UNVERIFIED (missing credentials)** |
| 16 | Actual test-inbox delivery | Requires credentials + owner-approved inbox | **UNVERIFIED (missing credentials)** |
| 17 | Verify host HTML + text email template & XSS/CRLF safety | Unit test (`scripts/test-enquiry.mjs`) | **PASS** |
| 18 | Verify guest acknowledgement template | Unit test (`scripts/test-enquiry.mjs`) | **PASS** *(gated by `ENQUIRY_SEND_ACK=true`)* |
| 19 | Verify booking data prefill (`/contact?checkIn=...`) | Live browser QA (`15 Feb – 18 Feb`, `4 guests`) | **PASS** |
| 20 | Verify Airbnb links & fallback query transfer | Live browser QA (`check_in`/`check_out`/`adults`) | **PASS** |
| 21 | Approved WhatsApp links | Intentionally omitted (`ISS-006` 3 conflicting numbers) | **N/A (awaiting owner number)** |
| 22 | Verify Instagram link | Live browser QA + code audit | **PASS** |
| 23 | Verify `#contact-faq` keyboard/click accordion | Live browser QA (`Enter` collapse/expand) | **PASS** |
| 24 | Verify global `SiteFooter` links & layout | Live browser QA (`1440×900` & `390×844`) | **PASS** *(minor wrap WARN on `360px`)* |
| 25 | Verify `/privacy` and `/terms` accuracy | Live browser QA (`25 December 2026`, `mr-booking-draft-v1`, banner) | **PASS** |
| 26 | Verify keyboard accessibility | Live browser QA (`aria-invalid`, `aria-describedby`, `Enter`) | **PASS** |
| 27 | Verify reduced-motion rules | CSS audit (`app/phase09-contact.css`) | **PASS (code-audited; OS toggle untested)** |
| 28 | Verify mobile layout & `MobileBookingBar` suppression | Live browser QA (`390×844` & `360×800`) | **PASS** |
| 29 | Check console errors | Live browser QA (`0` app errors; 1 intentional `503`) | **PASS** |
| 30 | Check production build | `npx next build` (`12/12` static + `/api/enquiries`) | **PASS** |
