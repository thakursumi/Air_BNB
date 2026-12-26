# 03 — Component Reference Library

Every component reference requested for Phase 01 is catalogued below with its exact URL, observed design principle, intended application for Manishree Residency, and compatibility/implementation limitations against the project's actual stack (**Next.js 16.3.4 / React 19.2.6 / Tailwind CSS v4.2.1 / Radix UI 1.6.7 / Embla Carousel 8.6.0 / React DayPicker 10.0.1 / Lucide React 1.31.0 / Vinext 1.0.0-beta.5**).

> **Discipline Rule:** Do not blindly install libraries. Adopt only what measurably elevates quiet luxury, usability, conversion, or accessibility. Zero bloat.

---

## Selection Summary

| Category | Adopt / Reuse Existing | Consider Later (Phase 03–08) | Avoid / Skip |
| --- | --- | --- | --- |
| Navigation & Header | Existing `SiteHeader` + Radix Navigation primitives (if dropdowns needed) | Transparent-to-solid scroll choreography inspired by Aman | Flashy pill-shrinking Aceternity SaaS navbar |
| Hero & Layouts | Editorial split/bleed CSS + `next/image` | Subtle scroll parallax (`motion` / CSS `scroll-timeline`) | Heavy 3D multi-row `Hero Parallax` |
| Bento / Property Cards | CSS Grid architectural bento + `PropertyCard` | Subtle hover zoom / linen-rule reveal | Glowing borders, SaaS hover cards |
| Gallery & Lightbox | `embla-carousel-react` (already installed!) | `photoswipe` (~16.5 KB gz, lazy-loaded when owner supplies property photos) | Full `swiperjs` (heavy bundle overlap with Embla) |
| Booking Calendar | `react-day-picker` v10 + shadcn `Calendar`/`Popover` (already installed!) | Airbnb query-param handoff (verified behavior) | Fake availability APIs / mock blocked dates |
| Animations | CSS transitions + `motion` (selective, Phase 04+) | `gsap` ScrollTrigger ONLY if complex pinned timelines prove necessary | Mixing GSAP + Motion on the same DOM nodes |
| Reviews, Dialogs & FAQ | Existing `radix-ui` via `components/ui/{dialog,sheet,accordion,tooltip}` | Static editorial review carousel with Embla | Auto-rotating distracting `animated-testimonials` |
| Design System & Footer | `shadcn/ui` tokens + `app/tokens.css` + architectural editorial footer | — | Multi-column SaaS link dumps |

---

## 1. Navigation and Header

### Aceternity UI — Resizable Navbar
- **URL:** https://ui.aceternity.com/components/resizable-navbar
- **Observed Design Principle:** Sticky top bar that smoothly narrows/elevates with subtle backdrop blur and compact spacing as the user scrolls past the hero.
- **Intended Application:** Adapt the calm *behavior* (height transition, subtle bottom hairline, cream frosted fill after scroll threshold) to Manishree Residency's single-row header with clean mobile drawer trigger.
- **Limitations / Compatibility:** Built around Framer Motion (`motion/react`) and rounded pill floating aesthetics typical of SaaS apps. Too trendy/bouncy if copied verbatim for quiet-luxury hospitality; implement with CSS + lightweight state instead unless Motion is installed later.

### Aman — Header Navigation
- **URL:** https://www.aman.com/
- **Observed Design Principle:** Ultra-restrained navigation bar: balanced menu trigger, centered/anchored brand identity, minimal top-level links, and a single calm, high-contrast "Reserve" CTA. Transparent over hero photography transitioning seamlessly to solid warm neutral on scroll.
- **Intended Application:** Primary architectural reference for Phase 02 header refinement (when real full-bleed hero photography is supplied).
- **Limitations / Compatibility:** Aman serves a global multi-property portfolio (needs destination mega-menu). Manishree is a single property — keep navigation strictly flat (4–6 links + single primary booking CTA).

### Radix UI — Navigation Menu
- **URL:** https://www.radix-ui.com/primitives/docs/components/navigation-menu
- **Observed Design Principle:** Fully accessible keyboard-navigable menu primitive with ARIA roles, focus management, and roving tabindex.
- **Intended Application:** Only if future phases introduce grouped dropdown menus (e.g., "The Residence" → Sun Room / Sky Room / Lounge / Kitchen / Courtyard).
- **Limitations / Compatibility:** Already installed via unified `radix-ui` `1.6.7` in `package.json`. Overhead is unnecessary while top navigation stays flat and single-level.

---

## 2. Hero Sections and Creative Layouts

### Aceternity UI — Hero Parallax
- **URL:** https://ui.aceternity.com/components/hero-parallax
- **Observed Design Principle:** Perspective-tilted multi-row gallery reacting to scroll depth.
- **Intended Application:** **Rejected for homepage hero** — better suited to SaaS showcase portfolios. Reference only the gentle vertical depth principle (tiny `translateY` shift on real architectural photography) for Phase 04.
- **Limitations / Compatibility:** Requires `motion/react` and many crisp landscape images (currently absent — only 5 illustrative still lifes exist). Heavy GPU cost on mobile Safari.

### Aceternity UI — Images Slider
- **URL:** https://ui.aceternity.com/components/images-slider
- **Observed Design Principle:** Full-bleed cross-fading slideshow with directional transitions and crisp overlay typography.
- **Intended Application:** Optional Phase 03/05 hero enhancer *only once* 3–5 owner-approved horizontal hero photographs of the residence are supplied.
- **Limitations / Compatibility:** Avoid auto-advancing hero sliders before real photography exists; hurts LCP and visual calm if rushed. Use `embla-carousel-react` (already installed) or simple CSS cross-fade instead of adding a duplicate slider.

### Awwwards — Hotels & Restaurants
- **URL:** https://www.awwwards.com/websites/hotels-restaurants/
- **Observed Design Principle:** Pacing, generous margins, expressive editorial serif titles, image-led rhythm, quiet micro-interactions, and story-before-utility sequencing.
- **Intended Application:** Aesthetic benchmark for overall art direction, section cadence, and subtle typographic drama across Phases 02–09.
- **Limitations / Compatibility:** Many award winners sacrifice usability, contrast, mobile speed, or conversion clarity for novelty. Never imitate scroll-jacking, tiny text, or hidden CTAs.

### Godly Website
- **URL:** https://godly.website/
- **Observed Design Principle:** High-craft contemporary typography pairing, clean spatial hierarchy, and refined interaction polish.
- **Intended Application:** Reference for fine-tuning spacing proportions, button hover micro-motion, and image reveal easing.
- **Limitations / Compatibility:** Curates experimental creative sites across industries; filter strictly through the lens of warm Indian quiet-luxury hospitality and WCAG AA legibility.

---

## 3. Property Cards and Bento Layouts

### Aceternity UI — Bento Grid
- **URL:** https://ui.aceternity.com/components/bento-grid
- **Observed Design Principle:** Asymmetric multi-span visual grid pairing one hero space with complementary secondary tiles.
- **Intended Application:** Phase 03 "Our Spaces" showcase once real space photography exists (e.g., Lounge / Sun Room featured wide, Sky Room / Kitchen / Courtyard balanced beside it).
- **Limitations / Compatibility:** Keep corners architectural (`--radius-none` or `--radius-xs`), remove SaaS dark-mode glows, and always maintain honest "one complete private residence" framing so tiles don't look like separately bookable hotel rooms.

### Aceternity UI — Card Hover Effect
- **URL:** https://ui.aceternity.com/components/hover-effect
- **Observed Design Principle:** Shared animated surface highlight sliding across hovered cards via layoutId.
- **Intended Application:** Inspiration only for subtle border/image-scale emphasis on desktop space cards; do **not** use loud glowing background sweeps.
- **Limitations / Compatibility:** Depends on `motion/react` `layoutId`; unnecessary JS overhead for a 5-space luxury residence showcase. Pure CSS border/scale transitions achieve calmer luxury polish.

### Magic UI — Bento Grid
- **URL:** https://magicui.design/docs/components/bento-grid
- **Observed Design Principle:** Responsive editorial tile cards with clean hover reveal CTA overlays (MIT license on free tier).
- **Intended Application:** Reference for reveal-on-hover metadata ("Explore space ↗") on desktop photo tiles while keeping text always visible on touch devices.
- **Limitations / Compatibility:** Free tier is MIT; Pro templates are paid. Always adapt radii, borders, and typography to `app/tokens.css` rather than pasting default Tailwind zinc cards.

### 21st.dev
- **URL:** https://21st.dev/
- **Observed Design Principle:** Registry/aggregator of React + Tailwind v4 community UI components for inspecting layout patterns.
- **Intended Application:** Occasional reference during Phases 02–06 for refined date pickers, drawers, or editorial blocks.
- **Limitations / Compatibility:** Third-party aggregator — **license varies per component** (MIT, Apache, or custom). Audit accessibility, dependencies, and license badge before adapting any snippet.

---

## 4. Image Gallery and Lightbox

### PhotoSwipe
- **URL:** https://photoswipe.com/
- **Observed Design Principle:** Best-in-class mobile pinch-to-zoom, swipe-to-close, animated thumbnail-to-fullscreen transitions, and progressive image sizing (~16.5 KB min+gz, zero deps).
- **Intended Application:** **Recommended Phase 05 upgrade** for `/gallery` once owner supplies high-resolution original photographs of The Sun Room, Sky Room, Lounge, Kitchen, and Courtyard.
- **Limitations / Compatibility:** Vanilla JS imperative API (`PhotoSwipeLightbox`); mount inside React 19 `useEffect` directly (avoids wrapper peer-dep issues) and dynamically import on click to keep initial JS tiny.

### SwiperJS — Demos
- **URL:** https://swiperjs.com/demos
- **Observed Design Principle:** Full-featured touch slider with thumbnails, keyboard nav, parallax, and virtual slides.
- **Intended Application:** Reference for thumbnail-strip gallery UX patterns only.
- **Limitations / Compatibility:** **Do NOT install** alongside already-installed `embla-carousel-react`. Full Swiper bundles easily exceed 35–50 KB gz and duplicate capabilities Embla covers in ~6.8 KB gz.

### Embla Carousel — Examples
- **URL:** https://www.embla-carousel.com/examples/
- **Observed Design Principle:** Lightweight (~6.8 KB min+gz, zero deps), momentum-physics headless carousel giving 100% control over markup, accessibility, and styling.
- **Intended Application:** **Preferred carousel engine** — `embla-carousel-react` `8.6.0` is **already installed** in `package.json` and `components/ui/carousel.tsx` is already scaffolded. Use for mobile gallery strips, space photo carousels, and calm review carousels in Phases 03–06.
- **Limitations / Compatibility:** Headless — must wire accessible prev/next labels, keyboard navigation, and `aria-roledescription="carousel"` explicitly.

---

## 5. Booking Calendar

### shadcn/ui — Calendar
- **URL:** https://ui.shadcn.com/docs/components/calendar
- **Observed Design Principle:** Composable Tailwind-styled calendar built on React DayPicker supporting single, multiple, and date-range selection.
- **Intended Application:** **Adopted foundation** (`components/ui/calendar.tsx` already present). Upgrade `BookingBar` in Phase 04 from native `<input type="date">` to a luxury range-picker popover/drawer showing check-in → check-out nights clearly.
- **Limitations / Compatibility:** Verify `components/ui/calendar.tsx` API compatibility with installed **`react-day-picker` `10.0.1`** (major v10 bump vs v9 docs!) before importing in Phase 04. Must NEVER display invented "blocked" or "available" dates.

### shadcn/ui — Date Picker
- **URL:** https://ui.shadcn.com/docs/components/date-picker
- **Observed Design Principle:** Trigger button + `Popover` containing `Calendar` with formatted date-range readout (`date-fns`).
- **Intended Application:** Desktop booking strip & Contact enquiry form date selection (mobile should open a bottom `Drawer` / `Sheet` for generous touch targets).
- **Limitations / Compatibility:** `date-fns` `4.4.0`, `Popover`, `Sheet`, and `Calendar` are already installed. Enforce local-date parsing (no UTC off-by-one bugs for IST guests).

### React DayPicker
- **URL:** https://daypicker.dev/
- **Observed Design Principle:** WCAG 2.1 AA-oriented accessible React calendar with range selection, multi-month desktop view (`numberOfMonths={2}`), and full locale support (`en-IN` / `date-fns`).
- **Intended Application:** Core engine behind the Phase 04 stay-planner calendar.
- **Limitations / Compatibility:** Verify exact v10 prop surface in `node_modules/react-day-picker` (~19.2 KB gz + `date-fns` peer dep). Never fake live Airbnb calendar sync without an official owner-supplied iCal feed/API.

---

## 6. Animations and Interactions

### GSAP — ScrollTrigger
- **URL:** https://gsap.com/docs/v3/Plugins/ScrollTrigger/
- **Observed Design Principle:** Deterministic scroll-linked timelines, subtle image parallax, and pinned editorial story panels.
- **Intended Application:** Optional Phase 07 addition **only if** a pinned storytelling sequence cannot be achieved with CSS `scroll-timeline` or `motion`. Standard "No Charge" GSAP license permits commercial website use (prohibits competing visual animation builders).
- **Limitations / Compatibility:** Never animate the same DOM element with both GSAP and Motion. Requires `gsap.context()` cleanup in `useEffect` and explicit `gsap.matchMedia()` for `(prefers-reduced-motion: no-preference)`.

### GSAP — Showcase
- **URL:** https://gsap.com/showcase/
- **Observed Design Principle:** Fluid reveal choreography, smooth masking, and architectural scroll pacing.
- **Intended Application:** Motion restraint benchmark — adopt slow editorial settles (500–750ms, ease-out quint/cubic), never gimmicky elastic bounces.
- **Limitations / Compatibility:** Showcase sites often target desktop GPUs; always test motion smoothness on mid-tier Android phones common in Indian mobile traffic.

### Motion for React
- **URL:** https://motion.dev/docs/react
- **Observed Design Principle:** Declarative React 19-compatible (`motion/react`, MIT) animations, `whileInView` reveals with `viewport={{ once: true }}`, and `<MotionConfig reducedMotion="user">`.
- **Intended Application:** **Preferred lightweight animation library** if Phase 04+ requires orchestrated reveals or shared-element transitions.
- **Limitations / Compatibility:** Not currently installed — keep bundle cost minimal by using `LazyMotion` (`domAnimation`) if added, and stick to `transform`/`opacity` only (zero layout-thrashing animations).

### Codrops (Tympanus)
- **URL:** https://tympanus.net/codrops/
- **Observed Design Principle:** High-craft image clip-path reveals, editorial typography transitions, and subtle hover micro-interactions.
- **Intended Application:** Reference for pure-CSS image veil reveals and refined architectural transitions.
- **Limitations / Compatibility:** Tutorial demos frequently omit reduced-motion, keyboard accessibility, or mobile fallbacks. Always strip WebGL/heavy canvas effects that undermine load speed.

### React Bits
- **URL:** https://reactbits.dev/
- **Observed Design Principle:** Copy-paste text/micro-interaction primitives.
- **Intended Application:** Occasional reference for understated display-headline reveals (split-line gentle fade-up).
- **Limitations / Compatibility:** Free tier uses **MIT + Commons Clause** (allowed for client/commercial apps, prohibits redistributing/reselling component library source). Avoid flashy shader/aurora/glitch text effects.

---

## 7. Reviews, Dialogs and FAQ

### Aceternity UI — Animated Testimonials
- **URL:** https://ui.aceternity.com/components/animated-testimonials
- **Observed Design Principle:** Stacked photo-card + quote transitions with manual arrow navigation.
- **Intended Application:** Reference for *manual* editorial review stepping **once** owner provides approved guest quotations + permissions. Do **not** auto-cycle or fabricate quotes.
- **Limitations / Compatibility:** Currently zero approved individual guest quotes exist in project files (only Airbnb aggregate `4.96` / `79` reviews — verify live count). Keep the aggregate trust banner honest until approved quotes are supplied.

### shadcn/ui — Accordion
- **URL:** https://ui.shadcn.com/docs/components/accordion
- **Observed Design Principle:** Accessible disclosure primitive built on Radix UI (`aria-expanded`, `aria-controls`, Arrow Up/Down/Home/End keyboard nav, smooth CSS height animation).
- **Intended Application:** **Adopted foundation** via `DesignAccordion` in `components/system/overlays.tsx` (wraps `components/ui/accordion.tsx`). Migrate `FAQAccordion` to it in Phase 06.
- **Limitations / Compatibility:** Note `vendor/shadcn-tailwind-4.13.0.css` defines `--radix-accordion-content-height` keyframes — verify smooth collapse respects `prefers-reduced-motion`.

### shadcn/ui — Dialog
- **URL:** https://ui.shadcn.com/docs/components/dialog
- **Observed Design Principle:** Portal-based accessible modal with focus trap, Escape-to-close, scroll lock, and return-focus-on-close.
- **Intended Application:** **Adopted foundation** via `Modal` in `components/system/overlays.tsx` (wraps `components/ui/dialog.tsx`). Reuse for house rules detail, map preview, enquiry confirmation, or accessible non-zoom overlays.
- **Limitations / Compatibility:** `radix-ui` `1.6.7` already installed; remove rounded SaaS default radius (`rounded-none`) for Manishree's architectural look (already applied in `Modal`).

---

## 8. Layout, Forms and Design Systems

### shadcn/ui
- **URL:** https://ui.shadcn.com/
- **Observed Design Principle:** Ownership-first component architecture backed by Tailwind CSS v4 tokens and accessible Radix primitives.
- **Intended Application:** Already configured in `components.json` (`new-york`, `rsc: true`, `cssVariables: true`) and mapped to Manishree tokens in `app/tokens.css`. Prune unused starter components in Phase 10 only after confirming owner approval.
- **Limitations / Compatibility:** 60 of 61 scaffolded files in `components/ui/` are currently unused (starter template bloat). Only `dialog`, `sheet`, `accordion`, `tooltip` (wrapped in `components/system/overlays.tsx`) and `button` (used by `connector-error.tsx`) are active.

### Radix UI
- **URL:** https://www.radix-ui.com/
- **Observed Design Principle:** Unstyled, WAI-ARIA-compliant interactive primitives for dialogs, popovers, accordions, drawers, tooltips, and menus.
- **Intended Application:** Headless accessibility backbone powering `components/system/overlays.tsx` and future Phase 04 Booking Bar popover.
- **Limitations / Compatibility:** Already installed via unified `radix-ui` `1.6.7`; zero extra install required.

### Untitled UI
- **URL:** https://www.untitledui.com/
- **Observed Design Principle:** Rigorous design-token discipline, form spacing anatomy, consistent label/hint/error hierarchy, and crisp responsive spacing scales.
- **Intended Application:** Structural reference for `app/tokens.css` semantic naming and `components/system/forms.tsx` (`FormField`).
- **Limitations / Compatibility:** Visual style leans modern SaaS — do not copy rounded pill badges, SaaS shadow stacks, or blue/gray corporate palettes.

### Footer Design
- **URL:** https://footer.design/
- **Observed Design Principle:** Editorial hospitality footers featuring generous dark canvas breathing room, clear navigation groupings, direct booking CTA/contact info, subtle brand lockup/wordmark, and clean legal row.
- **Intended Application:** Reference for Phase 08 footer refinement on espresso canvas (`#2C1F1B`) with high-resolution brand mark, quick jump links, Airbnb/Instagram channels, area-only privacy note, and legal links.
- **Limitations / Compatibility:** Single-property site needs 3–4 compact columns maximum; never inflate with fake newsletters or placeholder social icons.
