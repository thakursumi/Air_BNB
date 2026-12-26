# 44 — Contact & Enquiry Security Audit

| Threat Vector | Control Implemented | Residual Risk / Recommendation |
| --- | --- | --- |
| **Unexpected / mass-assignment fields** | Zod `.strict()` rejects extra keys (`400`) | None |
| **XSS inside HTML emails** | `escapeHtml()` escapes `&`, `<`, `>`, `"`, `'` across all user fields | Unit-tested with `<img src=x onerror=...>` |
| **Email header / CRLF injection** | Rejects `[\r\n\u0000-\u001F\u007F]` in `name`/`email`; sanitizes subject | Verified in `scripts/test-enquiry.mjs` |
| **CSRF / cross-origin POST** | Checks `Origin` vs request origin & `x-forwarded-host` (`403`) | Live `curl` tested |
| **Oversized payload DoS** | Hard `16,000`-byte body cap (`413`) + field `maxLength` | Live `curl` tested |
| **Automated spam / double-submit** | Honeypot (`202` silent), `2 min` duplicate hash (`409`), `5 / 15 min` IP limit (`429`) | In-memory `Map` is per-isolate — add Upstash Redis / Cloudflare Turnstile in Phase 10+ if spam arises |
| **Secret leakage** | Server-only `process.env`; zero secrets in repo or `.env.example` | Verified clean |
| **PII leakage in logs / analytics** | Logs print only event name, `ref`, and status code; analytics fires zero-PII events | Audited |
| **No-store caching** | `Cache-Control: no-store` on all responses | Verified |
| **Stack traces / internal leaks** | Generic error copy returned on unexpected JSON / provider errors | Audited |
