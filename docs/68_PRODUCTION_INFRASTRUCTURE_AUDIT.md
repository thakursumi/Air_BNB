# 68 — Production Infrastructure & Caching Audit (Phase 11)

## 1. Deployment Configuration Matrix

| Component | Current Configuration | Status / Note |
| --- | --- | --- |
| Vercel config (`vercel.json`) | `framework: "nextjs"`, `buildCommand: "next build"` | Clean & authoritative |
| Next.js runtime (`next.config.ts`) | `poweredByHeader: false`, `images: { unoptimized: true, dangerouslyAllowSVG: false }`, `turbopack.root` | Ready for Vercel / static+edge |
| `/api/enquiries` runtime | `export const runtime = "edge"` | Works today; Next.js 16 emits deprecation warning (`ISS-024`) — plan move to `"nodejs"` runtime in post-launch hardening |
| Dual starter config | `vite.config.ts` / `.openai/hosting.json` / `worker/index.ts` exist alongside Vercel | `npm run build` (Vinext) fails on Node 20 (`ISS-003`); Vercel uses `next build` directly (passes cleanly on Node 20 & 22) |
| Live Vercel state | `https://airbnb-lime-one.vercel.app/` (`HTTP/2 200`, `bom1` cache HIT) | **Currently serving stale pre-Phase-01 build** (missing new UI, Phase 10.5 imagery, and Phase 11 security headers) |

## 2. Verified `Cache-Control` Headers (Rule Order Verified)

| Path Pattern | `Cache-Control` Header | Rationale |
| --- | --- | --- |
| `/fonts/:path*` | `public, max-age=31536000, immutable` | Self-hosted WOFF2 fonts never mutate under same filename |
| `/images/thumbs/:path*` | `public, max-age=604800, stale-while-revalidate=86400` | 7-day cache for lightweight gallery thumbnails |
| `/images/:path*` | `public, max-age=86400, stale-while-revalidate=604800` | 1-day cache + 7-day SWR so future owner photo swaps propagate rapidly |
| `/api/enquiries` | `no-store` | Never caches confidential enquiry responses |

*(Verified header precedence after placing `/images/thumbs/:path*` after `/images/:path*` in `next.config.ts`.)*

## 3. Monitoring & Analytics Readiness

- **Zero unauthorized third-party trackers or cookies installed** (matching `/privacy`).
- Local zero-PII custom browser event `manishree:booking` already fires on booking interactions (remains client-only until owner attaches an approved analytics provider).
- Optional free post-launch addition: Vercel Web Analytics / Speed Insights (requires owner approval in Vercel dashboard).
- **Never** log guest names, emails, phones, or message bodies to analytics or error monitors.

## 4. Third-Party & Privacy Surface

| External Origin | Trigger | Notes |
| --- | --- | --- |
| `airbnb.co.in` | User clicks booking / listing links | External handoff only (`noopener noreferrer`) |
| `instagram.com` | User clicks Instagram links | External link only |
| `maps.google.com` / `google.com/maps` | Click-to-load iframe or external link | Zero requests sent on initial page load |
| `api.resend.com` | Server-side `POST /api/enquiries` only | Only called when owner configures Resend env vars |
| Google Fonts / CDNs | **None** | All fonts & images are 100% self-hosted |
