# 63 — Core Web Vitals Report (Phase 11)

**Environment:** Local Next.js `16.5.3` production build (`next start`), headless Google Chrome on macOS.  
**Important distinction:** Values below are **laboratory measurements** (Playwright unthrottled + Lighthouse simulated throttling), **not** real-user field CrUX data (INP requires real user interactions in production).

---

## 1. Laboratory Core Web Vitals Summary (`/`)

| Metric | Target | Unthrottled Lab (Desktop) | Unthrottled Lab (Mobile) | Lighthouse Desktop (Final) | Lighthouse Mobile (Quiet Final) |
| --- | :---: | :---: | :---: | :---: | :---: |
| **LCP** | `≤ 2.5 s` | **`180 ms`** | **`244 ms`** | **`0.8 s`** ✅ | `4.3 s` ⚠️ *(simulated slow-4G / 4× CPU)* |
| **CLS** | `≤ 0.1` | **`0.0036`** | **`0.0000`** | **`0.004`** ✅ | **`0.000`** ✅ |
| **FCP** | `≤ 1.8 s` | — | — | **`0.3 s`** ✅ | **`1.3 s`** ✅ |
| **TBT** *(INP lab proxy)* | `≤ 200 ms` | `0` long tasks | `0` long tasks | **`0 ms`** ✅ | **`160 ms`** ✅ |
| **Speed Index** | `≤ 3.4 s` | — | — | **`0.3 s`** ✅ | **`1.5 s`** ✅ |

## 2. LCP Element & Root-Cause Breakdown

- **LCP Element:** Hero `<picture>` image (`IMG.cinematic-hero-img.cinematic-hero-img-fill`) — `74 KB` WebP on desktop (`hero-sanctuary-desktop.webp`), `57 KB` WebP on mobile (`hero-sanctuary-mobile.webp`).
- **Optimizations Applied:**
  - `fetchPriority="high"`, `loading="eager"`, `decoding="sync"` on LCP hero.
  - Removed hero fade/scale entrance animation on mobile (`min-width: 769px` desktop only) and kept `<h1>` at `opacity: 1` immediately.
  - Removed `cormorant-italic.woff2` preload competition so only 2 core fonts (`cormorant-regular.woff2`, `dm-sans-latin.woff2`) preload.
  - Added native `srcSet` (`thumbs/*.webp`) on `HomeSpaces` & `HomeIntro` and switched `HomeLucknow` row thumbs to `public/images/thumbs/*.webp` (cutting `uses-responsive-images` waste).
- **Why Simulated Mobile LCP Reads `4.3 s` Locally:** Next.js local loopback serves the combined `347 KB` CSS bundle uncompressed (without Vercel Edge Brotli/HTTP-3) alongside React 19 hydration JS under Lighthouse's `1.6 Mbps` / `4×` CPU simulation. Once deployed on Vercel Edge with Brotli compression and HTTP/2/3, re-measure via PageSpeed Insights and attach Vercel Speed Insights if authorized.

## 3. Field Data / INP Note

- No real-user INP field data exists yet (project is pre-launch on local/preview URLs). Main-thread long tasks measured `0` unthrottled and `0 ms` TBT on desktop Lighthouse.
