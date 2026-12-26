# 16 — Phase 04 Component & Market References

Every component and benchmark reference used to shape `/the-stay` is documented below with exact URL, observed principle, original Manishree implementation, and compatibility/limitations. Zero new npm dependencies were added — existing `radix-ui`, `embla-carousel-react`, `react-day-picker`, `date-fns`, and `lucide-react` powered every interaction.

---

## 1. Market Benchmarks Applied

| Brand & Exact URL | Observed Principle | Applied to `/the-stay` |
| --- | --- | --- |
| **Airbnb listing** — https://www.airbnb.co.in/rooms/1590674098743485986 | `1+4` photo tour header, room-by-room sleeping clarity, categorized amenities modal, explicit unavailable/safety flags, sticky right-rail reservation card | `StayPhotoShowcase`, `StaySleepingSection`, `StayAmenities`, `StayBookingCard`, `StayHouseRulesSection` |
| **Booking.com** — https://www.booking.com/ | Sticky right-rail booking anchor on desktop + compact bottom bar on mobile, clear policy/rules table (`dt`/`dd`) | `StayBookingCard`, `StayMobileBar`, `StayHouseRulesSection` |
| **StayVista** — https://www.stayvista.com/ | Clear distinction between included comforts vs optional chargeable add-ons | `Guest Services & Add-ons` group (`₹1,000` extra bed, `₹100/day` utensil cleaning, `₹700/night` driver bed, green gas actuals) |
| **SaffronStays** — https://www.saffronstays.com/ | Family-first suitability, caretaker clarity, honest house rules | `StayOverviewSection`, `StayHouseRulesSection` |
| **Plum Guide** — https://www.plumguide.com/ | Architectural editorial spacing, factual honesty without inflated claims | `StaySpacesSection` alternating editorial layout + honest discrepancy callout |
| **Vrbo** — https://www.vrbo.com/ | Prominent "entire home" reassurance & safety disclosures | `StayHero`, `StayOverviewSection`, CO alarm transparency |
| **Aman / Six Senses / Rosewood / One&Only / Oberoi / Belmond** | Calm ivory/espresso palette, sharp `0px` geometry, restrained serif headings, zero promo clutter | Overall visual system & typography across all 17 sections |

*(Local competitor listings `575791868701429804` and `822297557301212106` were previously audited live in Phase 01 — see `docs/02_MARKET_BENCHMARKING.md` — reinforcing Manishree's lead on 11 accessibility features, EV/e-bike chargers, Instant Book, and smoke-alarm safety.)*

---

## 2. Component Reference Mapping

| Component | Exact Reference URL(s) | Observed Principle | Original Implementation | Limitations / Why Chosen |
| --- | --- | --- | --- | --- |
| **Photo Showcase Grid & Mobile Slider** (`StayPhotoShowcase`) | https://www.embla-carousel.com/examples/ · https://ui.shadcn.com/docs/components/carousel · https://photoswipe.com/ | Dominant `1+4` desktop collage; touch-swipeable mobile carousel with live counter | CSS Grid (`4 cols × 2 rows`, featured `2×2`) + already-installed `embla-carousel-react` via `components/ui/carousel.tsx` | Skipped `keen-slider.io` & `swiperjs` (duplicate bundles). PhotoSwipe reserved for Phase 05 once real high-res photos arrive. |
| **Sticky Section Subnav** (`StaySubnav`) | https://ui.aceternity.com/components/sticky-scroll-reveal · https://ui.shadcn.com/docs/components/scroll-area | Calm persistent jump navigation with active section underline and scroll offsets | Pure CSS `position: sticky` under `SiteHeader` + `IntersectionObserver` active tracking (`scroll-margin-top`) | Avoided forced tab-hiding so all content stays indexable, printable, and accessible on one scroll. |
| **Alternating Space Walkthrough** (`StaySpacesSection`) | https://ui.aceternity.com/components/bento-grid · https://magicui.design/docs/components/bento-grid | Distinct alternating editorial image/copy cadence for room storytelling | 5 alternating `2-col` editorial blocks with tonal plates ready for `photoSrc` swap | Rejected repetitive 5-card grid and hotel booking buttons; zero AI rooms displayed. |
| **Amenities Dialog & Mobile Drawer** (`StayAmenities`) | https://ui.shadcn.com/docs/components/dialog · https://www.radix-ui.com/primitives/docs/components/dialog · https://ui.shadcn.com/docs/components/drawer | Featured quick-scan grid + full categorized overlay (desktop dialog / mobile bottom sheet) | Radix `Dialog` (`>=768px`, `z-[var(--z-modal)]`) & Radix `Sheet` (`<768px`, `90svh`) wrapping 11 verified groups | Zero extra `vaul` dependency needed; native Radix focus trap, `Escape`, return focus, and scroll containment. |
| **Sticky Reservation Card** (`StayBookingCard`) | https://ui.shadcn.com/docs/components/date-picker · https://daypicker.dev/ · https://ui.shadcn.com/docs/components/popover | Desktop right-rail sticky conversion anchor with clean range calendar & guest stepper | Reuses installed `react-day-picker` v10 + `date-fns` v4 + Radix `Popover` (`collisionPadding={16}`) | Live availability & nightly rates strictly remain on Airbnb (zero mock pricing). |
| **Mobile Sticky Bar** (`StayMobileBar`) | https://www.booking.com/ · https://www.airbnb.com/ | Compact thumb-zone CTA bar hiding at hero top and near footer | `IntersectionObserver` on `.home-closing` & `.site-footer` + `safe-area-inset-bottom` | Never obstructs hero headline or closing/footer CTAs. |
| **Property FAQ** (`StayFaqSection`) | https://ui.shadcn.com/docs/components/accordion · https://www.radix-ui.com/primitives/docs/components/accordion | Keyboard-navigable accessible disclosure accordion | Reuses `components/ui/accordion.tsx` (Radix UI `1.6.7`) | Zero decorative clutter. |
| **Icons** | https://lucide.dev/icons/ | Uniform thin-stroke hospitality iconography (`1.2–1.7px`) | `lucide-react` `1.31.0` already installed | Clean visual consistency with Phases 01–03. |
