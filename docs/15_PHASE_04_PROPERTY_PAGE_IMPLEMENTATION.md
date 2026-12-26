# 15 — Phase 04 Property Page Implementation (`/the-stay`)

**Phase:** 04 of 12 — Complete Property Details and The Stay Page Redesign
**Date:** 25 December 2026
**Goal:** Transform `/the-stay` into a comprehensive, conversion-focused luxury residence showcase combining Airbnb-level property transparency, StayVista-level amenity clarity, SaffronStays-level guest expectations, and Aman-level calm editorial presentation — strictly preserving the **single complete private residence** business model.

---

## 1. Core Business Rule Preserved
- Manishree Residency is **one complete private ground-floor residence** with 5 named internal spaces (`The Sun Room`, `The Sky Room`, `The Lounge`, `The Kitchen`, `The Courtyard`).
- Zero individual room booking calendars, zero room-level prices, zero hotel inventory semantics.
- Every reservation control links directly to the official Airbnb listing (`https://www.airbnb.co.in/rooms/1590674098743485986`) with verified query-parameter pre-filling (`?check_in=&check_out=&adults=`).

---

## 2. Final `/the-stay` Page Architecture (17 Sections)

| # | Section / Component | Key Functionality & Content |
| --- | --- | --- |
| 1 | `SiteHeader` *(Phase 02)* | Solid ivory header at `y=0`, accurate `The Stay` / `Our Spaces` hash active indicator |
| 2 | `StayHero` (`components/stay/stay-hero.tsx`) | Compact editorial hero: property name, Patrakar Puram / Gomti Nagar location, complete residence badge, verified rating (`4.98 · 98 reviews · Top 5% · Superhost · Instant Book`), primary `Book the Residence on Airbnb ↗`, secondary links (`View 54 real photos ↗`, `Ask the host ↗`) |
| 3 | `StayPhotoShowcase` (`components/stay/stay-photo-showcase.tsx`) | **Desktop:** `1 + 4` architectural grid (`The Lounge` featured + 4 spaces) displaying real Airbnb category photo counts (`12`, `7`, `7`, `12`, `9`) inside honest tonal plates awaiting owner-approved originals. **Mobile (`<=900px`):** Swipeable **Embla Carousel** (`components/ui/carousel.tsx`) with Prev/Next controls and live counter (`1 / 5 · The Lounge`). Bottom honesty bar links directly to all 54 official Airbnb photos + `/gallery` |
| 4 | `StaySubnav` (`components/stay/stay-subnav.tsx`) | Sticky horizontal in-page anchor nav (`Overview`, `Sleeping`, `Spaces`, `Amenities`, `Accessibility`, `House Rules`, `FAQs`) pinned cleanly under `SiteHeader`, `IntersectionObserver` active-section tracking, `scroll-margin-top` offsets, horizontal mobile scroll with zero page overflow |
| 5–6 | `StayOverviewSection` (`stay-details-sections.tsx`) | Complete ground-floor summary, 5-item inline highlight strip (`Entire ground floor`, `2 bedrooms`, `Up to 8 guests`, `2.5 bathrooms`, `Gomti Nagar`), **Guest Access & Privacy** 4-card breakdown (incl. exterior-only CCTV note), and **Suitability** strip (`Family stays`, `Business travel`, `Leisure travellers`, `Longer visits 28+ days`) |
| 7 | `StaySleepingSection` (`stay-details-sections.tsx`) | 3 cards (`The Sun Room`, `The Sky Room`, `The Lounge`) mapping Instagram names to Airbnb labels (`Bedroom 1`, `Bedroom 2`, `Additional bedding`), verified bed/cot setup, plus explicit callout flagging the live Airbnb discrepancy (`2` floor mattresses in widget vs up to `4` extra beds at `₹1,000/night` in description) |
| 8 | `StaySpacesSection` (`stay-details-sections.tsx`) | 5 distinct alternating editorial walkthrough blocks (`#sun-room`, `#sky-room`, `#the-lounge`, `#the-kitchen`, `#the-courtyard`) with verified features, Airbnb photo counts, and tonal plates ready for `photoSrc` swap |
| 9 | `StayAmenities` (`components/stay/stay-amenities.tsx`) | 9-item featured summary grid + **`View All Amenities & Policies (11 Categories)`** trigger opening a **Radix `Dialog`** on desktop (`>=768px`, `max-h-[82vh]`, scrollable) or **Radix bottom `Sheet`** on mobile (`<768px`, `90svh`, scrollable, safe-area inset). Color-coded status legend separates `Available`, `Upon request / chargeable`, and `Not available` (incl. `Carbon monoxide alarm` strikethrough, vegetarian kitchen rule, no meals, `₹1,000` extra bed, `₹100/day` utensil cleaning, `₹700/night` driver bed) |
| 10 | `StayAccessibilitySection` (`stay-details-sections.tsx`) | Dedicated card summarizing the 11 Airbnb-reviewed features (single-level home, `>32 in` entrance, disabled parking spot, step-free bedrooms/lounge/kitchen/Bath 1/WC, grab bars + step-free shower), honestly avoiding universal wheelchair certification claims |
| 11 | `StayHouseRulesSection` (`stay-details-sections.tsx`) | 12-row verified `<dl>` policy table (`2:00 pm` / `10:00 am`, 8 max, no smoking/vaping, no pets, no parties/filming, quiet hours `10 pm–9 am`, veg cooking rule, gov ID proof, HOA/checkout rules) + separate **Confirm with Anushree** box |
| 12 | `StayBookingCard` (`components/stay/stay-booking-card.tsx`) | Sticky desktop right-rail (`>=1080px`, `360px` wide) with verified `4.98 (98)` badge, `react-day-picker` v10 2-month Popover (`collisionPadding={16}`, compact `--cell-size: 2.2rem`), `1–8` guest stepper, inline validation alerts, Airbnb handoff, check-in/out summary, and zero fabricated nightly prices |
| 13 | `StayMobileBar` (`components/stay/stay-mobile-bar.tsx`) | Compact sticky bottom CTA (`<1080px`) displaying `Entire residence · 8 guests · 4.98 (98)` + `Check Dates ↗`. Automatically hides at `y=0` and whenever `.home-closing` or `.site-footer` enters the viewport (`IntersectionObserver`) |
| 14 | `StayTrustStrip` (`stay-details-sections.tsx`) | Deep sage-olive trust band (`4.98 / 5 · 98 reviews · Top 5% of homes · Hosted by Anushree · 100% response rate`) + `Read Verified Reviews ↗` |
| 15 | `StayFaqSection` (`stay-details-sections.tsx`) | Focused Radix UI `Accordion` reusing verified `FAQS` with keyboard navigation and crisp focus rings |
| 16–17 | `HomeClosing` + `SiteFooter` *(Phase 03)* | Seamless dark espresso closing reservation banner and brand-aligned footer |

---

## 3. Defects Caught & Fixed During Live QA
1. **Honesty bar dark button arrow contrast (`.stay-showcase-btn svg`):** Overly broad `.stay-showcase-bar svg` painted the white button arrow dark terracotta (`#924326` on `#2C1F1B`). Scoped to `.stay-showcase-bar p svg` and forced `.stay-showcase-btn svg { color: currentColor; }`.
2. **Embla carousel arrow hover inversion:** Default shadcn `outline` hover styling flipped arrow text white on cream. Added explicit `hover:border-[var(--mr-terracotta-deep)] hover:bg-[var(--mr-cream)] hover:text-[var(--mr-terracotta-deep)]`.
3. **Modal / Sheet `z-index` collision with fixed header:** `components/ui/dialog.tsx` and `components/ui/sheet.tsx` used `z-50` (same layer as `.luxury-header`). Upgraded both overlays and content to `z-[var(--z-modal)]` (`100`) and set `StayAmenities` desktop dialog `max-h-[82vh]`.
4. **Sticky booking card calendar clipping at `900px` viewport height:** Added `collisionPadding={16}`, `max-h-[calc(100vh-32px)] overflow-y-auto`, and compact `[--cell-size:2.2rem]` inside `StayBookingCard`.
5. **Subnav 1px seam & mobile hero eyebrow middot wrap:** Adjusted `.stay-subnav` `top: calc(var(--header-height) + env(safe-area-inset-top, 0px) - 1px)` and hid the `·` separator on `<640px` in `StayHero`.

---

## 4. Files Created / Modified
- **Created:** `components/stay/{stay-hero,stay-photo-showcase,stay-subnav,stay-amenities,stay-booking-card,stay-details-sections,stay-mobile-bar}.tsx`, `app/phase04-stay.css`, `docs/15_PHASE_04_PROPERTY_PAGE_IMPLEMENTATION.md`, `docs/16_PHASE_04_COMPONENT_REFERENCES.md`, `docs/17_PHASE_04_PROPERTY_DATA_VERIFICATION.md`, `docs/18_PHASE_04_VISUAL_VERIFICATION.md`.
- **Modified:** `lib/site-data.ts` (added `STAY_SHOWCASE_SLOTS`, `SLEEPING_ARRANGEMENTS`, `STAY_AMENITY_GROUPS`, `HOUSE_RULES_VERIFIED`, `RULES_TO_CONFIRM`, `GUEST_ACCESS_ITEMS`, `SPACE_EDITORIAL_EXTENDED`), `app/the-stay/page.tsx`, `app/globals.css`, `components/ui/dialog.tsx` (`z-[var(--z-modal)]`), `components/ui/sheet.tsx` (`z-[var(--z-modal)]`), `docs/07_ISSUE_REGISTER.md`, `docs/08_DEVELOPMENT_ROADMAP.md`.
