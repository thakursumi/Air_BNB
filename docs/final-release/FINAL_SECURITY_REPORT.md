# Final Security Report — Manishree Residency

**Audit Date:** 26 December 2026  
**Testing Scope:** Non-destructive local static analysis, `npm audit`, live header inspection, and API smoke tests. *(No claim of "100% vulnerability-free" is made.)*

---

## 1. HTTP Security Headers (Verified Locally vs Live Vercel)

| Header | Local `next@16.5.3` Build | Live `airbnb-lime-one.vercel.app` (26 Dec 2026) |
| --- | :---: | :---: |
| `Content-Security-Policy` | `default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; frame-src https://maps.google.com https://www.google.com; connect-src 'self'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; object-src 'none'; upgrade-insecure-requests` | **MISSING** *(stale deploy)* |
| `Strict-Transport-Security` | `max-age=63072000; includeSubDomains; preload` | Present |
| `X-Content-Type-Options` | `nosniff` | **MISSING** *(stale deploy)* |
| `X-Frame-Options` | `DENY` | **MISSING** *(stale deploy)* |
| `Referrer-Policy` | `strict-origin-when-cross-origin` | **MISSING** *(stale deploy)* |
| `Cross-Origin-Opener-Policy` | `same-origin-allow-popups` | **MISSING** *(stale deploy)* |
| `Permissions-Policy` | `camera=(), microphone=(), geolocation=()` | **MISSING** *(stale deploy)* |
| `X-Powered-By` | Removed (`null`) | Removed |

*CSP Violations observed across all 8 routes in Playwright:* **`0`**.

## 2. Application Security Controls Verified

- **Secrets & Environment:** `0` secret patterns detected across source files; `.env*` gitignored; server-only `RESEND_API_KEY`, `ENQUIRY_TO_EMAIL`, `ENQUIRY_FROM_EMAIL` never referenced in client bundles.
- **XSS / Injection / CSRF:**
  - Strict Zod `.strict()` schema rejects unexpected keys, oversized bodies (`413` above `16,000` bytes), invalid dates, and bad email/phone formats (`400`).
  - CRLF header-injection blocked and HTML email content escaped (`test-enquiry.mjs` **PASS**).
  - JSON-LD `<script>` tags now escape `<` as `\u003c` (**Phase 12 fix**).
  - Same-origin + `x-forwarded-host` check rejects cross-origin `POST /api/enquiries` with HTTP `403`.
  - Next.js Image Optimization disabled (`unoptimized: true`, `dangerouslyAllowSVG: false`) reducing SSRF/SVG attack surface.
- **Privacy & PII:** Zero database storage, zero PII logging (`[enquiries]` logs codes/refs only), zero third-party analytics trackers, click-to-load Google Maps (`0` Google requests until clicked), no private street address or GPS coordinates exposed.

## 3. Dependency Security (`npm audit`, 26 Dec 2026)

`{"info": 0, "low": 1, "moderate": 18, "high": 14, "critical": 3, "total": 36}` — down from `37` (`4` critical) after safely upgrading `next` & `eslint-config-next` **`16.3.4 → 16.5.3`** (patching `GHSA-vcvr-r3jv-pc5j`).

Remaining **3 criticals** (`react-server-dom-webpack` dev/starter `@vitejs/plugin-rsc`, `vite@8.0.13` Windows-only dev advisory, `cross-spawn` Windows batch dev tooling) and `zod@3.25.76` (high, mitigated by `16 KB` body cap + `.max()` rules) are documented in [docs/67_DEPENDENCY_SECURITY_REPORT.md](file:///Users/sumitthakur/Documents/property25/Air_BNB/docs/67_DEPENDENCY_SECURITY_REPORT.md). Blind `npm audit fix --force` was intentionally **not** run.

## 4. Remaining Security & Ops Gaps

1. Live Vercel deployment must be updated to ship Phase 11/12 headers and `next@16.5.3`.
2. In-memory rate limiting (`5` req / `15` min) and `2`-min duplicate guard reset across serverless isolates (`ISS-024`) — acceptable for low-volume homestay enquiries; upgrade to Upstash/Redis only if abuse emerges.
3. Optional post-launch hardening: replace `'unsafe-inline'` in CSP `script-src` with per-request nonces if switching off static prerendering.
