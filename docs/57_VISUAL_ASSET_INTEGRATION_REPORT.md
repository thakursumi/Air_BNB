# 57 — Visual Asset Integration Report (Phase 10.5)

**Completed:** 26 December 2026  
**Single Source of Truth:** `lib/media-library.ts`

---

## 1. Architecture & Files Modified

### New Files Created
- `scripts/optimize-media.mjs` — Reproducible `sharp@0.35.4` pipeline preserving masters under `public/images/originals/`, generating optimized WebP variants, `public/images/thumbs/*.webp`, and static `1200×630` Open Graph JPEGs.
- `app/phase10-5-visuals.css` — Dedicated styling for art-directed `<picture>` hero, concept disclosure badges, lifestyle triptych, Lucknow thumbnails, dusk closing backdrops, `/our-story` ritual trio, culture note photography, Contact hero, and mathematically balanced 3-column gallery grid.
- `public/images/originals/editorial/*.jpg` (13 untouched Nano Banana masters)
- `public/images/originals/lucknow/*.jpg` + `lucknow-extra/*.jpg` (15 untouched Wikimedia Commons source downloads)
- `public/images/hero/{hero-sanctuary-desktop,hero-sanctuary-mobile,closing-banner}.webp`
- `public/images/home/{welcome-arrival,hospitality-details,evening-atmosphere,business-travel-mood,family-stay-mood}.webp`
- `public/images/spaces/{lounge-concept,kitchen-morning-table,sun-room-sunrise,sun-room-reading-corner,sky-room-wide}.webp`
- `public/images/lifestyle/{chikankari-blockprint,chikankari-artisan,awadhi-gulab-jamun}.webp`
- `public/images/location/{rumi-darwaza-golden,rumi-darwaza-close,rumi-darwaza-night,chota-imambara-aerial,chota-imambara-reflection,the-residency,ambedkar-park-colonnade,ambedkar-park-stupa,charbagh-station,janeshwar-pavilion,plumeria-lucknow,gomti-river-boat}.webp`
- `public/images/thumbs/*.webp` (34 optimized thumbnails)
- `public/images/social/{og-manishree,og-lucknow}.jpg` (1200×630 static Open Graph cards)

### Existing Files Updated
- `lib/media-library.ts` — Expanded from **6 → 34** registered records; added `intendedPage`, `intendedSection`, `mobileSrc`, `thumbSrc`, `"Editorial Concepts"`, `"Hospitality & Mood"`, `"Craft & Culture"`, and `"licensed-editorial"` metadata. Kept `actual-property` strictly at `0`.
- `lib/image-content.ts` — Wired `HERO_FALLBACK_MEDIA` to `hero-sanctuary-desktop.webp` + `mobileSrc` and exported `SPACE_CONCEPT_MEDIA` mapping the 5 concept moods cleanly.
- `lib/destinations.ts` — Corrected `LUCKNOW_HERO_PHOTO` (`File:Bara-imambara.jpg`, `2938×973`); integrated 8 new licensed Wikimedia Commons photos on destination cards (**9/19** photographed total including `bara-imambara`) and all 3 `CULTURE_NOTES`.
- `lib/page-metadata.ts` & `app/layout.tsx` — Migrated broken `public/social-card.svg` to static `1200×630` JPEGs (`og-manishree.jpg`, `og-lucknow.jpg`).
- `app/globals.css` — Imported `./phase10-5-visuals.css`.
- `app/phase02-hero.css` — Refined mobile hero scrim for razor-sharp serif legibility over curtain highlight.
- `components/cinematic-hero.tsx` — Implemented art-directed `<picture>` desktop/mobile hero source switching with `fetchPriority="high"`.
- `components/home/home-intro.tsx` — Upgraded to `welcome-arrival.webp`.
- `components/home/home-spaces.tsx` — Integrated 5 distinct concept mood visuals with `CONCEPT MOOD` / `BOTANICAL MOOD` badges and Airbnb transparency bar.
- `components/home/home-gallery-preview.tsx` — Upgraded mosaic to `evening-atmosphere`, `chikankari-blockprint`, `sun-room-reading-corner`, `chota-imambara-aerial`.
- `components/home/home-experiences.tsx` — Added 3-card lifestyle triptych (`family-stay-mood`, `business-travel-mood`, `hospitality-details`).
- `components/home/home-lucknow.tsx` — Switched lead feature to `rumi-darwaza-golden.webp` and added miniature licensed thumbnails to destination rows.
- `components/home/home-closing.tsx` — Added full-bleed `closing-banner.webp` dusk lantern backdrop with espresso scrim.
- `components/stay/stay-photo-showcase.tsx` — Upgraded 1+4 showcase to cohesive concept moods with concise captions & Airbnb links.
- `components/stay/stay-details-sections.tsx` — Upgraded 5-space alternating walkthrough with distinct mood/texture/botanical visuals.
- `components/gallery/gallery-experience.tsx` — Balanced 3-column grid (`21 + 1 panorama + 12 = 34`, zero orphan cells), updated separation honesty banner, and switched grid images to full optimized WebP while preserving 19 KB thumbs inside lightbox strip.
- `app/gallery/page.tsx` — Added dusk `closing-banner.webp` backdrop.
- `app/our-story/page.tsx` — Upgraded hero (`chikankari-blockprint`), philosophy (`chikankari-texture`), added 3-card ritual trio, updated Lucknow section (`rumi-darwaza-night`); **preserved Anushree monogram with zero fictional portrait**.
- `app/explore-lucknow/page.tsx` — Added `/images/social/og-lucknow.jpg` OG image and integrated photos into all 3 Culture Notes.
- `components/lucknow/destination-explorer.tsx` — Updated accurate destination photo count (`9 of 19` dynamically derived from `DESTINATIONS`).
- `app/contact/page.tsx` — Added correspondence hero (`travel-journal.webp`), retained unique `morning-chai.webp` aside, upgraded closing banner to `closing-banner.webp`.
- `components/motion/scroll-reveal.tsx` — Improved `IntersectionObserver` (`threshold: 0.02`, `rootMargin: "0px 0px 140px 0px"`) to avoid blank bands during fast scroll.

---

## 2. Authenticity & Separation Verification

- **Official logo (`manishree-logo.png`):** Preserved unchanged across header, footer, favicon, and composited into both static OG JPEGs.
- **Host portrait (Anushree):** Never generated; `HOST_PROFILE.photoApproved === false`, `HOST_PROFILE.photoSrc === undefined`.
- **Actual property photos (`actual-property`):** `0` local files — zero AI interiors are falsely classified as actual residence photography.
- **Replacement readiness:** Adding owner-approved photos to `MEDIA_ASSETS` with `classification: "actual-property"` and `approvalStatus: "owner-approved"` automatically switches the homepage hero carousel, gallery room tabs, and photo tour stops without refactoring components.
