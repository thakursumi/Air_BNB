# 58 — Phase 10.5 Visual Verification & Regression Report

**Verification Date:** 26 December 2026  
**Browser / Viewport Engine:** Headless Google Chrome via Playwright (`1440×900`, `768×1024`, `390×844`)  
**Screenshots Saved:** `outputs/phase10-5/before/` (7 baseline) & `outputs/phase10-5/after/` (11 post-transformation)

---

## 1. Automated Regression, Type, Lint & Build Results

| Check | Command | Result |
| --- | --- | --- |
| Booking unit tests | `node scripts/test-booking.mjs` | **7 / 7 PASS** |
| Destination data & attribution tests | `node scripts/test-destinations.mjs` | **5 / 5 PASS** |
| Enquiry security & validation tests | `node scripts/test-enquiry.mjs` | **5 / 5 PASS** |
| Trust, amenities & JSON-LD tests | `node scripts/test-trust.mjs` | **5 / 5 PASS** |
| TypeScript check | `npx tsc --noEmit` | **0 errors** |
| ESLint check | `npm run lint` | **0 errors, 0 warnings** |
| Next.js production build | `npx next build` | **PASS (12/12 static routes prerendered)** |

*(Note: Build logs emit Next.js's existing deprecation advisory for Edge Runtime on `/api/enquiries`; no Phase 10.5 change altered API runtime behavior.)*

---

## 2. Playwright Rendered Page Audit

| Route | Viewport | `<img>` Rendered | Unique `src` | Broken | Missing `alt` | Hidden Reveal | Horizontal Overflow | `og:image` |
| --- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | --- |
| `/` | `1440×900` | 21 | 20 | **0** | **0** | **0** | `false` (`1440px`) | `/images/social/og-manishree.jpg` |
| `/the-stay` | `1440×900` | 18 | 12 | **0** | **0** | **0** | `false` (`1440px`) | `/images/social/og-manishree.jpg` |
| `/gallery` | `1440×900` | 37 | 35 | **0** | **0** | **0** | `false` (`1440px`) | `/images/social/og-manishree.jpg` |
| `/our-story` | `1440×900` | 9 | 8 | **0** | **0** | **0** | `false` (`1440px`) | `/images/social/og-manishree.jpg` |
| `/explore-lucknow` | `1440×900` | 16 | 14 | **0** | **0** | **0** | `false` (`1440px`) | `/images/social/og-lucknow.jpg` |
| `/contact` | `1440×900` | 5 | 4 | **0** | **0** | **0** | `false` (`1440px`) | `/images/social/og-manishree.jpg` |
| `/` | `768×1024` | — | — | — | — | — | `false` | — |
| `/` | `390×844` | — | — | — | — | — | `false` | Mobile `<picture>` confirmed: `hero-sanctuary-mobile.webp` |
| `/the-stay` | `390×844` | — | — | — | — | — | `false` | — |
| `/gallery` | `390×844` | — | — | — | — | — | `false` | — |

- **Console / Runtime Errors:** **`0`**
- **Gallery Lightbox Check:** Opens cleanly (`gal-lightbox` visible, obsidian backdrop, caption + attribution + zoom controls + 19 KB thumbnail strip rendered, closes on `Escape`).

---

## 3. Issues Caught & Fixed During Visual Review

1. **Gallery masonry orphan row gaps:** Initial 12-col repeating `slot = idx % 5` left orphan partial rows around `Bara Imambara`. Fixed with an exact 3-column rhythm (`21` items = 7 full rows + `1` full-width `Bara Imambara` panorama + `12` items = 4 full rows) — **zero orphan gaps**.
2. **Mobile hero serif contrast (`390px`):** Light curtain edge sat directly behind headline end glyphs. Strengthened mobile vertical scrim (`rgba(24, 16, 13, 0.56)` mid-stop) for crisp AAA readability.
3. **`/the-stay` compact showcase tile captions:** Long captions crowded the 4 smaller right-hand concept tiles. Tightened compact tile overlays to `"Not a residence photo · N real photos on Airbnb"` while keeping full honesty in the bar below and `CONCEPT MOOD` pills.
4. **Unused ESLint disable comment:** Removed from `components/cinematic-hero.tsx`, bringing ESLint to **0 errors, 0 warnings**.

---

## 4. Before & After Screenshot Artifacts

- **Before (Phase 10 baseline):** `outputs/phase10-5/before/{home-1440,home-390,the-stay-1440,gallery-1440,our-story-1440,explore-lucknow-1440,contact-1440}.png`
- **After (Phase 10.5 transformed):** `outputs/phase10-5/after/{home-hero-1440,home-1440,home-hero-768,home-hero-390,the-stay-1440,the-stay-hero-1440,gallery-1440,gallery-lightbox-1440,our-story-1440,explore-lucknow-1440,contact-1440}.png`

---

## 5. Honest Remaining Limitations

1. **Zero owner-approved actual residence photos in local repo:** All 54 live photographs remain hosted exclusively on Airbnb; commercial launch still requires owner-supplied high-res originals.
2. **Nano Banana 5-hour image-generation quota reached:** Stopped cleanly after generating 13 high-resolution brand-cohesive editorial assets (`RESOURCE_EXHAUSTED`, reset ~5 h). Optional AI courtyard/bathroom-linen/kitchen-macro additions can run once quota resets.
3. **10 of 19 Lucknow destination cards retain clean architectural plates:** Remaining cards (`Chowk`, `Hazratganj`, `Aminabad`, `Phoenix Palassio`, `Lulu Mall`, `Dr. Ram Manohar Lohia Park`, `Patrakar Puram Market`, `Gomti Nagar Railway Station`, `CCS International Airport`, `Lucknow Metro`) had no clean watermark-/clutter-free CC-licensed Wikimedia candidates (12 candidates explicitly rejected). **9 of 19** destination cards + all **3** culture cards carry genuine licensed photography.
4. **Official logo resolution:** `manishree-logo.png` remains `100×100` PNG; owner should supply an SVG or ≥1024 px PNG master.
5. **Host portrait:** Intentionally omitted until Anushree provides an approved photograph.
