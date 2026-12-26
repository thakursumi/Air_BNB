# 29 — Phase 07 Trust, Reviews, Host & Amenities Implementation

**Phase:** 07 of 12 — Complete Guest Trust, Reviews, Amenities and Host Experience
**Date:** 25 December 2026
**Goal:** Establish a single centralized, honestly attributed trust architecture unifying guest ratings, category scores, mention themes, approved-review foundations, Anushree's host profile, 11-category amenities with derived counts, keyboard-accessible amenity tabs, and schema-compliant `LodgingBusiness` JSON-LD — with zero invented testimonials, host portraits, awards, or live-sync claims.

---

## 1. Centralized Architecture

| File | Responsibility |
| --- | --- |
| **`lib/trust.ts`** | Single source of truth: `TRUST_RATING` (`syncMode: "manual"`, verification date, independent-site disclaimer), `TRUST_SUB_RATINGS` (6 verified categories), `TRUST_THEMES` (8 aggregate mention counts), `APPROVED_TESTIMONIALS` (`[]` until owner logs written permissions), `HOST_PROFILE` (verified Anushree data, `photoApproved: false`, `languages: undefined`), `getAmenitySummaryStats()` (exact derived counts), and `buildLodgingJsonLd()` (no third-party `aggregateRating`/`review`, no private street address) |
| **`components/trust/guest-review-card.tsx`** | Reusable quiet-luxury testimonial card supporting approved display name, optional approved avatar, rating, stay context, expand/collapse for long notes, and official source link (no giant decorative quote marks or fake stock avatars) |
| **`components/trust/reviews-explorer-dialog.tsx`** | Accessible search + category filter + empty state dialog — **mounted conditionally only when `APPROVED_TESTIMONIALS.length > 0`** so zero dead/fake filter controls appear publicly |
| **`app/phase07-trust.css`** | Styles for verification notice, theme caption, `GuestReviewCard`, `ReviewsExplorerDialog`, `home-host-portrait` photo slot, `/our-story` host stats grid, amenities modal enquiry CTA, and `prefers-reduced-motion` |
| **`scripts/test-trust.mjs`** | Automated Node test suite (`5/5 PASS`) guarding manual-sync disclosure, score bounds, zero fabricated reviews/avatars, exact amenity totals, and schema hygiene |

---

## 2. Surfaces Unified in Phase 07
- **`components/home/home-reviews.tsx`** — consumes `lib/trust.ts`; adds accessible `role="meter"` bars with `aria-valuetext`; distinguishes aggregate mention counts from direct quotes; adds independent-website & manual-verification disclaimer; wires conditional `GuestReviewCard` grid + `ReviewsExplorerDialog`.
- **`components/home/home-host.tsx`** — consumes `HOST_PROFILE`; supports owner-approved portrait slot (`photoSrc && photoApproved`) while rendering tasteful typographic monogram until portrait is supplied; adds honest `limitationsNote` (no 24/7 concierge or instant-reply guarantees).
- **`app/our-story/page.tsx`** — upgraded Anushree host profile to match homepage credibility grid (`role`, `tenure`, `responseRate`, `responseTime`, `caretakerNote`, `limitationsNote`, optional approved portrait slot, Airbnb link + `/contact` enquiry link).
- **`components/home/home-amenities.tsx`** — added WAI-ARIA `ArrowLeft`/`ArrowRight`/`Home`/`End` keyboard navigation on `role="tablist"` with roving `tabIndex` and dynamic category count.
- **`components/stay/stay-amenities.tsx`** — shows exact derived status counts (`availableCount` / `uponRequestCount` / `unavailableCount`) from `getAmenitySummaryStats()`, notes summary vs 71 Airbnb-listed items, and adds a `/contact` enquiry CTA footer inside both desktop `Dialog` and mobile `Sheet`.
- **`components/stay/stay-details-sections.tsx`** — `StayTrustStrip` reads `TRUST_RATING` and `HOST_PROFILE` so homepage and `/the-stay` stay identical (including verification date `25 December 2026`).
- **`app/layout.tsx`** — delegates `LodgingBusiness` JSON-LD directly to `buildLodgingJsonLd()` (verified `checkinTime: "14:00"`, `checkoutTime: "10:00"`, `numberOfRooms: 2`, `petsAllowed: false`, 10 verified `amenityFeature` entries).

---

## 3. Maintainable Content Update Workflow (No Unnecessary CMS)
1. **Update rating / review count / sub-ratings / mention counts:** Edit `PROPERTY`, `REVIEW_SUB_RATINGS`, and `GUEST_MENTION_TAGS` in `lib/site-data.ts` and bump `listingVerifiedAt` / `listingVerifiedLabel`. Every surface (`HomeReviews`, `StayTrustStrip`, `PropertyHighlights`, `StayHero`, `StayBookingCard`, `MobileBookingBar`) updates together.
2. **Add owner-approved guest quotes:** Append verified entries with written `permissionGrantedAt` to `APPROVED_TESTIMONIALS` in `lib/trust.ts`. `GuestReviewCard` grid and `ReviewsExplorerDialog` activate automatically.
3. **Add owner-approved host portrait:** Place optimized image in `public/images/host/` and set `photoSrc`, `photoAlt`, and `photoApproved: true` inside `HOST_PROFILE` in `lib/trust.ts`. Both `/` and `/our-story` switch automatically from monogram to portrait.
4. **Update amenities:** Edit `STAY_AMENITY_GROUPS` in `lib/site-data.ts`; `getAmenitySummaryStats()` recomputes modal counts automatically.
5. **Re-run verification:** `node scripts/test-booking.mjs && node scripts/test-trust.mjs && npm run lint && npx next build && npx tsc --noEmit`.
