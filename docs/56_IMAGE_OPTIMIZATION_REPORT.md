# 56 — Image Optimization Report (Phase 10.5)

**Generated:** 26 December 2026  
**Pipeline Script:** `scripts/optimize-media.mjs` (`sharp@0.35.4`, `effort: 6`, `smartSubsample: true`)  
**Metrics Source:** `outputs/phase10-5/optimization-metrics.json`

---

## 1. Aggregate Savings

| Metric | Value |
| --- | ---: |
| Total catalogued gallery/editorial/destination assets | **34** |
| Original source bytes (all 34 masters preserved untouched) | **18,290,999 B (17.44 MB)** |
| Optimized delivery bytes (WebP + untouched `bara-imambara.jpg`) | **4,587,992 B (4.38 MB)** |
| **Total net reduction** | **-74.9% (-13.07 MB)** |
| Dedicated responsive thumbnail strip (`public/images/thumbs/*.webp`, 34 files) | **667,030 B (651 KB total, ~19 KB avg)** |
| Static `1200×630` Open Graph JPEG cards (`og-manishree.jpg`, `og-lucknow.jpg`) | **86,352 B (84 KB)** + **72,230 B (71 KB)** |

> **Deployment safety note:** `next.config.ts` retains `images: { unoptimized: true }` to keep compatibility across static/edge runtimes and avoid Next.js Image Optimization proxy advisories. All images are therefore **pre-optimized at build time** by `scripts/optimize-media.mjs`.

---

## 2. Per-Asset Optimization Ledger

| Asset ID | Group | Dimensions | Original | Optimized | Savings | Thumb | SHA-256 (Orig, 16 hex) |
| --- | --- | :---: | ---: | ---: | ---: | ---: | --- |
| `hero-sanctuary-desktop` | AI New | 1344×756 | 660,946 B | 75,584 B | **-88.6%** | 11.6 KB | `18246d815d1032a2` |
| `hero-sanctuary-mobile` | AI New | 864×1152 | 597,380 B | 58,690 B | **-90.2%** | 14.7 KB | `c020fe38f099c384` |
| `closing-banner` | AI New | 1344×756 | 602,134 B | 49,652 B | **-91.8%** | 5.2 KB | `4640e21a5edc3f95` |
| `welcome-arrival` | AI New | 864×1152 | 594,500 B | 53,944 B | **-90.9%** | 14.4 KB | `b05dd9d53bb22c18` |
| `hospitality-details` | AI New | 1152×864 | 753,611 B | 121,284 B | **-83.9%** | 21.9 KB | `ace19701e103129c` |
| `evening-atmosphere` | AI New | 1344×756 | 636,965 B | 69,858 B | **-89.0%** | 7.2 KB | `3b472739bca935d6` |
| `business-travel-mood` | AI New | 1152×864 | 619,877 B | 68,970 B | **-88.9%** | 12.0 KB | `21e9165e09c6a22a` |
| `family-stay-mood` | AI New | 1152×864 | 724,577 B | 114,600 B | **-84.2%** | 22.9 KB | `95d35fc27014e50c` |
| `lounge-concept` | AI New | 1344×756 | 689,546 B | 96,854 B | **-86.0%** | 9.6 KB | `3822c482254cf755` |
| `kitchen-morning-table` | AI New | 1152×864 | 726,432 B | 113,020 B | **-84.4%** | 24.5 KB | `d09d8e32867fd162` |
| `sun-room-sunrise` | AI New | 1152×864 | 655,227 B | 76,174 B | **-88.4%** | 14.4 KB | `9af3ea895e379d82` |
| `sun-room-reading-corner` | AI New | 864×1152 | 638,044 B | 75,028 B | **-88.2%** | 18.9 KB | `691445b7ad55f332` |
| `sky-room-wide` | AI New | 1344×756 | 623,984 B | 67,534 B | **-89.2%** | 9.9 KB | `4e956e8ae11f7135` |
| `linen-mood` | Retained | 1536×1024 | 205,424 B | 205,424 B | 0.0% *(prev -52.8%)* | 15.6 KB | `d028a2c260aca88e` |
| `morning-chai` | Retained | 1122×1402 | 133,420 B | 133,420 B | 0.0% | 25.0 KB | `96d03401d8d25a09` |
| `warm-light` | Retained | 1122×1402 | 143,592 B | 143,592 B | 0.0% | 24.3 KB | `87916540c6f75617` |
| `chikankari-texture` | Retained | 1122×1402 | 257,172 B | 257,172 B | 0.0% | 38.8 KB | `d0e47a9c32523c3a` |
| `travel-journal` | Retained | 1122×1402 | 222,232 B | 222,232 B | 0.0% | 32.1 KB | `ee93cfb8d6de54ef` |
| `bara-imambara` | Retained CC BY 2.5 | 2938×973 | 398,378 B | 398,378 B | 0.0% *(untouched)* | 19.2 KB | `9735abcb8f047453` |
| `rumi-darwaza-close` | Wikimedia | 1280×860 | 498,785 B | 97,802 B | **-80.4%** | 16.2 KB | `140e2a7eece90d37` |
| `rumi-darwaza-night` | Wikimedia | 1280×800 | 548,425 B | 143,856 B | **-73.8%** | 24.5 KB | `eb2acc995013041c` |
| `rumi-darwaza-golden` | Wikimedia | 1400×933 | 575,318 B | 207,642 B | **-63.9%** | 25.1 KB | `e69a55d5892533f2` |
| `chota-imambara-aerial` | Wikimedia | 1400×933 | 354,377 B | 108,436 B | **-69.4%** | 15.3 KB | `25d6cc07a67c0cc5` |
| `chota-imambara-reflection` | Wikimedia | 1280×940 | 462,285 B | 103,424 B | **-77.6%** | 17.0 KB | `d0db79cbac08fc11` |
| `the-residency` | Wikimedia | 1280×853 | 786,142 B | 249,180 B | **-68.3%** | 26.1 KB | `b464c6fbc464b71b` |
| `ambedkar-park-colonnade` | Wikimedia | 1400×933 | 414,431 B | 89,408 B | **-78.4%** | 12.4 KB | `0a9f820b006d5c94` |
| `ambedkar-park-stupa` | Wikimedia | 1280×960 | 499,635 B | 136,058 B | **-72.8%** | 20.4 KB | `fa65ec4b03c6e729` |
| `charbagh-station` | Wikimedia | 1280×960 | 712,993 B | 152,522 B | **-78.6%** | 14.0 KB | `17b22ec83e38d3b4` |
| `janeshwar-pavilion` | Wikimedia | 1280×960 | 929,427 B | 288,236 B | **-69.0%** | 39.6 KB | `35c992981e8cffcc` |
| `plumeria-lucknow` | Wikimedia | 1200×904 | 391,763 B | 90,688 B | **-76.9%** | 23.6 KB | `a3d624989edc3e6d` |
| `gomti-river-boat` | Wikimedia | 1200×900 | 834,999 B | 237,104 B | **-71.6%** | 34.8 KB | `d7ebccf239be6cd5` |
| `chikankari-blockprint` | Wikimedia | 1200×800 | 660,455 B | 139,730 B | **-78.8%** | 17.3 KB | `fcc5432cc52d90e0` |
| `chikankari-artisan` | Wikimedia | 1200×900 | 376,886 B | 81,386 B | **-78.4%** | 8.4 KB | `3b4b6981b5ec8d19` |
| `awadhi-gulab-jamun` | Wikimedia | 1200×800 | 361,637 B | 61,110 B | **-83.1%** | 14.6 KB | `cb070191aa741ab4` |

---

## 3. Core Web Vitals & Delivery Best Practices Applied

- **Desktop + mobile art-directed hero `<picture>`:** Browser downloads **74 KB** (`hero-sanctuary-desktop.webp`) on desktop or **57 KB** (`hero-sanctuary-mobile.webp`) on mobile (`<= 767px`) with `fetchPriority="high"`, `loading="eager"`, and explicit intrinsic `width`/`height`.
- **Below-the-fold lazy loading:** All card, mosaic, walkthrough, culture, and closing images load lazily (`loading="lazy"`).
- **Lightbox on-demand thumbnails:** Gallery lightbox thumbnail rail uses `public/images/thumbs/*.webp` (~19 KB average), preloading only adjacent full-res slides (`activeIndex ± 1`).
- **Explicit aspect ratios on every container:** `aspect-ratio: 16/9`, `4/3`, `3/4`, `4/5`, `16/10` prevent cumulative layout shift (CLS).
- **Originals retained untouched:** Every master JPEG/original sits safely under `public/images/originals/` and existing `bara-imambara.jpg` / `linen-mood.jpg` remain untouched.
