# 55 — AI Image Generation & Licensed Media Register (Phase 10.5)

**Audit Date:** 26 December 2026  
**Single Source of Truth:** `lib/media-library.ts`  
**Image Generation Engine:** Nano Banana (`gemini-nano-banana-3` via `image-generator` subagent)

---

## 1. Execution Summary & Tool Quota Disclosure

| Bucket | Count | Notes |
| --- | :---: | --- |
| Brand-new Nano Banana editorial images generated & integrated | **13** | All visually inspected at high resolution; originals archived in `public/images/originals/editorial/` |
| Existing AI editorial assets retained | **5** | `linen-mood-hero`, `morning-chai`, `warm-light`, `chikankari-texture`, `travel-journal` (plus untouched `linen-mood.jpg` backup) |
| Genuine Wikimedia Commons licensed photographs (new) | **15** | CC0 / CC BY-SA 3.0 / CC BY-SA 4.0 — **100% visually inspected**; 11 cluttered/watermarked candidates rejected |
| Existing Wikimedia Commons photograph retained unchanged | **1** | `bara-imambara.jpg` (`CC BY 2.5`, byte-identical untouched) |
| Static composited `1200×630` Open Graph JPEGs | **2** | `og-manishree.jpg`, `og-lucknow.jpg` (composited via `sharp` + official logo) |
| Official brand logo preserved untouched | **1** | `public/images/brand/manishree-logo.png` |
| **Total Unique Visual Assets** | **37** | **34** gallery records + **2** OG cards + **1** logo |

### Honest Image-Generation Quota Limitation

During Wave 3 (Sky Room / Courtyard / Kitchen / Bathroom-linen expansion), Nano Banana (`gemini-nano-banana-3`) returned a hard server capacity quota exhaustion error:

> `RESOURCE_EXHAUSTED (HTTP 429): You have exhausted your capacity on this model. Your quota will reset after 4h57m53s.`

Per execution rules, quota errors were **not retried** and **zero images were fabricated**. Planned AI concepts deferred until quota resets (optional future pass):
- Dedicated AI `sun-room-wide` (`16:9` — `sun-room-sunrise` serves this role cleanly today)
- Dedicated AI `sky-room-daylight` (`4:3`) and `sky-room-textures` (`3:4`)
- Dedicated AI `courtyard-greenery`, `courtyard-quiet-corner`, `courtyard-evening` *(fulfilled honestly today using genuine CC0 Lucknow botanical/pavilion photos `plumeria-lucknow.webp` and `janeshwar-pavilion.webp`)*
- Dedicated AI `bath-linen-ceramics` and `kitchen-counter-detail`

---

## 2. Newly Generated Nano Banana Editorial Concepts (13 Assets)

All 13 assets are classified strictly as **`editorial-illustrative`** (`approvalStatus: "editorial-illustrative"`). **None** is labeled as an actual photograph of Manishree Residency.

| # | Asset ID | Optimized Path | Aspect / Dim | Intended Page & Section | Inspection Result |
| --- | --- | --- | --- | --- | --- |
| 1 | `hero-sanctuary-desktop` | `public/images/hero/hero-sanctuary-desktop.webp` | `16:9` · 1344×756 | `/` Hero (Desktop) + OG base | **Approved** — crisp limewash arch, teak doorway, brass urn, mogra jasmine & peach hibiscus |
| 2 | `hero-sanctuary-mobile` | `public/images/hero/hero-sanctuary-mobile.webp` | `3:4` · 864×1152 | `/` Hero (Mobile `<768px`) | **Approved** — clean upper/lower text negative space, billowing sheer curtains |
| 3 | `closing-banner` | `public/images/hero/closing-banner.webp` | `16:9` · 1344×756 | Closing CTAs across all pages | **Approved** — terracotta plaster & lit pierced brass lantern at dusk |
| 4 | `welcome-arrival` | `public/images/home/welcome-arrival.webp` | `3:4` · 864×1152 | `/` Welcome Intro | **Approved** — teak console, mogra jasmine, folded handloom runner, crisp shadows |
| 5 | `hospitality-details` | `public/images/home/hospitality-details.webp` | `4:3` · 1152×864 | `/` Experiences Triptych, `/our-story` | **Approved** — waffle towels, hammered brass tray, neem comb, floating jasmine |
| 6 | `evening-atmosphere` | `public/images/home/evening-atmosphere.webp` | `16:9` · 1344×756 | `/` Visual Journal, `/the-stay` Lounge | **Approved** — scalloped arch niche, brass mushroom lamp, palm shadows |
| 7 | `business-travel-mood` | `public/images/home/business-travel-mood.webp` | `4:3` · 1152×864 | `/` Experiences Triptych | **Approved** — teak desk, sand-linen notebook, brass pen, matte lamp, zero logos/text |
| 8 | `family-stay-mood` | `public/images/home/family-stay-mood.webp` | `4:3` · 1152×864 | `/` Experiences Triptych | **Approved** — 4 stoneware cups, fresh split figs, cane chairs, lush greenery |
| 9 | `lounge-concept` | `public/images/spaces/lounge-concept.webp` | `16:9` · 1344×756 | `/`, `/the-stay` Lounge showcase | **Approved** — warm linen sofa, travertine cylinder plinth, fluted stone bowl |
| 10 | `kitchen-morning-table` | `public/images/spaces/kitchen-morning-table.webp` | `4:3` · 1152×864 | `/`, `/the-stay` Kitchen showcase | **Approved** — stoneware pitcher, woven basket, flatbread, natural dappled sun |
| 11 | `sun-room-sunrise` | `public/images/spaces/sun-room-sunrise.webp` | `4:3` · 1152×864 | `/`, `/the-stay` Sun Room showcase | **Approved** — champagne linen bed, golden sunrise mullions, soft creases |
| 12 | `sun-room-reading-corner` | `public/images/spaces/sun-room-reading-corner.webp` | `3:4` · 864×1152 | `/` Visual Journal, `/the-stay` Sun Room | **Approved** — teak-cane chair, muted terracotta arch niche, travertine table |
| 13 | `sky-room-wide` | `public/images/spaces/sky-room-wide.webp` | `16:9` · 1344×756 | `/`, `/the-stay` Sky Room showcase | **Approved** — pale oak, chalk-ivory & dusty sage-slate linen, airy daylight |

---

## 3. Genuine Licensed Wikimedia Commons Photographs (16 Assets Approved)

| # | Asset ID | Wikimedia File Page | Author | License | Modification Note |
| --- | --- | --- | --- | --- | --- |
| 1 | `bara-imambara` | [File:Bara-imambara.jpg](https://commons.wikimedia.org/wiki/File:Bara-imambara.jpg) | Mukerjee | `CC BY 2.5` | **Used unchanged** (`SHA-256: 9735abcb8f047453…`) |
| 2 | `rumi-darwaza-golden` | [File:Rumi_Darwaza_-_DSC2797-01.jpg](https://commons.wikimedia.org/wiki/File:Rumi_Darwaza_-_DSC2797-01.jpg) | Rishabhgpt | `CC BY-SA 4.0` | Resized WebP |
| 3 | `rumi-darwaza-close` | [File:Rumi_Darwaza_Close_View.jpg](https://commons.wikimedia.org/wiki/File:Rumi_Darwaza_Close_View.jpg) | Mayank Mishra 0 | `CC BY-SA 4.0` | Cropped 1280×860 WebP |
| 4 | `rumi-darwaza-night` | [File:Rumi_darwaza_night.jpg](https://commons.wikimedia.org/wiki/File:Rumi_darwaza_night.jpg) | Mrityunjaipathak | `CC BY-SA 4.0` | Resized WebP |
| 5 | `chota-imambara-aerial` | [File:Chota_Imambada.jpg](https://commons.wikimedia.org/wiki/File:Chota_Imambada.jpg) | Aounaqvi | `CC BY-SA 4.0` | Resized WebP |
| 6 | `chota-imambara-reflection` | [File:Chota_Imambara_Lucknow.JPG](https://commons.wikimedia.org/wiki/File:Chota_Imambara_Lucknow.JPG) | KlickIn | `CC BY-SA 3.0` | Resized WebP |
| 7 | `the-residency` | [File:The_Residency_Lucknow,_Uttar_Pradesh.jpg](https://commons.wikimedia.org/wiki/File:The_Residency_Lucknow,_Uttar_Pradesh.jpg) | Saptarshi Pal | `CC BY-SA 4.0` | Resized WebP |
| 8 | `ambedkar-park-colonnade` | [File:BR_Ambedkar_Park,_Gomti_Nagar,_Lucknow.jpg](https://commons.wikimedia.org/wiki/File:BR_Ambedkar_Park,_Gomti_Nagar,_Lucknow.jpg) | AJ12119 | `CC BY-SA 4.0` | Resized WebP |
| 9 | `ambedkar-park-stupa` | [File:Ambedkar_Memorial_Park_illuminated_golden_sandstone_monument_at_night,_Lucknow.jpg](https://commons.wikimedia.org/wiki/File:Ambedkar_Memorial_Park_illuminated_golden_sandstone_monument_at_night,_Lucknow.jpg) | Gkm563 | `CC0` | Resized WebP |
| 10 | `charbagh-station` | [File:Charbagh_Station_building_in_Yellow_colour.jpg](https://commons.wikimedia.org/wiki/File:Charbagh_Station_building_in_Yellow_colour.jpg) | Shuklaji.Ashish | `CC BY-SA 4.0` | Resized WebP |
| 11 | `janeshwar-pavilion` | [File:Carved_Mughal-style_sandstone_arch_in_Janeshwar_Mishra_Park_pavilion,_Lucknow.jpg](https://commons.wikimedia.org/wiki/File:Carved_Mughal-style_sandstone_arch_in_Janeshwar_Mishra_Park_pavilion,_Lucknow.jpg) | Gkm563 | `CC0` | Resized WebP |
| 12 | `plumeria-lucknow` | [File:White_Plumeria_flowers_blooming_in_Janeshwar_Mishra_Park,_Lucknow.jpg](https://commons.wikimedia.org/wiki/File:White_Plumeria_flowers_blooming_in_Janeshwar_Mishra_Park,_Lucknow.jpg) | Gkm563 | `CC0` | Resized WebP |
| 13 | `gomti-river-boat` | [File:Boat_parked_on_the_shore_of_Gomti_river,_Lucknow.jpg](https://commons.wikimedia.org/wiki/File:Boat_parked_on_the_shore_of_Gomti_river,_Lucknow.jpg) | ThrillPill03 | `CC0` | Resized WebP |
| 14 | `chikankari-blockprint` | [File:Method_of_Block_printing_Chikankari.jpg](https://commons.wikimedia.org/wiki/File:Method_of_Block_printing_Chikankari.jpg) | Shyam Kumar verma clicks | `CC0` | Warm archival tone WebP |
| 15 | `chikankari-artisan` | [File:Chikankari_of_lucknow.jpg](https://commons.wikimedia.org/wiki/File:Chikankari_of_lucknow.jpg) | Bundleofemotions | `CC BY-SA 4.0` | Warm archival tone WebP |
| 16 | `awadhi-gulab-jamun` | [File:Gulab_Jamun-3052.jpg](https://commons.wikimedia.org/wiki/File:Gulab_Jamun-3052.jpg) | UlrikeZimmermann | `CC BY-SA 4.0` | Resized WebP |

### Rejected Wikimedia Candidates (Quality Control — 12 Files Deleted)

| Candidate File | Rejection Reason |
| --- | --- |
| `Hazratganj Lucknow.jpg` | Harsh cyan twilight tint, motion-blurred cars, neon "SALE SALE SALE" signs |
| `La Place, Hazratganj...jpg` | Embedded orange `24/12/2013` camera date stamp and harsh direct flash |
| `Janeshwar Mishra Park.jpg` | Heavy digital noise, flare streak, overexposed blank sky |
| `Janeshwar Mishra Park Lucknow.jpg` | ~80% empty grey sky |
| `Gomti Riverfront, Lucknow, India.jpg` | Harsh magenta LED bridge, grainy phone image, cropped people's foreheads |
| `Katki Mela lights reflected...jpg` | Shoreline litter and temporary carnival wheel |
| `Aminabad-market-lucknow.jpg` | Cluttered motorbike alley with wall poster advertising |
| `Hazratganj Metro Station...jpg` | Bright book-fair banner and direct camera flash on commuters |
| `Chota Imambara by shruti dutta.jpg` | Embedded `@SHRUTIDUTTA` watermark, blue/yellow tarp, over-HDR |
| `Evening view of Chota Imambara Gate...jpg` | Large temporary festival banner obscuring facade |
| `Sunset hour in Chota Imambara.jpg` | Large black tent/banner across lower facade |
| `The Chota Imambara...DSC_00010.jpg` | Harsh midday glare, crooked light poles, tourist clutter |

*(12 candidates rejected total after direct pixel inspection — zero compromised assets entered the live site.)*
