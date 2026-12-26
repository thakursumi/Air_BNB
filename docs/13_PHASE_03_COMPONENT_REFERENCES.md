# 13 — Phase 03 Component & Market References

Every major Phase 03 homepage section is mapped below to its benchmark reference URL, observed design principle, original implementation approach, responsive & accessibility handling, and verification status.

---

## 1. Luxury & Rental Market Benchmarks

| Reference & Exact URL | Observed Design Principle | How Applied in Phase 03 | Status |
| --- | --- | --- | --- |
| Aman — https://www.aman.com/ | Calm vertical pacing, sharp `0px` geometry, restrained serif headlines, seamless dark footer | Surface cadence, zero rounded SaaS card soup, `HomeClosing` & `SiteFooter` | Live verified (Phase 01) |
| Six Senses — https://www.sixsenses.com/en/ | Editorial visual rhythm pairing poetic serif titles with calm honest copy | `HomeIntro`, `HomeGalleryPreview` dark mosaic | Live verified (Phase 01) |
| Rosewood — https://www.rosewoodhotels.com/en/default | "Sense of Place" heritage framing & personal hospitality voice | `HomeHost` (*mehmaan-nawaazi*), `HomeLucknow` | Live verified (Phase 02) |
| One&Only — https://www.oneandonlyresorts.com/ | Experience-led stay framing rather than dry room tables | `HomeExperiences` 6 rule-compatible guest profiles | Live verified (Phase 02) |
| Belmond — https://www.belmond.com/ | "Slow luxury" chapter-like narrative flow, varied aspect ratios, warm non-black ink (`#2C1F1B`) | Alternating section rhythm + espresso canvas | Research verified (Phase 03) |
| Taj Hotels — https://www.tajhotels.com/ | Regal Indian warmth paired with crisp contemporary hierarchy | Gracious hospitality tone without hotel over-claiming | Research verified (Phase 03) |
| The Hoxton — https://thehoxton.com/ | Approachable neighbourhood context | `HomeLocation` Patrakar Puram / Gomti Nagar framing | Live verified (Phase 02) |
| Oberoi Hotels — https://www.oberoihotels.com/ | Dignified restraint & direct conversion clarity | Calm CTAs (`Book Your Stay on Airbnb ↗`) | Live verified (Phase 02) |
| SaffronStays — https://www.saffronstays.com/ | High-touch family homestay inclusions vs house rules clarity | `HomeAmenities` honest kitchen/safety notes & caretaker mention | Live verified (Phase 02) |
| StayVista — https://www.stayvista.com/ | Practical group clarity (capacity, layout, add-ons) | Whole-home disclaimer + `HomeSpaces` chips | Live verified (Phase 01) |
| Airbnb — https://www.airbnb.com/ | Sub-rating bars, mention tag counts, 8-category amenity grouping, accessibility clarity | `HomeReviews`, `HomeAmenities`, `HomeLocation` | Live listing verified |
| Plum Guide — https://www.plumguide.com/ | Descriptive editorial framing & evidence-based trust anchors | Honest photography plates + verified factual specs | Research verified |
| Vrbo — https://www.vrbo.com/ | Explicit whole-home reassurance & honest safety disclosure | Whole-home bar + smoke/CO alarm honesty | Research verified |

---

## 2. Component Reference Mapping (Per Section)

### Property Introduction (`HomeIntro`)
- **Reference URLs:** https://www.belmond.com/ · https://magicui.design/docs/components/blur-fade
- **Observed Principle:** Asymmetric image/story split with gentle entrance settle and crisp scannable assurances.
- **Original Implementation:** Server-rendered 2-col editorial split with `morning-chai.webp` (`4:5`, seal removed), 4 distinct infrastructure assurances (`<dl>`), and `ScrollReveal` transform/opacity entrance (no Gaussian blur fade to keep LCP crisp and mobile GPU light).
- **Responsive:** 2-col desktop → stacked image-above-copy at `<=1024px`, 1-col assurances at `<=680px`.
- **Accessibility:** Semantic `aria-labelledby`, `<figure>/<figcaption>` honest disclosure, `<dl>/<dt>/<dd>` assurances.
- **Verification:** **PASS** (9 viewports, `1440×900`–`360×800`).

### Five Spaces Bento (`HomeSpaces`)
- **Reference URLs:** https://ui.aceternity.com/components/bento-grid · https://ui.aceternity.com/components/focus-cards · https://magicui.design/docs/components/bento-grid
- **Observed Principle:** Asymmetric multi-span showcase (featured wide tiles + supporting trio) with subtle sibling dimming on desktop hover to spotlight the active space.
- **Original Implementation:** Pure-CSS 6-column Bento (`The Lounge` & `The Sun Room` span 3 each; `The Sky Room`, `The Kitchen`, `The Courtyard` span 2 each), pure-CSS `@media (hover: hover)` sibling dimming (`opacity: 0.78`), honest architectural tonal plates (until `SPACE_DETAILS[id].photoSrc` is populated with real photos), verified feature chips, and explicit whole-home honesty bar.
- **Responsive:** 6-col bento (`>1024px`) → 2-col grid (`<=1024px`) → 1-col stack (`<=680px`).
- **Accessibility:** `role="list"` / `role="listitem"`, clear focus-visible outline rings, descriptive `aria-hidden` on decorative pending-photo plate icons.
- **Verification:** **PASS** (all 5 spaces, desktop focus hover & mobile stacking).

### Visual Journal Espresso Mosaic (`HomeGalleryPreview`)
- **Reference URLs:** https://ui.aceternity.com/components/parallax-scroll · https://tympanus.net/codrops/ · https://www.embla-carousel.com/examples/
- **Observed Principle:** High-contrast dark editorial band showcasing varied aspect ratios (`4:5` portrait paired against wide `3:1` landmark panorama) with smooth hover scale.
- **Original Implementation:** 12-col CSS Grid mosaic (`frame-tall` 5×2, `frame-a` 4, `frame-b` 3, `frame-wide` 7) on deep espresso (`#2C1F1B`) with weighted bottom scrims, honest AI disclosures, and unchanged `CC BY 2.5` Bara Imambara attribution. Skipped scroll-jacked parallax columns to protect mobile smoothness.
- **Responsive:** 12-col mosaic (`>1024px`) → 2-col + full-width feature/wide (`<=1024px`) → 1-col stack (`<=680px`).
- **Accessibility:** Descriptive `alt` text on every image, high-contrast captions over scrims, `sr-only` new-tab hint on Airbnb CTA.
- **Verification:** **PASS**.

### Amenities & Comforts (`HomeAmenities`)
- **Reference URLs:** https://ui.shadcn.com/docs/components/dialog · https://www.airbnb.com/
- **Observed Principle:** Categorized interactive switcher turning 71 dense amenities into a calm, scannable hospitality view with clear policy notes.
- **Original Implementation:** Client component with 8 accessible ARIA tabs (`role="tablist"`, `role="tab"`, `aria-selected`, `aria-controls`, `role="tabpanel"`). Desktop (`>1024px`) wraps cleanly so all 8 tabs show at once with zero scrollbar; mobile/tablet (`<=1024px`) scrolls horizontally inside its own rail without page overflow.
- **Responsive:** Wrapped row desktop → single-row horizontal scroll rail tablet/mobile; checklist 3-col → 2-col → 1-col.
- **Accessibility:** Full ARIA tab/panel association, `44px` min touch height, honest safety/kitchen notes inside relevant panels.
- **Verification:** **PASS** (clicked `Kitchen & Dining`, `Accessibility`, `Safety & Security`; desktop wrap fix verified in CSS build — visual re-check optional in Phase 04).

### Guest Reviews & Trust (`HomeReviews`)
- **Reference URLs:** https://ui.aceternity.com/components/animated-testimonials · https://magicui.design/docs/components/marquee · https://21st.dev/
- **Observed Principle:** Objective evidence-led social proof. Rejected auto-scrolling marquees and fabricated testimonial sliders because zero approved individual guest quotes exist yet.
- **Original Implementation:** Deep sage-olive band (`#525B44`) displaying verified live Airbnb aggregate (`4.98 / 5`, `98` stays, `Top 5%`, `Superhost`), 6 proportional sub-rating bars (`4.9`–`5.0`), 8 verified mention tag counts, honest no-quotes disclosure, and typed `APPROVED_GUEST_QUOTES = []` ready for Phase 07.
- **Responsive:** 2-col score + bars (`>1024px`) → 1-col stack (`<=1024px`); mention tags wrap cleanly.
- **Accessibility:** AA+ contrast verified (`6.94:1` cream, `5.73:1` peach-soft eyebrow), decorative bars marked `aria-hidden="true"`.
- **Verification:** **PASS**.

### Host, Destination & Location (`HomeHost`, `HomeLucknow`, `HomeLocation`)
- **Reference URLs:** https://www.rosewoodhotels.com/en/default · https://www.aman.com/
- **Observed Principle:** Authentic human storytelling without fake portraits, editorial destination pairing without invented distances, and privacy-respecting neighbourhood guidance without misleading fake street maps.
- **Original Implementation:** Text-led `A` monogram host block with 4 live Airbnb stats; credited Bara Imambara feature + 4 clean destination rows; public-area card pairing connectivity notes with 4 Airbnb-reviewed accessibility highlights.
- **Responsive:** Asymmetric 2-col desktop → clean 1-col stack (`<=1024px`), host stats 4-col → 2-col.
- **Accessibility:** Semantic `<dl>` stats, proper external `rel="noopener noreferrer"` + `sr-only` tab cues.
- **Verification:** **PASS**.

### Premium FAQ (`HomeFaq`)
- **Reference URLs:** https://ui.shadcn.com/docs/components/accordion · https://www.radix-ui.com/primitives/docs/components/accordion
- **Observed Principle:** Clean keyboard-navigable disclosure accordion with smooth CSS height reveal and zero decorative clutter.
- **Original Implementation:** Directly uses `components/ui/accordion.tsx` (Radix UI `1.6.7`), item 1 open by default, single collapsible mode, crisp serif triggers, generous `14px` answer typography.
- **Responsive:** 2-col heading + accordion (`>1024px`) → stacked (`<=1024px`).
- **Accessibility:** Built-in Radix `aria-expanded`, `aria-controls`, Arrow Up/Down/Home/End keyboard nav, crisp focus ring.
- **Verification:** **PASS** (clicked item 4 → expanded and auto-collapsed item 1).

### Scroll & Motion Engine (`ScrollReveal`)
- **Reference URLs:** https://gsap.com/docs/v3/Plugins/ScrollTrigger/ · https://motion.dev/docs/react · https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion
- **Observed Principle:** Gentle GPU-only scroll reveals respecting user motion preferences and degrading safely with zero layout shift.
- **Original Implementation:** Zero-dependency `IntersectionObserver` wrapper (`components/motion/scroll-reveal.tsx`) paired with Phase 01 CSS motion tokens (`--duration-editorial`, `--ease-standard`). Avoids loading GSAP + Motion simultaneously and keeps SSR content 100% visible if JS is disabled.
- **Verification:** **PASS** (every section settles to 100% crisp visibility).

### Closing CTA & Footer (`HomeClosing`, `SiteFooter`)
- **Reference URLs:** https://footer.design/ · https://www.aman.com/ · https://www.rosewoodhotels.com/en/default
- **Observed Principle:** High-impact calm dark espresso close flowing seamlessly into an uncluttered 4-column architectural footer.
- **Original Implementation:** Warm radial glow + subtle hairline frame, crisp cream primary Airbnb CTA + outlined enquiry link, seamless espresso `SiteFooter` matching the Phase 02 header wordmark and logo framing.
- **Verification:** **PASS** (`/` and `/the-stay` footer both verified).
