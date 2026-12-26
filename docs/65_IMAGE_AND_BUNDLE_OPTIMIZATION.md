# 65 — Image, Font & Bundle Optimization Report (Phase 11)

## 1. Image Pipeline (Cumulative Phases 05 + 10.5 + 11)

- **34 catalogued media records** pre-optimized by `scripts/optimize-media.mjs` (`sharp@0.35.4`): **18.29 MB → 4.59 MB (`-74.9%`)**.
- **34 responsive thumbnails** (`public/images/thumbs/*.webp`): **651 KB total** (`~19 KB` avg).
- **Phase 11 Runtime Delivery Improvements:**
  - `HomeSpaces`: native `<img srcSet>` (`thumbSrc 500–540w, src 1152–1344w`) replaces oversized single-source downloads.
  - `HomeIntro`: native `<img srcSet>` (`480w / 864w`).
  - `HomeLucknow`: row thumbnails switched to `public/images/thumbs/*.webp` (eliminating `389 KB` `bara-imambara.jpg` download for a `72×54 px` thumbnail).
  - `CinematicHero`: `<picture>` responsive desktop/mobile swap + `decoding="sync"` + `fetchPriority="high"`.
  - Desktop Lighthouse `uses-responsive-images` waste dropped **`427 KiB → 211 KiB (-50.6%)`**.
- **Remaining minor image opportunity:** Official `manishree-logo.png` (`14 KB` PNG, flagged for `12 KB` WebP savings) intentionally retained untouched per brand rule until owner supplies a vector SVG master.

## 2. Font Audit (`public/fonts/`)

| Font File | Size | License | Preload Strategy |
| --- | ---: | --- | --- |
| `cormorant-regular.woff2` | `22 KB` | SIL OFL (`OFL-CormorantGaramond.txt`) | Preloaded (`crossOrigin="anonymous"`) |
| `cormorant-italic.woff2` | `23 KB` | SIL OFL (`OFL-CormorantGaramond.txt`) | Loaded via `@font-face` (`font-display: swap`) — removed from preload to avoid mobile hero bandwidth contention |
| `dm-sans-latin.woff2` | `36 KB` | SIL OFL (`OFL-DMSans.txt`) | Preloaded (`crossOrigin="anonymous"`) |

**Total font payload:** `81 KB`, zero external Google Fonts requests, zero CLS (`0.000` mobile / `0.004` desktop).

## 3. JavaScript & CSS Bundle Audit (`.next/static/chunks/`)

- **Largest CSS chunk:** `347,783 B` raw (`1sp_i_158rhaa.css`) — includes Tailwind v4 + `vendor/shadcn-tailwind-4.13.0.css` + `tw-animate-css` + Phases 01–10.5 stylesheets (`22–23 KiB` unused reported by Lighthouse).
- **Largest JS chunks:** `228,922 B`, `165,182 B`, `112,594 B`, `78,417 B`, `74,670 B` raw (React 19, Next.js runtime, Radix primitives, `lucide-react`, `zod`, `react-day-picker`).
- **Unused JS reported by Lighthouse:** `26–28 KiB` (small starter footprint).
- **Legacy JS reported by Lighthouse:** `13 KiB` (Next.js standard browser-target polyfills).
- **Note on unused starter packages (`ISS-023`):** `components/ui/*` starter components & packages like `recharts`, `cmdk`, `vaul`, `drizzle-orm`, `input-otp`, `react-resizable-panels` remain un-pruned pending owner confirmation on whether starter template features (`examples/d1/`) will be discarded. **Not removed blindly.**
