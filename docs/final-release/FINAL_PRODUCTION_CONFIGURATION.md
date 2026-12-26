# Final Production Configuration — Manishree Residency

**Audit Date:** 26 December 2026  
**Target Platform:** Vercel (`vercel.json` → `framework: "nextjs"`, `buildCommand: "next build"`).

---

## 1. Environment Variables Reference (`.env.example`)

| Variable | Scope | Required for Launch? | Default / Example | Purpose |
| --- | :---: | :---: | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public | Recommended once custom domain live | `https://airbnb-lime-one.vercel.app` | Canonical URLs, `sitemap.xml`, `robots.txt`, `og:url`, JSON-LD |
| `RESEND_API_KEY` | **Server-only Secret** | **Yes** (for live form email) | *(unset — never commit)* | Authenticates `POST https://api.resend.com/emails` |
| `ENQUIRY_TO_EMAIL` | **Server-only** | **Yes** (for live form email) | *(single owner-approved inbox)* | Recipient for guest enquiry emails |
| `ENQUIRY_FROM_EMAIL` | **Server-only** | **Yes** (for live form email) | `Manishree Residency Enquiries <enquiries@verified-domain>` | Verified Resend sender identity |
| `ENQUIRY_SEND_ACK` | Server-only | Optional | `false` | Enables automated guest ack only when `"true"` |
| `VERCEL_ENV` | Auto (Vercel) | Automatic | `production` / `preview` | `app/robots.ts` disallows indexing on non-production previews |

## 2. Verified Framework & Header Configuration

- `next.config.ts`: `poweredByHeader: false`, `turbopack.root: process.cwd()`, `images: { unoptimized: true, dangerouslyAllowSVG: false }`, full CSP + HSTS + `nosniff` + `DENY` + `Referrer-Policy` + `COOP` + `Permissions-Policy`.
- `Cache-Control` rule precedence verified:
  1. `/fonts/:path*` → `public, max-age=31536000, immutable`
  2. `/images/:path*` → `public, max-age=86400, stale-while-revalidate=604800`
  3. `/images/thumbs/:path*` *(must follow `/images/:path*`)* → `public, max-age=604800, stale-while-revalidate=86400`
  4. `/api/enquiries` → `no-store`
- Node version note: Set Vercel Project Node version to **22.x LTS** (matches `engines.node >=22.13.0`; `next build` passes on both Node 20 & 22).
