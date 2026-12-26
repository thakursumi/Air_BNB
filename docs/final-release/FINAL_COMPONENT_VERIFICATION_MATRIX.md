# Final Component Verification Matrix — Manishree Residency

**Audit Date:** 26 December 2026  
**Status Legend:** `PASS` · `FIXED AND VERIFIED` · `PARTIAL` · `BLOCKED` · `NOT APPLICABLE` · `NOT VERIFIED`

---

| # | Component / Area | Source File(s) | Reference Benchmark | Runtime Verification | Status |
| --- | --- | --- | --- | --- | :---: |
| 1 | Header / Desktop Nav | `components/site-header.tsx` | Aman / Resizable Navbar | Transparent-to-solid transition, 6 links + Booking CTA, hash active state (`#spaces`), `0` overflow `320–2560px` | **PASS** |
| 2 | Mobile Navigation Drawer | `components/site-header.tsx`, `components/ui/sheet.tsx` | Radix Sheet | `mobile-menu-390.png` verified: `01–06` numbered links, `BOOK YOUR STAY ON AIRBNB ↗`, scroll lock, `Escape` closes | **PASS** |
| 3 | Skip Link | `app/layout.tsx`, `app/globals.css` | WCAG 2.2 AA | Tab Stop #1 (`skip-link`); off-screen (`top: -64.8px`) when unfocused | **PASS** |
| 4 | Cinematic Hero | `components/cinematic-hero.tsx`, `app/phase02-hero.css` | Six Senses / Images Slider | Art-directed desktop (`16:9`) + mobile (`3:4`) `<picture>`, `decoding="sync"`, both CTAs above fold on `390–1920px`, zero fake slider chrome | **PASS** |
| 5 | Property Highlights Ribbon | `components/property-highlights.tsx` | Editorial facts strip | 5-col balanced desktop (`≥1024px`), clean grid tablet/mobile | **PASS** |
| 6 | Booking Bar (Desktop & Mobile) | `components/booking-bar.tsx`, `lib/booking.ts` | DayPicker / Airbnb | `prevMonthDisabled: true`, `11 Feb–14 Feb 2027 · 3 nights`, guest stepper (`1–8`), `sessionStorage` draft persisted, live Airbnb URL params verified | **PASS** |
| 7 | Mobile Sticky Bar & Drawer | `components/booking/mobile-booking-bar.tsx`, `mobile-booking-drawer.tsx` | shadcn Drawer / Airbnb | Single global `.stay-mobile-bar`, hides on `/contact`, `/privacy`, `/terms`, `y=0`, and footer; `reservation-drawer-390.png` verified, `Escape` restores focus (`focusRestored: true`), `0` overflow at `320px` | **PASS** |
| 8 | ScrollReveal Motion | `components/motion/scroll-reveal.tsx` | Reduced-motion CSS | **Phase 12 fix:** reveals on `boundingClientRect.top < window.innerHeight` + passive scroll fallback; `hiddenReveals: 0` on all 8 routes; `prefers-reduced-motion` yields `opacity: 1` | **FIXED AND VERIFIED** |
| 9 | Homepage Spaces Bento | `components/home/home-spaces.tsx` | Focus / Bento Grid | 5 spaces of 1 complete private ground-floor home; native `srcSet`; explicit concept labels | **PASS** |
| 10 | Home Amenities Tabs | `components/home/home-amenities.tsx` | WAI-ARIA Tabs | `8` tabs single row at `1440px`, `ArrowRight` switches `tab0 → tab1`, zero `axe-core` errors | **PASS** |
| 11 | Stay Page Showcase & Sticky Card | `components/stay/*` | Airbnb / StayVista | Concept carousel, sleeping setup (incl. honest widget-vs-text note), rules, accessibility, single-residence framing | **PASS** |
| 12 | Amenities Dialog / Mobile Sheet | `components/stay/stay-amenities.tsx` | Radix Dialog / Sheet | `amenities-dialog-1440.png` verified: `65` items across `11` groups (`57/5/3`), `Escape` closes | **PASS** |
| 13 | Gallery Grid & Category Filters | `components/gallery/gallery-experience.tsx` | Layout Grid | `34` balanced cards (`21 + 1 panorama + 12`), Lucknow filter narrows `34 → 13`, zero empty room tabs | **PASS** |
| 14 | Gallery Fullscreen Lightbox | `components/gallery/gallery-lightbox.tsx` | PhotoSwipe (native React) | `gallery-lightbox-1440.png` verified: `1 / 34`, `− 100% +`, fullscreen, thumbnails, `ArrowRight`, `Escape` closes | **PASS** |
| 15 | Virtual Tour Slot | `components/gallery/virtual-tour-slot.tsx` | Conditional slot | Zero unfinished tour controls shown (no genuine 360° panoramas supplied) | **NOT APPLICABLE** *(no assets)* |
| 16 | Reviews & Rating Card | `components/trust/*`, `lib/trust.ts` | Verified Trust | `4.98 / 98 reviews`, manual verification date (`25 Dec 2026`), zero fabricated quotes (`APPROVED_TESTIMONIALS = []`) | **PASS** *(quotes pending owner)* |
| 17 | Host Profile | `components/home/home-host.tsx`, `app/our-story/page.tsx` | Editorial Monograph | Superhost stats verified; `A` monogram instead of fictional portrait; high-contrast espresso band | **PASS** *(portrait pending owner)* |
| 18 | Explore Lucknow & Filters | `components/lucknow/destination-explorer.tsx` | Editorial Destination | `19` places (`Heritage` filter `19 → 4`), `9/19` + `3/3` culture cards photographed, `10` clean plates | **PASS** |
| 19 | Click-to-Load Google Map | `components/lucknow/destination-map.tsx` | Privacy Embed | `iframeBefore: 0` → `iframeAfter: 1` on click; public Patrakar Puram anchor only (no private GPS) | **PASS** *(iframe tile painting depends on Google CDN)* |
| 20 | Contact Form & Enquiry API | `components/enquiry-form.tsx`, `app/api/enquiries/route.ts` | shadcn Form + Zod | Client validation (`4` `aria-invalid` + alerts), `POST` security checks (`403/400/413/202/503`). **Live email sending blocked on owner Resend creds** | **BLOCKED** *(live delivery creds)* |
| 21 | FAQ Accordion | `components/home/home-faq.tsx`, `components/ui/accordion.tsx` | Radix Accordion | Expand/collapse verified (`aria-expanded` `true → false`), accurate single-residence & timings answers | **PASS** |
| 22 | Global Footer | `components/site-footer.tsx` | Footer.design | Clean 4-column espresso footer, Airbnb/Instagram/Maps links, independent disclaimer, `/privacy` + `/terms` | **PASS** |
| 23 | JSON-LD Structured Data | `app/layout.tsx`, `components/system/breadcrumb-json-ld.tsx` | Schema.org | `@graph` (`Organization`, `WebSite`, `LodgingBusiness`) + `BreadcrumbList` on 7 inner routes; **Phase 12 `<` → `\u003c` escape** | **FIXED AND VERIFIED** |
| 24 | Branded 404 & Error Boundaries | `app/not-found.tsx`, `app/error.tsx`, `app/global-error.tsx` | Next.js App Router | `404-1440.png` verified HTTP `404`, zero stack traces | **PASS** |
| 25 | Unused Starter UI Files | `components/ui/*` (`53` unused files) | Template scaffolding | Preserved safely pending cleanup decision (`ISS-023`) | **NOT APPLICABLE** *(unused)* |
