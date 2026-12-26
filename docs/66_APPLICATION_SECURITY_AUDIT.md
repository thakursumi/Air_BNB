# 66 — Application Security Audit (Phase 11)

**Audit Date:** 26 December 2026  
**Framework Baseline:** OWASP Top 10 / Cheat Sheet Series (authorized local verification only — zero destructive tests against production).

---

## 1. HTTP Security Headers (`next.config.ts`)

Verified on local `next@16.5.3` production server (`curl` / `fetch`):

| Header | Configured Value | Status |
| --- | --- | --- |
| `Content-Security-Policy` | `default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; frame-src https://maps.google.com https://www.google.com; connect-src 'self'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; object-src 'none'; upgrade-insecure-requests` | **Verified** (`0` CSP violations across 8 routes) |
| `X-Content-Type-Options` | `nosniff` | **Verified** |
| `X-Frame-Options` | `DENY` | **Verified** |
| `Referrer-Policy` | `strict-origin-when-cross-origin` | **Verified** |
| `Cross-Origin-Opener-Policy` | `same-origin-allow-popups` | **Verified** |
| `Permissions-Policy` | `camera=(), microphone=(), geolocation=()` | **Verified** |
| `Strict-Transport-Security` | `max-age=63072000; includeSubDomains; preload` | **Verified** |
| `X-Powered-By` | Removed (`poweredByHeader: false`) | **Verified (`null`)** |

> **CSP trade-off note:** `'unsafe-inline'` on `script-src` and `style-src` is required for static prerendered Next.js hydration payloads, JSON-LD `<script>`, and React/Radix inline style attributes without switching every page to dynamic SSR nonce middleware.  
> **Live Vercel gap:** As of 26 Dec 2026, `https://airbnb-lime-one.vercel.app/` serves an older pre-Phase-01 build lacking CSP, `nosniff`, `X-Frame-Options`, `Referrer-Policy`, `COOP`, and `Permissions-Policy`. Deploying Phase 11 closes this gap immediately.

---

## 2. OWASP Control Checklist

| Risk Category | Status | Control / Evidence |
| --- | --- | --- |
| **XSS / Unsafe HTML** | Mitigated | Zero unescaped user HTML; enquiry email templates escape HTML (`test-enquiry.mjs` PASS); JSON-LD uses static/trusted constants only |
| **Injection / Email CRLF** | Mitigated | Zod regex rejects `\r\n` & control chars in name/email; `reply_to` validated |
| **CSRF / Cross-Origin POST** | Mitigated | `Origin` matched against `request.url` origin and `x-forwarded-host` (`403` verified) |
| **Payload DoS** | Mitigated | `ENQUIRY_MAX_BODY_BYTES = 16_000` (`413` verified on 25 KB payload) |
| **Spam / Bot Abuse** | Mitigated | Silent honeypot (`website` field → HTTP `202` verified), 2-min duplicate guard (`409`), best-effort per-isolate rate limit (`5 / 15 min`) |
| **Sensitive Data Exposure** | Mitigated | Zero PII logged; zero DB storage of enquiries; `Cache-Control: no-store` on `/api/enquiries` |
| **Client-Side Secret Exposure** | Clean | Grep scan across `app/`, `components/`, `lib/` (excluding `app/api/`) returned **`0` matches** |
| **Error / Stack Trace Leakage** | Mitigated | Branded `app/error.tsx` & `app/global-error.tsx` expose zero stack traces (only generic `digest` logged) |
| **Open Redirects / External Links** | Clean | All external links use fixed constants (`AIRBNB_URL`, `INSTAGRAM_URL`, encoded Google Maps search URLs) with `rel="noopener noreferrer"` |
| **Image Proxy SSRF / SVG RCE** | Mitigated | `images: { unoptimized: true, dangerouslyAllowSVG: false }` + upgraded `next@16.5.3` |

---

## 3. Verified `POST /api/enquiries` Smoke Tests (Local Only, Zero Real Emails Sent)

| Test Case | Expected | Actual |
| --- | :---: | :---: |
| Cross-origin `Origin: https://evil.example` | `403` | **`403`** ✅ |
| Malformed JSON body | `400` | **`400`** ✅ |
| Missing required fields | `400` | **`400`** ✅ |
| Oversized 25 KB payload | `413` | **`413`** ✅ |
| Valid payload + filled honeypot (`website`) | `202` | **`202` `{"ok":true,"code":"accepted"}`** ✅ |
| Valid synthetic payload, unconfigured Resend | `503` | **`503` `provider_unconfigured`** ✅ |

## 4. Known Residual Security Limitations

- **Best-effort in-memory rate limit:** Resets on cold starts and does not synchronize across multiple serverless isolates. Recommend Upstash Redis / Vercel WAF rate limiting once live traffic warrants it.
- **No external penetration test conducted** (local/static review only).
