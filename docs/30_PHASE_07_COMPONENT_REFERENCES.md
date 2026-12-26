# 30 — Phase 07 Market & Component Reference Library

Every external reference below was evaluated for design principles, usability, licensing, and compatibility with Next.js 16 + React 19 + Tailwind v4 — without installing redundant libraries or copying proprietary interfaces.

---

## 1. Market Benchmarks

| Reference URL | Category | Observed Principle | Applied to Manishree Residency | Limitations |
| --- | --- | --- | --- | --- |
| `https://www.airbnb.co.in/rooms/1590674098743485986` | Official listing | Aggregate score, 6 sub-rating bars, guest mention counts, host profile stats, 11-item accessibility disclosure | Ground-truth data source (`4.98 / 5`, `98` reviews, Top 5%, Superhost, 11 accessibility features) | Third-party platform; manually verified — no auto-sync API |
| `https://www.airbnb.co.in/rooms/575791868701429804` | Local competitor | Clean rating hierarchy & trust cues above booking CTA | Reinforced concise hero + Stay trust strip placement | Competitor ratings not comparable without identical review count |
| `https://www.airbnb.co.in/rooms/822297557301212106` | Local competitor | Scannable amenity grouping & clear house expectations | Status-legend grouping (`Available` / `Upon request` / `Not available`) | Avoid dense badge clutter |
| `https://www.booking.com/` | Trust & reviews | Category sub-rating bars with numeric anchor & review count attribution | Accessible `role="meter"` bars + explicit verification date | Did not copy dense OTA visual clutter |
| `https://www.vrbo.com/` | Trust & reviews | Clear property-level privacy + transparent house-rule disclosures | Single private ground-floor residence rule + CO alarm honesty | Not a multi-property portal |
| `https://www.tripadvisor.com/` | Trust & reviews | Distinction between aggregate ratings and individual verified quotes | Explicit mention-count caption separating summaries from direct quotes | No third-party widget embed (perf/privacy) |
| `https://www.stayvista.com/` | Premium rentals | Structured amenities modal + host/caretaker transparency | 11-category modal/sheet with caretaker note (`Mr. Anand`) | Avoid promo/discount banners |
| `https://www.saffronstays.com/` | Premium rentals | Family suitability + meal/kitchen clarity | Explicit vegetarian-cooking rule & no-meals-included disclosure | Single-residence copy only |
| `https://www.plumguide.com/` | Curated trust | Editorial restraint & honest limitations | Disclosed missing CO alarm, unverified bed dimensions, no 24/7 concierge claim | Kept concise quiet-luxury tone |
| `https://www.aman.com/` / `sixsenses.com` / `rosewoodhotels.com` / `oberoihotels.com` / `thehoxton.com` | Luxury storytelling | Calm typography, generous negative space, restrained host narratives | Typographic monogram panel while host portrait is pending; olive/cream contrast | No editorial photography pretending to be the host or rooms |

---

## 2. Component References Selected vs Skipped

| Reference URL | Decision | Implementation Choice & Rationale |
| --- | --- | --- |
| `https://ui.shadcn.com/docs/components/progress` | **Pattern adapted (native)** | Used semantic CSS `role="meter"` bars with `aria-valuemin`/`max`/`now`/`valuetext` — zero extra runtime bundle |
| `https://ui.shadcn.com/docs/components/chart` / `https://recharts.org/` | **Skipped** | 6 simple horizontal rating bars need 0 KB of charting JS; Recharts would bloat bundle unnecessarily |
| `https://ui.aceternity.com/components/animated-testimonials` / `infinite-moving-cards` / `https://magicui.design/docs/components/marquee` | **Skipped** | Zero authorized verbatim quotes currently exist (`APPROVED_TESTIMONIALS = []`); auto-scrolling marquees violate quiet-luxury & reduced-motion restraint |
| `https://ui.shadcn.com/docs/components/card` | **Adapted** | Built reusable `GuestReviewCard` (`components/trust/guest-review-card.tsx`) ready for owner-approved quotes |
| `https://ui.shadcn.com/docs/components/dialog` & `drawer`/`sheet` | **Reused (existing)** | Powered `StayAmenities` (Dialog desktop / Sheet mobile) and `ReviewsExplorerDialog` (conditional) |
| `https://ui.shadcn.com/docs/components/tabs` | **Native WAI-ARIA pattern** | Upgraded `HomeAmenities` `role="tablist"` with roving `tabIndex` and `ArrowLeft`/`ArrowRight`/`Home`/`End` keyboard navigation |
| `https://ui.shadcn.com/docs/components/input` | **Reused style** | Clean `.trust-search-field` inside `ReviewsExplorerDialog` (activates only when approved quotes exist) |
| `https://lucide.dev/icons/` | **Reused (existing)** | Consistent `1.35–1.7px` stroke iconography (`Star`, `Award`, `BadgeCheck`, `Clock`, `MinusCircle`, `Check`, `Search`) |
| `https://motion.dev/docs/react` / `https://gsap.com/` | **Skipped in Phase 07** | Reused existing CSS transitions + `ScrollReveal` with `prefers-reduced-motion` compliance (Phase 07 avoids duplicate animation libs) |
