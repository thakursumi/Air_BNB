# 54 — Complete Visual Asset Audit (Phase 10.5)

**Audit Date:** 26 December 2026  
**Project:** Manishree Residency (`https://airbnb-lime-one.vercel.app/`)  
**Scope:** Every route, section, component, social card, and local media asset.

---

## 1. Pre-Transformation Inventory (Baseline Audit)

Before Phase 10.5, the entire website relied on **only 6 published visual records** plus **1 low-resolution logo** and **1 broken SVG social card**:

| Asset | File Path | Format / Dim / Size | Classification | Pre-10.5 Issues |
| --- | --- | --- | --- | --- |
| `manishree-logo` | `public/images/brand/manishree-logo.png` | PNG · 100×100 · 14 KB | Official brand mark | Preserved untouched per brand rule; still needs owner vector SVG or ≥1024px master |
| `linen-mood` | `public/images/hero/linen-mood-hero.webp` | WebP · 1536×1024 · 201 KB | `editorial-illustrative` | Abstract fabric close-up used as full-screen desktop hero & mobile hero |
| `morning-chai` | `public/images/hero/morning-chai.webp` | WebP · 1122×1402 · 130 KB | `editorial-illustrative` | Repeated across `/`, `/contact`, and `/gallery` |
| `warm-light` | `public/images/lifestyle/warm-light.webp` | WebP · 1122×1402 · 140 KB | `editorial-illustrative` | Repeated across `/`, `/our-story`, and `/gallery` |
| `chikankari-texture` | `public/images/lifestyle/chikankari-texture.webp` | WebP · 1122×1402 · 251 KB | `editorial-illustrative` | Repeated across `/`, `/our-story`, and `/gallery` |
| `travel-journal` | `public/images/lifestyle/travel-journal.webp` | WebP · 1122×1402 · 217 KB | `editorial-illustrative` | Reused on `/` and `/gallery` |
| `bara-imambara` | `public/images/location/bara-imambara.jpg` | JPEG · 2938×973 · 389 KB | `destination` (`CC BY 2.5`) | Reused on `/`, `/our-story`, `/explore-lucknow`, and `/gallery`; `lib/destinations.ts` had mismatched dimensions (`2400×1121`) and file page URL |
| `social-card` | `public/social-card.svg` | SVG · 1200×630 | Social preview | **Broken on WhatsApp/X/LinkedIn/Slack** (SVG + relative `<image href>` path) |
| `linen-mood.jpg` | `public/images/lifestyle/linen-mood.jpg` | JPEG · 1536×1024 · 425 KB | Archive original | Preserved untouched backup |

**Total Pre-10.5 Real Residence Photography (`actual-property`):** `0` local files (54 live photographs remain on Airbnb).

---

## 2. Page-by-Page Defect & Requirements Matrix

| Page / Section | Pre-10.5 Visual State | Identified Defects | Phase 10.5 Action |
| --- | --- | --- | --- |
| **Homepage (`/`) — Hero** | Abstract linen texture (`linen-mood-hero.webp`) | Weak architectural presence; no dedicated mobile vertical crop | Art-directed `<picture>` swap: `hero-sanctuary-desktop.webp` (1344×756, 74 KB) + `hero-sanctuary-mobile.webp` (864×1152, 57 KB) |
| **Homepage (`/`) — Intro (`#welcome`)** | `morning-chai.webp` | Repeated on `/contact` and `/gallery` | Dedicated `welcome-arrival.webp` (teak console, mogra jasmine, shadow play) |
| **Homepage (`/`) — Spaces Bento (`#spaces`)** | 5 blank tonal CSS boxes with tiny Lucide icons | Visually empty; no hospitality atmosphere | 5 distinct clearly badged **concept mood** visuals (`lounge-concept`, `sun-room-sunrise`, `sky-room-wide`, `kitchen-morning-table`, CC0 `plumeria-lucknow`) + honesty footer bar |
| **Homepage (`/`) — Visual Journal** | Reused `warm-light`, `chikankari-texture`, `travel-journal`, `bara-imambara` | Repetitive assets across pages | 4 upgraded distinct visuals (`evening-atmosphere`, `chikankari-blockprint`, `sun-room-reading-corner`, `chota-imambara-aerial`) |
| **Homepage (`/`) — Experiences** | Text-only 6-card grid | Zero lifestyle storytelling | Added 3-card lifestyle triptych (`family-stay-mood`, `business-travel-mood`, `hospitality-details`) |
| **Homepage (`/`) — Lucknow Preview** | Reused `bara-imambara.jpg`; text-only rows | Repetitive landmark image | Feature switched to `rumi-darwaza-golden.webp`; row thumbnails added (`bara-imambara`, `ambedkar-park-colonnade`, `chikankari-artisan`) |
| **Homepage (`/`) — Closing CTA** | Flat CSS radial gradient | Lacked cinematic closing depth | Full-bleed `closing-banner.webp` (48 KB brass lantern & terracotta plaster dusk) with espresso scrim |
| **The Stay (`/the-stay`) — 1+4 Showcase** | 5 blank tonal CSS boxes | Flat first impression | 5 distinct clearly badged concept mood visuals linking to 54 live Airbnb photos |
| **The Stay (`/the-stay`) — 5-Space Walkthrough** | 5 blank tonal CSS boxes | Zero visual storytelling | 5 distinct supporting moods (`sun-room-reading-corner`, `linen-mood-hero`, `evening-atmosphere`, `morning-chai`, CC0 `janeshwar-pavilion`) |
| **Gallery (`/gallery`)** | 6 total assets; 7 blank tour boxes | Thin journal; no thumbnails | Expanded to **34** unique visual records (18 editorial + 16 licensed Wikimedia Commons) with dedicated `public/images/thumbs/*.webp`; kept 7-stop Airbnb tour strictly separated |
| **Our Story (`/our-story`)** | Reused `chikankari-texture`, `warm-light`, `bara-imambara` | 100% recycled photography | Upgraded hero to CC0 `chikankari-blockprint`, philosophy to `chikankari-texture`, new 3-card ritual trio (`hospitality-details`, `warm-light`, `chikankari-artisan`), Lucknow band to `rumi-darwaza-night`; preserved Anushree monogram (no AI portrait) |
| **Explore Lucknow (`/explore-lucknow`)** | 1 / 19 cards photographed (`bara-imambara`) | 18 empty gradient boxes; metadata dimension mismatch | Fixed `Bara-imambara.jpg` URL/dimensions (`2938×973`); 9 of 19 destination cards now feature genuine licensed Wikimedia Commons photos (`bara-imambara` + 8 newly integrated landmarks/craft), and all 3 culture cards carry licensed photography (100% visually inspected; 12 cluttered/watermarked candidates rejected) |
| **Contact (`/contact`)** | Text-only hero; `morning-chai.webp` duplicated from `/` | Sparse hero; flat closing banner | Dedicated correspondence hero (`travel-journal.webp`), unique `morning-chai.webp` aside, dusk `closing-banner.webp` closing CTA |
| **Social / Open Graph (`og:image`, `twitter:image`)** | Relative SVG `public/social-card.svg` | Broken link previews across social apps | Static `1200×630` JPEGs: `og-manishree.jpg` (84 KB) & `og-lucknow.jpg` (71 KB) |
| **Scroll Reveal (`components/motion/scroll-reveal.tsx`)** | `rootMargin: "-40px"` | Full-page/fast scroll left blank opacity-0 bands | Updated `rootMargin: "0px 0px 140px 0px"` & `threshold: 0.02` so bands settle promptly |

---

## 3. Master Photography Direction Applied

- **Color Harmony:** Cream (`#fffbf6`), ivory (`#f8f0e7`), champagne (`#f2dacb`), muted terracotta (`#a55331`), patinated brass (`#b99360`), honeyed teak, sage-olive (`#525b44`), deep espresso (`#2c1f1b`).
- **Lighting:** Natural golden morning & late-afternoon directional light, soft dappled palm/mullion shadows, calm dusk lantern glow.
- **Materials:** Trowel-marked limewash plaster, honed travertine pores, unbleached handloom linen, speckled stoneware, aged brass, teak/cane joinery.
- **Strict Exclusions:** Zero embedded text/watermarks, zero plastic CGI sheen, zero distorted furniture, zero fictional host portrait, zero AI-generated Lucknow monuments, zero fake room photography claiming to be the actual residence.

---

## 4. Remaining Owner-Approved Photography Gaps (Unresolved)

Phase 10.5 does **not** fabricate property photography. The following **54 real residence photographs** (currently live on Airbnb) remain **missing locally** and require written owner-approved high-res originals to complete commercial photography launch:

- Entrance & Exterior (`Exterior 1 & 2`): 6 photos
- The Sun Room (`Bedroom 1`): 7 photos
- The Sky Room (`Bedroom 2`): 7 photos
- The Lounge (`Living room`): 12 photos
- The Kitchen (`Full kitchen & kitchenette`): 12 photos
- Bathrooms (`Bath 1, 2 & WC`): 7 photos
- The Courtyard (`Back garden`): 3 photos
- Host portrait of Anushree (optional; requires explicit written consent)
- High-resolution vector SVG or ≥1024 px PNG master of the official `Manishree Residency` logo
