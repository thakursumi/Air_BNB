# 05 — Property Data & Asset Requirements

> **Core Factual Rule:** Manishree Residency is **one complete private residence** (the ground-floor guest portion of a bungalow) with two bedrooms (`The Sun Room`, `The Sky Room`). It is **not** a hotel or multi-room marketplace. AI-generated visuals must **never** be presented as actual photographs of the property.

---

## 1. Current Visual Asset Inventory (Local Repository)

Inspected directly on disk via `sips` and visual review on 25 December 2026:

| File | Format / Dimensions | Size | Provenance & Rights | Current Usage | Readiness Issue |
| --- | --- | --- | --- | --- | --- |
| `public/images/brand/manishree-logo.png` | PNG · **100 × 100 px** | 14 KB | Owner-supplied / `@manishreeresidency` profile mark | Header (64px), Footer (84px), Favicon, `social-card.svg` (150px) | **Low resolution (P1)** — soft/blurry at 2x/3x Retina and social previews |
| `public/images/hero/morning-chai.webp` | WebP · 1122 × 1402 (4:5) | 130 KB | AI-generated still life (26 Oct 2026) | Homepage hero, Contact mood panel, Gallery | Illustrative only — must be replaced by real residence hero photo |
| `public/images/lifestyle/linen-mood.jpg` | JPEG · 1536 × 1024 (3:2) | 425 KB | AI-generated mood image (26 Oct 2026) | Welcome section, Gallery | Illustrative only · 425 KB JPEG (convert to WebP if retained as editorial accent) |
| `public/images/lifestyle/warm-light.webp` | WebP · 1122 × 1402 (4:5) | 140 KB | AI-generated still life (26 Oct 2026) | Art of living section, Gallery | Illustrative only — bright lamp sits behind quote copy (scrim hardened in Phase 01) |
| `public/images/lifestyle/chikankari-texture.webp` | WebP · 1122 × 1402 (4:5) | 251 KB | AI-generated craft mood (26 Oct 2026) | Home rituals, Our Story, Gallery | Illustrative only — fine as secondary heritage mood once real photos lead |
| `public/images/lifestyle/travel-journal.webp` | WebP · 1122 × 1402 (4:5) | 217 KB | AI-generated still life (26 Oct 2026) | Home rituals, The Stay note, Gallery | Illustrative only |
| `public/images/location/bara-imambara.jpg` | JPEG · 2938 × 973 (~3:1) | 389 KB | Wikimedia Commons by Mukerjee · CC BY 2.5 (unchanged) | Explore Lucknow, Gallery | Real licensed landmark photo — retain attribution! (Not near Patrakar Puram) |
| `public/social-card.svg` | SVG · 1200 × 630 | < 2 KB | Custom SVG | `og:image` & `twitter:image` | **P1 Social Compatibility Bug:** SVG `og:image` + relative `<image href="/images/...">` fails on WhatsApp, X, Facebook, LinkedIn. Replace with static **1200 × 630 PNG/JPG**! |
| `public/fonts/*` | WOFF2 subsets | 81 KB total | SIL Open Font License (`Cormorant Garamond` 400/italic, `DM Sans` 400–600) | All pages | Clean, fast, self-hosted. |

**Commercial Launch Blocker:** Zero owner-approved original photographs of Manishree Residency exist in the repository.

---

## 2. Missing Owner-Approved Photography Shot List

Please supply original, unwatermarked high-resolution photos (**minimum 2000px wide for landscape, 1600px wide for portrait**, RAW/JPEG/PNG, natural daylight preferred, minimal wide-angle distortion, explicit written reuse confirmation for website & social use):

| Priority | Space / Subject | Recommended Orientation | Minimum Shots | Key Details to Capture | Target Site Slots |
| --- | --- | --- | --- | --- | --- |
| **P0** | **Hero Signature Shot** (best living/courtyard/bedroom composition) | Landscape `16:10` or `3:2` (≥2400px) + Portrait `4:5` | 2–3 | Calm daylight, clear negative space for headline legibility | Homepage Hero, OG Social Card PNG |
| **P0** | **The Sun Room** (Bedroom 01) | Landscape `3:2` + Portrait `4:5` | 4–5 | Wide bed view, natural morning light, bedside detail, wardrobe/mirror, attached bath (if any) | Homepage Spaces, The Stay, Gallery (`Bedrooms`) |
| **P0** | **The Sky Room** (Bedroom 02) | Landscape `3:2` + Portrait `4:5` | 4–5 | Full sleeping layout, headboard/linens, window/lighting, storage, bath access | Homepage Spaces, The Stay, Gallery (`Bedrooms`) |
| **P0** | **The Lounge** (Living room) | Landscape `3:2` + Wide `16:9` | 4–6 | Full seating group, flow toward bedrooms/dining, TV/workspace corner, evening ambient lighting | Homepage Hero candidate, Spaces, The Stay, Gallery (`Living Room`) |
| **P0** | **The Kitchen** (Modular kitchen) | Landscape `3:2` | 3–4 | Overall counter & cabinetry, stove/fridge/appliances, kettle/tea/cookware details | Spaces, The Stay, Gallery (`Kitchen`) |
| **P0** | **The Courtyard & Porch** | Landscape `3:2` + Portrait `4:5` | 3–5 | Outdoor corner, greenery/seating, independent entrance gate, front-porch parking (do **not** expose house number/street plaque!) | Spaces, The Stay, Gallery (`Courtyard`) |
| **P1** | **Bathrooms** (all 2.5 baths) | Portrait `4:5` or `3:2` | 3–4 | Vanity, fixtures, shower area, fresh towels/toiletries, bright lighting | The Stay (`Amenities` / room spec), Gallery |
| **P1** | **Dedicated Workspace & Entry** | Landscape `3:2` | 2 | Desk, chair, plug access, independent ground-floor entry clarity | The Stay, Remote-work positioning |
| **P1** | **Host Portrait (Anushree)** | Portrait `4:5` | 1–2 | Warm, authentic editorial portrait (only if owner consents to public website display) | Homepage Host section, Our Story |
| **P2** | **Interior Details / Textures** | Portrait `4:5` & Square `1:1` | 5–6 | Textiles, brass accents, lamps, chai/table vignette shot **inside the actual home** | Editorial rhythm strips (replacing AI still lifes), Gallery (`Details`) |
| **P2** | **Gomti Nagar / Lucknow Atmosphere** | Landscape `3:2` | 3–4 | Owner-shot or CC-licensed photos of Patrakar Puram cafés, Ambedkar Park/Riverfront, Rumi Darwaza (with exact credit if third-party) | Explore Lucknow, Gallery (`Lucknow`) |

---

## 3. Brand Assets Still Required

1. **Authorized High-Resolution Logo**
   - Vector **SVG** (ideal) or transparent **PNG ≥ 1024 × 1024 px** (light-background version + dark-background/cream inverse version for the espresso footer).
   - Remove baked-in square/peach circle background if a clean transparent mark is available.
2. **Favicon & App Icons**
   - `app/icon.png` (512×512), `app/apple-icon.png` (180×180), `favicon.ico` derived cleanly from the high-res mark.
3. **Static Social Share Card (`public/og-image.jpg` or `.png`, 1200 × 630)**
   - Built with real hero photography + crisp typography + high-res logo. Replaces `public/social-card.svg`.

---

## 4. Owner-Verified Factual Data & Copy Still Required

Before commercial launch (do **not** invent any of these):

- [ ] **Exact sleeping configuration per bedroom:** Exact bed size(s) (King/Queen) in The Sun Room & The Sky Room; exact extra bedding setup for guests 5–6 in The Lounge.
- [ ] **Bathroom configuration:** Clarify the `2.5` bathrooms (e.g., 2 full en-suites + 1 powder room, or exact layout).
- [ ] **Check-in & Check-out times:** Confirm exact hours (and whether early check-in/late check-out is possible on request).
- [ ] **House rules confirmation:** Vegetarian/non-vegetarian kitchen rule wording, smoking/pets/visitors/quiet hours, party/events policy, ID verification requirement (Indian hospitality compliance).
- [ ] **Amenities confirmation:** Air conditioning / heating per room, power backup / inverter, RO water filter, geyser/hot water, laundry/washing machine, iron, Wi-Fi speed (optional verified test), smart TV, toiletries, parking capacity (number/size of vehicles).
- [ ] **Paid extras / optional services:** Breakfast/meals availability, airport/station pickup, extra housekeeping (clearly labeled as optional/paid if offered — never promise unverified inclusions).
- [ ] **Approved guest reviews:** 3–6 verbatim guest review excerpts with permission to quote (first name/month/year only, linking to Airbnb).
- [ ] **Verified distances / neighbourhood tips:** Confirm driving times/distances from Patrakar Puram only if owner verifies them (or keep public area search links with no fabricated minutes/km).
- [ ] **Business/contact info for Enquiry email:** Verified `ENQUIRY_TO_EMAIL`, `ENQUIRY_FROM_EMAIL`, and `RESEND_API_KEY` (runtime secrets only — never commit to git). Optional owner-approved WhatsApp business link if desired.
- [ ] **Legal review:** Owner/legal approval of `/privacy` and `/terms` (including DPDP Act 2023 considerations for India if collecting enquiries).
- [ ] **Custom production domain:** Confirm whether final canonical domain is a custom domain (e.g., `manishreeresidency.com`), the Vercel deployment (`airbnb-lime-one.vercel.app`), or the OpenAI Sites URL (`manishree-residency-lucknow.deeploach33.chatgpt.site`), and unify `SITE_URL` in `lib/site-data.ts`.
