# 38 — Interactive Map Integration & Privacy Verification

**Date:** 25 December 2026
**Implementation:** `components/lucknow/neighbourhood-map.tsx`

---

## 1. Architecture Decision
- **Provider:** Keyless Google Maps Embed (`https://maps.google.com/maps?q=<encoded>&z=<zoom>&output=embed`) + standard Google Maps URLs (`https://www.google.com/maps/search/?api=1&query=<encoded>`).
- **Why click-to-load:**
  1. Zero third-party network requests or cookies before a visitor explicitly clicks **`Load interactive map`** or **`View on map`** on a card.
  2. Zero paid API keys or unauthorized tile-server scraping (no OpenStreetMap tile-policy risk).
  3. Zero extra mapping JS bundle (`0 KB` Leaflet/MapLibre overhead).

## 2. Privacy & Safety Rules Verified
- **No private coordinates or street address:** Default anchor is strictly `"Patrakar Puram, Gomti Nagar, Lucknow, Uttar Pradesh, India"`. Automated test `scripts/test-destinations.mjs` asserts zero raw GPS decimal strings (`\d+\.\d{4,}`) across all `19` destination queries and the default anchor.
- **Explicit fallback:** On iframe load error (or if blocked by a browser privacy extension / firewall), renders clear guidance with a direct **`Open in Google Maps ↗`** button.
- **Accessible alternative:** Complete keyboard-navigable button rail and full card list remain visible regardless of map load state.
- **Production caveat:** Keyless `output=embed` relies on Google's public embed endpoint; if the owner later wants custom multi-pin markers on a single canvas or guaranteed SLA quotas, migrate to Google Maps Platform (with API key + referrer restriction + billing limit) or an approved commercial MapLibre tile provider.
