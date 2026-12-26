# 22 — Owner Photography Requirements Checklist (25–40 Originals)

**Purpose:** Actionable production brief for the owner/photographer to supply **25–40 high-resolution, authorized original photographs** of **Manishree Residency** so the website can graduate from honest editorial mood imagery to a photography-complete luxury hospitality launch.

> **Important:** None of the files listed below have been supplied yet. Do not republish compressed Airbnb/Instagram thumbnails without retaining original unwatermarked files and written reuse permission.

---

## 1. Technical Standards & Delivery Spec
- **Minimum resolution:** Landscape **`>= 2400 × 1600 px`** (`3:2` or `16:10`), Portrait **`>= 1600 × 2000 px`** (`4:5`).
- **Format:** Uncompressed JPEG (quality 90+) or original PNG/RAW; avoid WhatsApp-compressed copies (re-encodes down to ~100 KB!).
- **Lighting & framing:** Natural daylight, vertical lines straightened (no extreme fisheye distortion), warm neutral color balance matching the ivory/terracotta brand, lights on softly for ambient fixtures.
- **Privacy check:** Do **not** show house numbers, street name plaques, license plates, or guest faces without written consent.
- **File naming convention:** `<space>-<order>-<orientation>.jpg` (e.g., `sun-room-01-wide.jpg`, `lounge-02-seating.jpg`, `courtyard-01-patio.jpg`).
- **Target local folder:** `public/images/property/<space>/` + register each file inside `MEDIA_ASSETS` in `lib/media-library.ts` with `approvalStatus: "owner-approved"` and `classification: "actual-property"`.

---

## 2. Complete Shot List (Target: 28–38 Final Photos)

| Section | Recommended Shots | Orientation | Specific Angles & Details | Priority |
| --- | :---: | --- | --- | :---: |
| **Exterior & Arrival** | 4–5 | Landscape `3:2` | Bungalow frontage (no house number), independent guest entrance gate, front-porch parking (1 car + EV charger if visible), arrival walkway | **P0** |
| **The Sun Room** (`Bedroom 1`) | 4–5 | 3 Landscape + 1–2 Portrait | Wide room shot, alternative diagonal angle, bed/linens & cot setup, bedside/window daylight detail, storage | **P0** |
| **The Sky Room** (`Bedroom 2`) | 4–5 | 3 Landscape + 1–2 Portrait | Wide room shot, alternative angle, bed/linens & cot setup, wardrobe/safe corner, soft evening lamp glow | **P0** |
| **The Lounge** (`Living room`) | 5–6 | 4 Landscape + 1–2 Portrait | Hero-grade wide living shot (with clean negative space on left for headline text!), seating group, dining table, workspace/desk corner, TV & ambient evening view | **P0** |
| **The Kitchen** (`Modular`) | 4–5 | Landscape `3:2` | Full kitchen sweep, countertop/prep area, stove/oven/microwave/fridge, pour-over coffee/tea & cookware details, dining pass-through | **P0** |
| **Bathrooms** (`2.5 total`) | 4–5 | Portrait `4:5` or `3:2` | Full Bath 1 wide shot, **step-free shower & fixed grab bars** (accessibility proof!), Bath 2 vanity/fixtures, powder room (WC), fresh towels/amenities | **P0** |
| **The Courtyard** (`Back garden`) | 3–4 | 2 Landscape + 1–2 Portrait | Courtyard overview, outdoor seating corner, greenery/architectural texture, backyard utility overview | **P0** |
| **Brand & Hospitality** | 2–4 | Portrait `4:5` & Square | Owner-approved portrait of **Anushree** (optional), authentic chai/welcome detail shot **inside the actual home**, high-res vector logo (`SVG` or transparent `PNG ≥ 1024px`) | **P1** |
| **Optional 360° Virtual Tour** | 5–7 | Equirectangular `2:1` (`≥ 4096×2048`) | One centered tripod capture per space (Entry, Sun Room, Sky Room, Lounge, Kitchen, Courtyard) for Pannellum / Photo Sphere Viewer integration | **P2** |

---

## 3. Once Supplied — Immediate Automatic Upgrades
Adding owner-approved entries into `MEDIA_ASSETS` (`lib/media-library.ts`) automatically:
1. Activates the **homepage hero crossfade carousel** (`HERO_PROPERTY_SLIDES`) with real property shots.
2. Populates **real room category filters** (`The Sun Room`, `The Sky Room`, `The Lounge`, `The Kitchen`, `The Courtyard`, `Bathroom`, `Entrance and Exterior`) on `/gallery` with live counts.
3. Switches **Property Photo Tour** stops on `/gallery` from tonal plates to real thumbnails + in-page viewer buttons.
4. Replaces `public/social-card.svg` with a sharp static `1200×630` PNG hero preview card (fixing WhatsApp/X/LinkedIn unfurls).
