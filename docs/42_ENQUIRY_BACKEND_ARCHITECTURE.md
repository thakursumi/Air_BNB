# 42 — Enquiry Backend Architecture (`POST /api/enquiries`)

- **Shared validation & templates:** [lib/enquiry.ts](file:///Users/sumitthakur/Documents/property25/Air_BNB/lib/enquiry.ts)
- **Route handler:** [app/api/enquiries/route.ts](file:///Users/sumitthakur/Documents/property25/Air_BNB/app/api/enquiries/route.ts) (`runtime = "edge"` — deprecation warning tracked in `ISS-024` / Phase 10)
- **Environment template:** [.env.example](file:///Users/sumitthakur/Documents/property25/Air_BNB/.env.example)

## Request Processing Lifecycle
1. **Origin / CSRF check:** Validates `Origin` against request origin and `x-forwarded-host` (`403 forbidden_origin`).
2. **Body size cap:** Rejects raw bodies `> 16,000` bytes (`413 payload_too_large`).
3. **JSON parsing:** Rejects malformed payloads (`400 invalid_json`).
4. **Strict Zod + IST date validation:** Rejects unexpected keys (`.strict()`), malformed emails, CRLF/control chars, guests outside `1..8`, partial date pairs, past IST dates (`getPropertyTodayIso()`), reversed/same-day dates, messages `> 1,200` chars, missing consent (`400 validation_error` + `fieldErrors`).
5. **Honeypot:** Non-empty `website` returns silent `202 { ok: true, code: "accepted" }` without calling provider.
6. **Best-effort rate limiter & duplicate guard:** Per-isolate `Map` (`5 req / 15 min / IP` → `429`, `2 min` signature TTL → `409`). *Not distributed across serverless instances.*
7. **Provider configuration check:** Verifies `RESEND_API_KEY`, `ENQUIRY_TO_EMAIL`, `ENQUIRY_FROM_EMAIL` (`503 provider_unconfigured` — never fakes success).
8. **Host email dispatch:** Generates `MR-YYMMDD-XXXXXX` reference ID, sends HTML + plain-text email (`escapeHtml()`, validated `reply_to`) via Resend with `AbortSignal.timeout(10000)`. Logs only event + ref + status (zero PII).
9. **Optional guest acknowledgement:** Runs **only** if `ENQUIRY_SEND_ACK === "true"` AND host email returned `2xx` (`AbortSignal.timeout(8000)`). Never promises response time or claims the host read the message.
10. **Storage:** **None.** Zero database persistence, matching `/privacy`.
