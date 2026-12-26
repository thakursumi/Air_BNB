# Final Backend Verification — Manishree Residency

**Audit Date:** 26 December 2026  
**Scope:** `app/api/enquiries/route.ts`, `lib/enquiry.ts`, `app/robots.ts`, `app/sitemap.ts`, `app/error.tsx`, `app/global-error.tsx`. *(No database required or active; `db/schema.ts` is unused starter scaffolding.)*

---

## 1. Live `POST /api/enquiries` Smoke Matrix (Zero Emails Sent)

| Test Case | Request Condition | HTTP Status | `code` | `Cache-Control` | Result |
| --- | --- | :---: | --- | :---: | :---: |
| Cross-origin CSRF block | `Origin: https://evil.example.com` | **`403`** | `forbidden_origin` | `no-store` | **PASS** |
| Malformed JSON body | `"{not-json"` | **`400`** | `invalid_json` | `no-store` | **PASS** |
| Missing required fields | `{ name: "Test" }` | **`400`** | `validation_error` | `no-store` | **PASS** |
| Oversized payload (`20 KB`) | `> 16,000 bytes` | **`413`** | `payload_too_large` | `no-store` | **PASS** |
| Honeypot spam trap | `website: "https://spam.example"` | **`202`** | `accepted` *(silent drop)* | `no-store` | **PASS** |
| Valid payload, unset Resend creds | Synthetic guest (`2027-03-10`–`12`, `2` guests) | **`503`** | `provider_unconfigured` | `no-store` | **PASS** |

## 2. Hardening Controls Verified in Source

- **Same-origin + proxy support:** checks `origin` against `request.url` origin and `x-forwarded-proto://x-forwarded-host`.
- **Server-side validation:** IST-aware `getPropertyTodayIso()`, paired dates, `checkOut > checkIn`, `guests` `1–8`, `.strict()` Zod schema, `1,200`-char message limit.
- **Anti-abuse:** honeypot (`website`), best-effort per-isolate rate limit (`5` req / `15` min per IP, `pruneMap` cap `5,000`), `2`-minute duplicate submission signature guard (`HTTP 409`).
- **Provider timeouts:** Resend host email `AbortSignal.timeout(10000)`; optional guest ack `AbortSignal.timeout(8000)` only when `ENQUIRY_SEND_ACK === "true"` **and** host mail accepted.
- **Reference IDs & logging:** generates `MR-YYMMDD-XXXXXX` reference; logs only non-PII status codes and refs (`[enquiries]`).

## 3. Known Technical Note

- `export const runtime = "edge"` triggers a Next.js `16.5.3` deprecation warning during `next build` (`ISS-024`). Planned post-launch migration: switch to `export const runtime = "nodejs"` once target hosting runtime is confirmed.
