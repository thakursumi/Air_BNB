# Final Performance Report — Manishree Residency

**Audit Date:** 26 December 2026  
**Source Artifacts:** `outputs/phase11/lh-*.json`, `outputs/phase10-5/optimization-metrics.json`, `.next/static/chunks/`.  
**Environment:** Local `next start` (`127.0.0.1`, Node `v20.20.2`, Headless Chrome `159.0`, **no Brotli/CDN edge compression**).

---

## 1. Lighthouse Results (Baseline `next@16.3.4` vs Final `next@16.5.3`)

| Preset / Metric | Baseline | Final Quiet Run | Delta / Notes |
| --- | :---: | :---: | --- |
| **Desktop Performance** | `100` | **`99`** | `-1` (normal variance) |
| **Desktop Accessibility** | `93` | **`100`** | **`+7`** ✅ |
| **Desktop Best Practices** | `100` | **`100`** | `0` ✅ |
| **Desktop SEO** | `100` | **`100`** | `0` ✅ |
| Desktop LCP / CLS / FCP / TBT / SI | `0.8 s / 0.004 / 0.3 s / 0 ms / 0.4 s` | **`0.8 s / 0.004 / 0.3 s / 0 ms / 0.3 s`** | `render-blocking` `60 ms → 0 ms` |
| Desktop Total Byte Weight | `1,113 KiB` | **`914 KiB`** | **`-199 KiB (-17.9%)`** |
| **Mobile Performance** | `88` | `83` *(Run 1: `85`; Contended Run 2: `58`)* | All runs reported transparently; **target `≥90` to re-check on Vercel Edge** |
| **Mobile Accessibility** | `93` | **`100`** | **`+7`** ✅ |
| **Mobile Best Practices** | `100` | **`100`** | `0` ✅ |
| **Mobile SEO** | `100` | **`100`** | `0` ✅ |
| Mobile LCP / CLS / FCP / TBT / SI | `4.0 s / 0 / 1.2 s / 20 ms / 1.4 s` | `4.3 s / 0 / 1.3 s / 160 ms / 1.5 s` | Total `771 → 783 KiB` (`CLS 0` rock solid) |

*(Unthrottled Playwright lab vitals recorded in Phase 11: Desktop `LCP 180 ms`, `CLS 0.0036`, `0` long tasks; Mobile `LCP 244 ms`, `CLS 0.0000`, `0` long tasks. Field INP requires real-user CrUX/Speed Insights data post-launch — not fabricated.)*

## 2. Asset & Bundle Footprint Verified Directly

- **CSS Chunk:** `1` combined file (`.next/static/chunks/1rlyhq38k5ll8.css`), **`348,548 B` raw** (~45–55 KiB Brotli/Gzip — primary cause of simulated local mobile LCP `4.0–4.3 s` without edge compression).
- **JS Chunks (all routes combined):** `24` files, **`1,094,647 B` raw** (route-split by Next.js App Router).
- **Images Optimization:** `34` curated assets optimized `18,290,999 B → 4,587,992 B` (**`-74.9%`**); `34` thumbnails **`667,030 B`**; `HomeLucknow` switched from `389 KB` panorama to lightweight thumbnails.
- **Font Loading:** Self-hosted WOFF2 only; **2** critical preloads (`cormorant-regular.woff2`, `dm-sans-latin.woff2`); zero external font CDN calls.
- **Caching Verified:** `/fonts/:path*` → `max-age=31536000, immutable`; `/images/thumbs/:path*` → `max-age=604800, stale-while-revalidate=86400`; `/images/:path*` → `max-age=86400, stale-while-revalidate=604800`; `/api/enquiries` → `no-store`.

## 3. Post-Deploy Performance Actions

1. Run **PageSpeed Insights** (mobile & desktop) directly on deployed Vercel Edge URL with Brotli compression enabled.
2. Monitor real-user LCP/CLS/INP via optional free Vercel Speed Insights (owner approval required).
3. Future optimization opportunity: trim unused CSS from `app/globals.css` legacy rules & unused starter `components/ui/*` (`ISS-023`) to shrink the `348 KB` raw CSS bundle further.
