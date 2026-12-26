# 40 — Phase 09 Contact Experience Implementation

**Phase:** 09 of 12 — Contact Experience, Enquiry Backend, Communication, Footer & Policies
**Date:** 25 December 2026
**Routes:** `/contact`, `/privacy`, `/terms`, `POST /api/enquiries`, global `SiteFooter`

---

## 1. Contact Page & Enquiry Form Upgrades
- **Hero & Pathways ([app/contact/page.tsx](file:///Users/sumitthakur/Documents/property25/Air_BNB/app/contact/page.tsx)):** Updated to *"A warm welcome starts with a conversation."*, replaced plain text `↗` (`ISS-033`) with Lucide `ArrowUpRight`, added Patrakar Puram Google Maps link and `/explore-lucknow#neighbourhood-map` shortcut, anchored `#contact-faq`, and explicitly explained why direct phone/WhatsApp links are omitted until one owner-approved number is selected (`ISS-006`).
- **Enquiry Form ([components/enquiry-form.tsx](file:///Users/sumitthakur/Documents/property25/Air_BNB/components/enquiry-form.tsx)):** Added `Enquiry topic` (`general`, `availability`, `accessibility`, `long-stay`, `arrival`), `noValidate` + accessible field-level inline errors (`aria-invalid`, `aria-describedby`, `role="alert"`), live character counter (`0 / 1,200`), `inputMode="tel"`/`email`, shared booking draft & URL prefill, input retention across recoverable errors, loading state, and distinct banners for `400` validation, `409` duplicate, `429` rate limit, `503` unconfigured provider, `502`/network failure, and `200` accepted (with server reference ID).
- **Global Footer ([components/site-footer.tsx](file:///Users/sumitthakur/Documents/property25/Air_BNB/components/site-footer.tsx)):** Balanced 4-column hospitality layout (`Discover`, `Plan your stay` incl. `Book on Airbnb`, `Contact & Enquiries`, `FAQs`, `House Rules`, `Instagram`, `Location` with Google Maps link, `Privacy Policy`, `Website Terms`, independent non-endorsement note).

## 2. WhatsApp Status
- **Not rendered intentionally.** `@manishreeresidency` Instagram lists 3 conflicting phone numbers (`ISS-006`); no WhatsApp number has been invented or assumed.
