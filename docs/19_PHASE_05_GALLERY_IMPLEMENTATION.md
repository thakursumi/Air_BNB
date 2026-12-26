# 19 — Phase 05 Gallery Implementation (`/gallery`)

**Phase:** 05 of 12 — Premium Gallery, Property Photography and Immersive Visual Experience
**Date:** 25 December 2026
**Goal:** Replace the basic gallery and empty placeholder room filters with a unified, zero-bloat, luxury editorial photography system powered by a single centralized media registry (`lib/media-library.ts`), an accessible fullscreen lightbox with zoom/pinch-zoom/thumbnails, a structured 7-stop Property Photo Tour, and shareable deep links across the entire site.

> **Authenticity Notice:** Because **zero owner-approved original property photographs** are present locally, the gallery is **NOT yet commercially photography-complete**. Every editorial still life is explicitly labeled as AI-generated mood imagery, zero fake room photos are shown, and all 54 real residence photographs remain honestly linked on Airbnb.

---

## 1. Centralized Media Architecture (`lib/media-library.ts`)
- Single source of truth consumed by **`/gallery`**, **`/`** (`HomeGalleryPreview`, `CinematicHero`), and **`/the-stay`** (`lib/image-content.ts` delegates directly to `MEDIA_ASSETS`).
- Schema per `MediaAsset`:
  - `id`, `src`, `thumbSrc`, `width`, `height`, `aspectRatio`
  - `title`, `alt`, `caption`, `category`, `displayOrder`
  - `sourceAttribution`, `sourceUrl`, `licenseUrl`
  - `approvalStatus` (`owner-approved` | `authorized-host` | `licensed-destination` | `editorial-illustrative` | `unverified`)
  - `classification` (`actual-property` | `destination` | `editorial-illustrative`)
  - `featured`, `optimizationStatus`, `allowDownload`, `objectPosition`, `layoutHint`
- Zero duplicate asset entries: `linen-mood-hero.webp` (`201 KB`, `-52.8%` vs original `425 KB` JPEG retained untouched) serves both the homepage hero and gallery. `bara-imambara.jpg` remains **byte-for-byte unchanged** per `CC BY 2.5`.

---

## 2. Gallery Components Delivered (`components/gallery/`)

| Component | Purpose & Key Capabilities |
| --- | --- |
| **`GalleryHero`** | Refined `"A closer look inside Manishree."` editorial header with honest counts (`6` local visual records, `0` actual residence photos, `54` live Airbnb photos), primary Airbnb CTA & secondary `Explore The Residence` |
| **`GalleryExperience`** | Smart populated-only filter rail (`All Published (6)`, `Property Details (5)`, `Lucknow (1)` — zero empty dead room tabs!), URL-synced `?category=...&photo=...` deep links preserving filter + scroll position on lightbox close, 12-column editorial grid (`7+5`, `4+4+4`, `12` — zero orphan rows), honest callout bar |
| **`ResilientImage`** | Aspect-ratio-locked wrapper with skeleton pulse placeholder, smooth fade-in on load, fallback error panel with `Retry` button, `decoding="async"`, zero broken-image icons |
| **`GalleryLightbox`** | Production fullscreen dialog (`role="dialog"`, `aria-modal="true"`, `z-[var(--z-modal)] = 100`): focus trap, close focus & trigger focus return, body scroll lock, Prev/Next, Zoom (`1×–2.5×`, `+`/`-`/`0`, double-click, wheel, two-finger pinch-to-zoom, drag-pan when zoomed), swipe (`>=48px` at `1×`), native Fullscreen toggle, scrollable Thumbnail Strip, adjacent image preloading, loading spinner, error retry, category context, CC BY 2.5 links, rights-gated download (`allowDownload === true` only), reduced-motion safety |
| **`PropertyPhotoTour`** | 7-stop space-by-space tour (`Entrance & Exterior`, `The Sun Room`, `The Sky Room`, `The Lounge`, `The Kitchen`, `Bathrooms`, `The Courtyard`) mirroring Airbnb's live **`54`-photo** counts (`6+7+7+12+12+7+3`). Auto-upgrades to local thumbnails & category filter jump once owner photos are registered |
| **`VirtualTourSlot`** | Typed future-ready 360° adapter supporting Pannellum / Photo Sphere Viewer / Marzipano / authorized external embed. Renders **nothing** publicly while `VIRTUAL_TOUR_SCENES = []` |

---

## 3. Cross-Site Deep-Link Integration
- **`HomeGalleryPreview`** (`components/home/home-gallery-preview.tsx`) now reads directly from `getMediaById()` in `lib/media-library.ts` and links each mosaic tile straight into `/gallery?photo=warm-light`, `/gallery?photo=chikankari-texture`, `/gallery?photo=travel-journal`, and `/gallery?category=Lucknow&photo=bara-imambara` — opening the fullscreen lightbox directly on the chosen image while keeping filter context intact!

---

## 4. Files Created / Modified
- **Created:** `lib/media-library.ts`, `components/gallery/{resilient-image,gallery-lightbox,gallery-hero,property-photo-tour,virtual-tour-slot,gallery-experience}.tsx`, `app/phase05-gallery.css`, `docs/{19_PHASE_05_GALLERY_IMPLEMENTATION,20_PHASE_05_COMPONENT_REFERENCES,21_PROPERTY_MEDIA_ASSET_REGISTER,22_OWNER_PHOTOGRAPHY_REQUIREMENTS,23_PHASE_05_VISUAL_VERIFICATION}.md`.
- **Modified:** `lib/image-content.ts` (delegates to `lib/media-library.ts`), `app/gallery/page.tsx`, `components/home/home-gallery-preview.tsx`, `app/globals.css`, `docs/07_ISSUE_REGISTER.md`, `docs/08_DEVELOPMENT_ROADMAP.md`.
