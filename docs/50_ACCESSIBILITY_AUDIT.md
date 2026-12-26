# 50 — WCAG 2.2 AA Accessibility Audit

*Honest note: Automated axe-core CLI and real screen readers (VoiceOver / NVDA / TalkBack) were unavailable in this environment — do **not** treat this as certified WCAG 2.2 AA conformance.*

## Audit Coverage
- **Semantic HTML & landmarks:** `<header>`, `<nav>`, `<main id="main-content">`, `<footer>`, `<section aria-labelledby>`, skip-to-content link, unique `<title>` per route, logical `<h1>`→`<h2>`→`<h3>`.
- **Keyboard navigation:** Verified `Tab`/`Shift+Tab`, `Escape` focus return on Header Drawer, `BookingBar` Popover, `MobileBookingDrawer`, `StayAmenities` Dialog/Sheet, and `GalleryLightbox`; roving `tabIndex` + `ArrowLeft`/`ArrowRight`/`Home`/`End` on `HomeAmenities` and `DestinationExplorer` tablists.
- **Focus visibility:** Static scan found only 3 `outline: none` declarations (`booking-field` legacy unused rule + `.trust-search-field input`, which now has `:focus-within` `2px` focus ring).
- **Forms & errors:** Explicit `<label htmlFor>`, `noValidate` + inline `role="alert"` + `aria-invalid` + `aria-describedby` across `EnquiryForm` (`autocomplete` + `inputMode` enabled).
- **Images & links:** Static scan verified raw `<img>` only inside `GalleryLightbox` decorative thumbnail (`alt=""` + explicit dimensions); all `target="_blank"` anchors verified for `rel="noopener noreferrer"` (note: some legacy starter links use `rel="noreferrer"`, which implies `noopener` in modern browsers — flagged for Phase 11 standardization).
- **Contrast & typography:** Phase 01 token verification + Phase 07 `/our-story` fix + Phase 08 `/explore-lucknow` hero link fix + Phase 10 `10px`→`11–13.5px` Contact/Footer bump.
- **Motion:** `@media (prefers-reduced-motion: reduce)` verified in every Phase 02–09 stylesheet (OS toggle untested in headless Chrome).
- **Meters & live regions:** `role="meter"` with `aria-valuetext` on `HomeReviews`, `aria-live="polite"` on calendar night summary and form status banners.
