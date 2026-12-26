# 21 — Property Media Asset Register

**Audit Date:** 25 December 2026
**Single Source of Truth:** `lib/media-library.ts`

## 1. Local Repository Assets (Complete Audit)

| ID | File Path | Dim / Format / Size | Category | Approval Status | Classification | Usage Locations | Optimization Status | Missing / Issue |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `manishree-logo` | `public/images/brand/manishree-logo.png` | `100×100` PNG · 14 KB | Brand | Owner-supplied / public IG avatar | Brand mark | Header, Footer, Favicon, `social-card.svg` | Low-res (needs vector SVG or ≥1024px PNG) | **P1 Upgrade needed** |
| `linen-mood` | `public/images/hero/linen-mood-hero.webp` | `1536×1024` WebP · 201 KB | Property Details | Editorial illustrative | `editorial-illustrative` | `/` Hero, `/gallery` | **Optimized WebP (-52.8% vs JPEG)** | Not an actual property photo |
| `linen-mood-original` | `public/images/lifestyle/linen-mood.jpg` | `1536×1024` JPEG · 425 KB | Archive | Editorial illustrative | `editorial-illustrative` | Retained as backup (no longer rendered directly) | Original JPEG preserved per safety rule | Replace once real photos arrive |
| `morning-chai` | `public/images/hero/morning-chai.webp` | `1122×1402` WebP · 130 KB | Property Details | Editorial illustrative | `editorial-illustrative` | `/` Intro, `/contact`, `/gallery` | Optimized WebP | Not an actual property photo |
| `warm-light` | `public/images/lifestyle/warm-light.webp` | `1122×1402` WebP · 140 KB | Property Details | Editorial illustrative | `editorial-illustrative` | `/` Visual Journal, `/gallery` | Optimized WebP | Not an actual property photo |
| `chikankari-texture` | `public/images/lifestyle/chikankari-texture.webp` | `1122×1402` WebP · 251 KB | Property Details | Editorial illustrative | `editorial-illustrative` | `/` Visual Journal, `/our-story`, `/gallery` | Optimized WebP | Not an actual property photo |
| `travel-journal` | `public/images/lifestyle/travel-journal.webp` | `1122×1402` WebP · 217 KB | Property Details | Editorial illustrative | `editorial-illustrative` | `/` Visual Journal, `/gallery` | Optimized WebP | Not an actual property photo |
| `bara-imambara` | `public/images/location/bara-imambara.jpg` | `2938×973` JPEG · 389 KB | Lucknow | **Licensed destination (`CC BY 2.5`)** | `destination` | `/` Visual Journal & Lucknow, `/explore-lucknow`, `/gallery` | **Unchanged per CC BY 2.5 license** (`SHA-256: 9735abcb…6101a6e09`) | Must retain Mukerjee credit & link |
| `social-card` | `public/social-card.svg` | `1200×630` SVG | Brand / SEO | Custom site asset | Social preview | `og:image`, `twitter:image` | **P1 Broken on WhatsApp/X/LinkedIn** (SVG + relative image href) | Replace w/ static `1200×630` PNG/JPG |

---

## 2. Missing Actual-Property Photography (`0` Local Files)

| Space Category | Live Airbnb Photos | Local Owner-Approved Files | Status |
| --- | :---: | :---: | --- |
| Entrance & Exterior (`Exterior 1` + `2`) | `6` | **`0`** | **MISSING (P0 launch blocker)** |
| The Sun Room (`Bedroom 1`) | `7` | **`0`** | **MISSING (P0 launch blocker)** |
| The Sky Room (`Bedroom 2`) | `7` | **`0`** | **MISSING (P0 launch blocker)** |
| The Lounge (`Living room`) | `12` | **`0`** | **MISSING (P0 launch blocker)** |
| The Kitchen (`Full kitchen` + `Kitchenette`) | `12` | **`0`** | **MISSING (P0 launch blocker)** |
| Bathrooms (`Bath 1`, `Bath 2`, `WC`) | `7` | **`0`** | **MISSING (P0 launch blocker)** |
| The Courtyard (`Back garden`) | `3` | **`0`** | **MISSING (P0 launch blocker)** |
| Host Portrait (`Anushree`) | — | **`0`** | Optional (owner consent required) |
| 360° Panoramic Tour Files | — | **`0`** | Optional (`VIRTUAL_TOUR_SCENES = []`) |
| **Total Real Residence Photos** | **`54` (on Airbnb)** | **`0` (in local repo)** | **Commercial launch blocked** |
