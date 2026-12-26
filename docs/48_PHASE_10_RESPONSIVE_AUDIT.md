# 48 — Phase 10 Complete Responsive & Viewport Audit

**Date:** 25 December 2026
**Routes Audited:** `/`, `/the-stay`, `/gallery`, `/our-story`, `/explore-lucknow`, `/contact`, `/privacy`, `/terms`, `/_not-found`

## Responsive Issue Register

| ID | Page / Component | Viewport | Severity | Root Cause | Implemented Fix | Status |
| --- | --- | --- | --- | --- | --- | --- |
| R10-01 | Global `MobileBookingBar` | `1024×768` | P1 | Breakpoint mismatch (`1079px` vs desktop nav `1024px`) caused 3 concurrent CTAs | Aligned `.stay-mobile-bar` / `.stay-booking-aside` / `.stay-layout-grid` to `1023px` (Phase 06, re-verified) | **Fixed** |
| R10-02 | `/explore-lucknow` Patrakar Puram CTA | `360×800` | P1 | `white-space: nowrap` overflowed `+20px` past card | Shortened label + mobile wrapping rule in `app/phase08-pages.css` (Phase 08) | **Fixed** |
| R10-03 | Global `MobileBookingBar` | `320–360px` | P2 | Tight gap/padding & long label clipped text (`8 gu...`) | Shortened idle label to `"Entire stay · 8 guests"` + `@media (max-width: 359px)` compact rule in `app/phase04-stay.css` | **Fixed** |
| R10-04 | Homepage `PropertyHighlights` | `1024×768` | P2 | `@media (max-width: 1120px)` forced `3+2` uneven wrap | Shifted breakpoint to `max-width: 1023px` in `app/phase02-hero.css` (5-col single row at `1024px`) | **Fixed** |
| R10-05 | Global `SiteFooter` mobile | `360–390px` | P3 | `display: inline-flex` detached trailing `↗` on 2-line wrap | Switched `.footer-location-link` to `display: inline` with inline SVG baseline | **Fixed** |
| R10-06 | Legacy `/contact` & Footer micro-text | All | P1 | Inherited `10px` body/label copy & `15px` checkbox | Bumped active Contact/Footer copy to `11–13.5px` and checkbox to `18×18px` (`app/globals.css`, `app/phase03-home.css`) | **Fixed** |
| R10-07 | Header wordmark subline | `≤ 430px` | P2 | `9px` subline below comfortable mobile legibility | Raised to `10px` (`letter-spacing: 0.11em`) in `app/phase02-hero.css` | **Fixed** |
| R10-08 | `ReviewsExplorerDialog` search input | All | P2 | `outline: none` removed focus ring inside `.trust-search-field` | Added `:focus-within { outline: 2px solid var(--mr-focus-ring); outline-offset: 2px }` | **Fixed** |
| R10-09 | Homepage `/` (`home-cta-*` & `.amenity-tabs`) | `320×640` | P0 | `white-space: nowrap` buttons (`READ ALL 98 REVIEWS`, `EXPLORE GOMTI NAGAR`) expanded viewport ~`+46px`, clipping header `[≡]`, `MobileBookingBar` (`BOOK YOUR S`), and Nav Drawer | Wrapped `.home-cta-*` at `≤ 640px` + contained `.amenity-tabs` (`max-width: 100%; min-width: 0; overflow-x: clip` on `.home-amenities`) | **Fixed & Re-Verified** |
| R10-10 | `Skip to content` link (`app/layout.tsx`) | All (keyboard) | P1 | Rendered *after* `<SiteHeader />` (Tab Stop #9 instead of #1) | Moved `<a className="skip-link" href="#main-content">` above `<SiteHeader />` | **Fixed & Re-Verified** |
