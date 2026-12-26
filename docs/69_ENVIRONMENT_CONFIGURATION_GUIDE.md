# 69 — Environment Configuration Guide (Phase 11)

**Source Template:** `.env.example` (contains zero real credentials; `.env` & `.env.*` are gitignored).

---

## 1. Environment Variables Reference

| Variable | Scope | Required? | Default / Example | Purpose |
| --- | :---: | :---: | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public & Server | Recommended | `https://airbnb-lime-one.vercel.app` | Canonical base URL for `canonical`, `sitemap.xml`, `robots.txt`, `og:url`, and JSON-LD `@graph`. Set to custom domain (no trailing slash) once DNS is live. |
| `RESEND_API_KEY` | **Server-only** | For live enquiries | *(secret)* | Resend API key used by `POST /api/enquiries`. **Never** prefix with `NEXT_PUBLIC_`. |
| `ENQUIRY_TO_EMAIL` | **Server-only** | For live enquiries | *(private owner email)* | Inbox receiving guest enquiries. Never exposed to browser bundles. |
| `ENQUIRY_FROM_EMAIL` | **Server-only** | For live enquiries | `Manishree Residency Enquiries <enquiries@your-verified-domain.com>` | Verified sender domain/address configured in Resend (SPF + DKIM verified). |
| `ENQUIRY_SEND_ACK` | **Server-only** | Optional | `false` | Set `"true"` only if owner approves automated guest confirmation emails after host email acceptance. |
| `VERCEL_ENV` | System (Vercel) | Automatic | `production` / `preview` / `development` | Automatically blocks search indexing (`Disallow: /`) on non-production preview deployments via `app/robots.ts`. |

## 2. Behavior When Unconfigured

- When `RESEND_API_KEY`, `ENQUIRY_TO_EMAIL`, or `ENQUIRY_FROM_EMAIL` is unset, `POST /api/enquiries` returns **HTTP `503`** (`code: "provider_unconfigured"`) and the UI gracefully guides guests to message the host on Airbnb. Zero enquiries are lost silently or falsely marked as delivered.
- When `NEXT_PUBLIC_SITE_URL` is unset, `SITE_URL` falls back cleanly to `https://airbnb-lime-one.vercel.app`.

## 3. Vercel Production Setup Steps (Owner Action)

1. Open Vercel → Project Settings → Environment Variables.
2. Add `NEXT_PUBLIC_SITE_URL` once your custom domain is active (Production scope).
3. Verify sending domain DNS (SPF/DKIM) inside Resend, then add `RESEND_API_KEY`, `ENQUIRY_TO_EMAIL`, and `ENQUIRY_FROM_EMAIL` as **encrypted Production-only** secrets.
4. Trigger a clean redeploy.
5. Submit **one** synthetic test enquiry and distinguish **Resend dashboard acceptance** from **verified inbox receipt** (check spam/junk).
6. Never commit `.env.local` or paste API keys into chat, tickets, or screenshots.
