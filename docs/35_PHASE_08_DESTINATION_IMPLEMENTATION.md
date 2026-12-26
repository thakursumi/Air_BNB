# 35 — Phase 08 Explore Lucknow Implementation

**Phase:** 08 of 12 — Complete Our Story & Explore Lucknow Experience
**Date:** 25 December 2026
**Route:** `/explore-lucknow` ([app/explore-lucknow/page.tsx](file:///Users/sumitthakur/Documents/property25/Air_BNB/app/explore-lucknow/page.tsx))

---

## 1. Centralized Data Architecture
- **`lib/destinations.ts`** serves both `/explore-lucknow` and the homepage `HomeLucknow` preview (`getHomePreviewDestinations()`), ensuring zero drift between pages.
- **`19` verified public entries** across 6 active filter categories (`Heritage`, `Food & Culture`, `Shopping`, `Parks`, `Nearby Essentials`, `Transport`) — all backed by official/public sources checked `25 December 2026`.
- **`scripts/test-destinations.mjs` (`5/5 PASS`)** validates unique IDs, ISO dates, zero raw coordinates/private addresses, valid photo attribution, valid category/itinerary references, and safe Google Maps URL encoding.

## 2. Page Structure
1. **Cinematic Destination Hero** — Full-bleed authentic `bara-imambara.jpg` (`CC BY 2.5` by Mukerjee, Wikimedia Commons — credited and explicitly distinguished from property imagery) with CTAs to `#destinations` and `#neighbourhood-map`.
2. **Gomti Nagar Neighbourhood Intro** — Public `Patrakar Puram, Gomti Nagar, Lucknow` anchor with privacy note (*exact address shared only after booking*).
3. **Interactive Destination Explorer (`components/lucknow/destination-explorer.tsx`)** — WAI-ARIA `role="tablist"` with roving `tabIndex` + `ArrowLeft`/`ArrowRight`/`Home`/`End` keyboard switching, live counts, responsive card grid, `View on map`, and `Directions ↗`.
4. **Click-to-Load Interactive Map (`components/lucknow/neighbourhood-map.tsx`)** — Keyless Google Maps Embed (`output=embed`), zero external requests before user opt-in, public-landmark quick selector rail, accessible alternative list, graceful error fallback, and direct `Open in Google Maps ↗` link.
5. **Awadhi Food & Local Culture** — 3-card editorial overview (`Awadhi culinary heritage`, `Chikankari hand embroidery`, `Evening strolls & architecture`), clearly separated from homestay services (no meals/tours claimed).
6. **Transport & Connectivity** — 4 structured transit hubs (`Gomti Nagar Railway Station`, `Charbagh Railway Station`, `Chaudhary Charan Singh International Airport`, `Lucknow Metro Red Line`) with no complimentary pickup claims.
7. **Suggested Flexible Itineraries** — 4 self-guided sequences (`One-Day Heritage Route`, `Food, Craft & Bazaars`, `Family Leisure & Green Spaces`, `Gomti Nagar Slow Day`) linking directly to Google Maps for each stop.
8. **Shared `HomeClosing`** — Official Airbnb reservation handoff.
