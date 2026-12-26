# Final Visual Asset Register — Manishree Residency

**Audit Date:** 26 December 2026  
**Single Source of Truth:** [lib/media-library.ts](file:///Users/sumitthakur/Documents/property25/Air_BNB/lib/media-library.ts)  
**Detailed Phase 10.5 Registers:** [docs/54](file:///Users/sumitthakur/Documents/property25/Air_BNB/docs/54_COMPLETE_VISUAL_ASSET_AUDIT.md) · [docs/55](file:///Users/sumitthakur/Documents/property25/Air_BNB/docs/55_AI_IMAGE_GENERATION_REGISTER.md) · [docs/56](file:///Users/sumitthakur/Documents/property25/Air_BNB/docs/56_IMAGE_OPTIMIZATION_REPORT.md)

---

## 1. Verified Live Inventory & Disk Footprint

| Classification / Folder | Count | Disk Size | Usage Rights / Integrity |
| --- | :---: | :---: | --- |
| **`actual-property`** (Owner residence photos) | **`0`** | `0 B` | **LAUNCH BLOCKER (`ISS-001`):** 54 real photos live on Airbnb, awaiting owner supply/sign-off |
| **`editorial-illustrative`** (New Nano Banana concepts) | `13` | Optimized in `hero/`, `home/`, `spaces/` | Generated for Manishree; **never** presented as real rooms; originals preserved |
| **`editorial-illustrative`** (Retained AI still lifes) | `5` | Optimized in `hero/`, `lifestyle/` | Disclosed as AI mood/still life (`linen-mood.jpg` backup untouched) |
| **`destination`** (Licensed Wikimedia Commons photos) | `16` | Optimized in `location/`, `lifestyle/` | `15` new (`CC0` / `CC BY-SA 3.0` / `CC BY-SA 4.0`) + `1` untouched `bara-imambara.jpg` (`CC BY 2.5`) |
| **Gallery Registry Total (`lib/media-library.ts`)** | **`34`** | **`4,587,992 B` (`4.38 MiB`)** optimized | Down from `18,290,999 B` (`-74.9%`); **`100%` loaded cleanly (`0` broken across all 8 routes)** |
| **Optimized Thumbnails (`public/images/thumbs/`)** | `34` | `667,030 B` (`0.64 MiB`) | ~19 KB avg; used in lightbox filmstrip & `HomeLucknow` rows |
| **Open Graph Cards (`public/images/social/`)** | `2` | `158,582 B` (`0.15 MiB`) | `og-manishree.jpg` (`86,352 B`), `og-lucknow.jpg` (`72,230 B`), `1200×630` JPEG |
| **Official Brand Logo (`public/images/brand/`)** | `1` | `14,113 B` (`0.01 MiB`) | **`manishree-logo.png` (`100×100` px)** — preserved untouched; higher-res SVG/PNG pending (`ISS-007`) |
| **Archived Originals (`public/images/originals/`)** | `28` | `16,930,781 B` (`16.15 MiB`) | Preserved untouched (`13` editorial masters + `15` Wikimedia downloads) |
| **Total `public/images/` on Disk** | `100` | `22,793,738 B` (`21.74 MiB`) | Includes archived originals; live-served web assets total **`~5.4 MiB`** (excl. `originals/` & backup `linen-mood.jpg`) |

## 2. Folder Breakdown Verified on Disk

| Subfolder | Files | Bytes |
| --- | :---: | :---: |
| `public/images/brand/` | `1` | `14,113 B` |
| `public/images/hero/` | `5` | `522,770 B` |
| `public/images/home/` | `5` | `428,656 B` |
| `public/images/lifestyle/` | `7` | `1,340,462 B` *(includes untouched `linen-mood.jpg` backup)* |
| `public/images/location/` | `13` | `2,302,734 B` |
| `public/images/social/` | `2` | `158,582 B` |
| `public/images/spaces/` | `5` | `428,610 B` |
| `public/images/thumbs/` | `34` | `667,030 B` |
| `public/images/originals/` | `28` | `16,930,781 B` |

## 3. Verification & Quality Control Checks

- **Zero broken images:** Phase 12 re-verification confirmed `broken: []` across all 8 routes (`/` `21`, `/the-stay` `18`, `/gallery` `37`, `/our-story` `9`, `/explore-lucknow` `16`, `/contact` `5`, `/privacy` `2`, `/terms` `2` = **`110` rendered `<img>` instances**, **`0` missing `alt` attributes**).
- **Wikimedia rejection log:** `12` cluttered, date-stamped, festival-bannered, or watermarked candidate photos were inspected and deleted before integration (`docs/55` heading count corrected `11 → 12` in Phase 12).
- **Destination coverage:** `9/19` destination cards + `3/3` culture cards photographed (`12` `photoSrc:` entries in `lib/destinations.ts`); `10/19` cards retain clean architectural monogram plates (no clean CC imagery found).
- **Quota disclosure:** Nano Banana (`gemini-nano-banana-3`) hit hard `HTTP 429 RESOURCE_EXHAUSTED` after `13` approved new masters — transparently documented; zero fabricated assets.
- **Unreferenced legacy file:** `public/social-card.svg` (`976 B`) has zero runtime references; left untouched safely as legacy file.
- **Replacement path:** Drop owner-approved residence photos into `public/images/spaces/`, register with `approvalStatus: "owner-approved"` and `classification: "actual-property"` in `lib/media-library.ts` — Gallery room filters & Photo Tour activate automatically with zero layout rewrite.
