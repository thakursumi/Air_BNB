# 06 — Website Information Architecture & Booking Strategy

Manishree Residency is a **single-property private luxury homestay** in Patrakar Puram, Gomti Nagar, Lucknow. Every route and section serves two goals: build immediate guest trust through editorial warmth + factual clarity, and drive frictionless qualified handoffs to **Airbnb** (the authoritative booking channel).

---

## 1. Navigation Architecture (Flat, Calm, Single-Property)

**Primary Desktop Nav (5 items + 1 Primary Booking CTA — removing redundant duplicate `/the-stay#spaces`):**
1. **The Stay** (`/the-stay` — includes anchor jump links to Spaces, Sleeping, Amenities, Rules)
2. **Gallery** (`/gallery`)
3. **Our Story** (`/our-story`)
4. **Explore Lucknow** (`/explore-lucknow`)
5. **Contact** (`/contact`)
6. **CTA Button:** `Check Dates ↗` (opens official Airbnb listing with pre-populated params when selected via the Booking Bar)

> **Rationale:** Current header duplicates `/the-stay` and `/the-stay#spaces`, creating ambiguous active-state highlighting. A crisp 5-link + 1-CTA bar mirrors Aman/Oberoi restraint while keeping mobile menu clean and fast.

**Sticky Mobile Booking CTA (Phase 04):**
- Compact bottom bar (`z-index: var(--z-sticky-cta)`, safe-area-inset-bottom aware) shown after scrolling past the hero on `/`, `/the-stay`, and `/gallery`: displays `Entire ground-floor home · Up to 6 guests` + `Check Dates ↗`.

---

## 2. Target Homepage Structure (16 Sections — Phase 02 Blueprint)

| # | Section | Primary Purpose | Key Content / Component | Conversion Role |
| --- | --- | --- | --- | --- |
| 1 | **Premium Navigation** | Wayfinding + persistent booking access | Transparent-to-solid sticky header, mobile `Drawer` | Always-accessible primary CTA |
| 2 | **Immersive Property Hero** | Emotional first impression (LCP) | Full-bleed/architectural hero photo (real photo when supplied), concise serif H1, private-home subtitle | Establishes quiet luxury in < 2s |
| 3 | **Property Overview & Key Selling Points** | Instant factual clarity | Clean fact strip (`2 Bedrooms · 2.5 Baths · Up to 6 Guests · Private Ground Floor · 4.96★`) | Eliminates multi-room confusion |
| 4 | **Booking CTA / Stay Planner Widget** | Intent capture + frictionless handoff | Interactive check-in/out range picker (`react-day-picker` v10) + guest selector (1–6) + Airbnb URL handoff | Core conversion engine |
| 5 | **Introduction to Manishree Residency** | Brand story & privacy reassurance | Editorial split: real home intro, independent entrance, bungalow ground floor | Builds emotional attachment |
| 6 | **The Property & Its Spaces** | Room clarity without hotel confusion | Architectural Bento/editorial overview of all 5 named spaces (Sun Room, Sky Room, Lounge, Kitchen, Courtyard) + explicit "one complete stay" note | Replaces generic listings |
| 7 | **Photography Experience** | Visual proof & immersion | Curated 5–7 photo editorial mosaic opening PhotoSwipe / accessible lightbox + link to `/gallery` | Biggest trust driver |
| 8 | **Amenities** | Practical reassurance | Clean grouped icons (Wi-Fi & workspace, kitchen, parking, step-free access, AC/comforts once confirmed) | Filters fit quickly |
| 9 | **Ideal Guest Experiences** | Self-qualification | 3 calm vignettes: Families visiting Lucknow, Remote/Business stays, Quiet celebrations/gatherings | Helps guests picture their stay |
| 10 | **Verified Guest Reviews** | Social proof | Live-verified Airbnb aggregate score (`4.96` / `79`+ reviews) + 3 owner-approved verbatim quotes when supplied | Reduces booking hesitation |
| 11 | **Host Introduction** | Human warmth (*mehmaan-nawaazi*) | Anushree's authentic story + Superhost/Guest Favourite badge (when verified) + portrait slot | Differentiator vs sterile hotels |
| 12 | **Explore Lucknow** | Destination appeal | Gomti Nagar & Patrakar Puram rhythm + credited Lucknow photography + curated highlights | Elevates trip desire |
| 13 | **Location & Accessibility** | Practical arrival confidence | Public neighbourhood map search (exact address withheld for privacy), step-free access summary | Removes arrival anxiety |
| 14 | **FAQs** | Objection handling | `DesignAccordion` answering top 6–8 real pre-booking questions | Handles hesitation cleanly |
| 15 | **Final Reservation CTA** | Closing conversion moment | High-contrast champagne/espresso editorial close with `Check Dates on Airbnb ↗` + `Message Host` | Captures bottom-of-page readers |
| 16 | **Professional Footer** | Trust, navigation & legal | Espresso canvas, high-res logo mark, Discover / Plan / Area-Only columns, Privacy & Terms, copyright | Completes brand polish |

> **Redundancy Removed:** Fold the standalone `home-ritual-section` (currently duplicating AI still lifes shown elsewhere) into a tighter single photography experience once real photos arrive. Keep total vertical scroll height tighter and more intentional on mobile.

---

## 3. Complete Route Map

| Route | Status | Primary Goal | Key Sections |
| --- | --- | --- | --- |
| `/` | Existing | Hero story, quick scan, conversion to Airbnb | 16-section flow above |
| `/the-stay` | Existing | StayVista-level residence specification | Fact ribbon, whole-home privacy explainer, sleeping arrangements breakdown (Sun Room / Sky Room / Lounge), full 5-space tour, grouped amenities, accessibility details, verified house rules, FAQ, booking CTA |
| `/gallery` | Existing | Full-screen visual exploration | Filter tabs (hide empty placeholder tabs until real photos arrive, or clearly mark "Coming soon — view live on Airbnb"), masonry/editorial grid, PhotoSwipe lightbox with zoom/swipe/keyboard/captions/attribution |
| `/our-story` | Existing | Brand soul & host trust | Philosophy, Manishree name/story, Anushree portrait & *mehmaan-nawaazi*, core values, Instagram link |
| `/explore-lucknow` | Existing | Local orientation without leaking street address | Gomti Nagar context, Patrakar Puram essentials, credited city landmark story (Bara Imambara), Google Maps search links, privacy note |
| `/contact` | Existing | Pre-booking questions & direct enquiries | Booking channel options (Airbnb primary, Instagram, Enquiry form), validated enquiry form with accessible `FormField` states, quick FAQ |
| `/privacy` | Existing | Transparent data notice | Enquiry handling, no DB storage, Resend disclosure, DPDP Act owner review note |
| `/terms` | Existing | Clear non-booking disclaimer | Website terms, Airbnb governs stays, owner review gate |
| `/not-found` | **Added in Phase 01** | Graceful branded 404 | Warm message, Return Home + Check Airbnb CTAs |
| `/robots.txt` & `/sitemap.xml` | Existing | SEO crawlability | Dynamic Next.js metadata routes (ensure unified `SITE_URL`) |
| `POST /api/enquiries` | Existing | Validated enquiry email relay | Zod validation, origin check, honeypot, rate limit, Resend timeout |

---

## 4. Booking Architecture (Airbnb-Authoritative Channel)

```text
Guest picks optional Check-in / Check-out / Guests (1–6)
   │
   ├─► Validates locally (future dates, checkOut > checkIn, 1..maxGuests)
   │
   ├─► Builds official Airbnb URL:
   │     https://www.airbnb.co.in/rooms/1590674098743485986
   │       ?check_in=YYYY-MM-DD
   │       &check_out=YYYY-MM-DD
   │       &adults=N
   │
   ├─► Transparent helper note:
   │     "Live availability, nightly pricing, and final confirmation are shown on Airbnb."
   │
   └─► Opens in new tab (rel="noopener noreferrer")
       (Optional privacy-safe event hook when owner enables analytics)
```

### Supported vs Unsupported Booking Behaviors

| Capability | Status | Exact Rule |
| --- | --- | --- |
| Prefilling `check_in`, `check_out`, `adults` on `/rooms/...` URL | Supported query params (standard Airbnb routing; confirm live behavior in browser verification) | Pass clean `YYYY-MM-DD` and integer `1–6`. If user leaves dates empty, link to clean base listing URL. |
| Passing `children` / `infants` / `pets` | Supported by Airbnb URL schema | Only expose once house rules for children/infants/pets are confirmed by owner. |
| Showing live blocked/available dates on site | **NOT supported without owner-supplied iCal feed** | **Never** fabricate availability, calendar blocks, or nightly INR prices. |
| Direct payment / reservation confirmation on site | **Out of scope** | Never build fake checkout or mock booking confirmations. |
| Pre-booking enquiries (`/api/enquiries`) | Built (email delivery inactive until `RESEND_API_KEY`, `ENQUIRY_TO_EMAIL`, `ENQUIRY_FROM_EMAIL` are set) | Keep graceful `503` configuration fallback directing guests to Airbnb; do **not** lose enquiries silently. |
| Per-isolate rate limit (`Map` in Edge route) | Best-effort only | Document limitation; upgrade to Upstash/Cloudflare KV/WAF rule if traffic scales. |
| Conversion tracking | Not installed yet | Define hook interface (`data-booking-cta="..."` already added to `BookingCTA`!) so privacy-conscious analytics (Plausible / Umami / GA4 with consent) can attach cleanly later without refactoring. |

---

## 5. Domain & Deployment Unification Decision Needed

Currently the repository contains **two conflicting deployment targets**:
- `.openai/hosting.json` + `vite.config.ts` (`vinext` + Cloudflare Workers) referencing `SITE_URL = https://manishree-residency-lucknow.deeploach33.chatgpt.site`
- `vercel.json` (`next build` + Vercel) deployed at `https://airbnb-lime-one.vercel.app/`

**Recommendation:** Confirm the single canonical production domain (ideally a custom domain like `manishreeresidency.com` or the chosen live host), set `SITE_URL` from `process.env.NEXT_PUBLIC_SITE_URL` with one authoritative fallback, and align `robots.txt`, `sitemap.xml`, canonical tags, `og:url`, and JSON-LD `LodgingBusiness` schema to that single URL.
