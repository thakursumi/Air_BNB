# Final Go-Live Checklist — Manishree Residency

**Release Candidate:** Phases 01–12 (`next@16.5.3`, local working tree on `main`)  
**Prepared:** 26 December 2026

---

## Stage 1 — Engineering Gates (Already Completed Locally)
- [x] `npm run typecheck` (`0` errors)
- [x] `npm run lint` (`0` errors, `0` warnings)
- [x] `npx next build` (`12/12` static routes, `752 ms`)
- [x] Unit tests (`22/22` passed: booking, destinations, enquiry, trust)
- [x] API smoke matrix (`403`, `400`, `400`, `413`, `202`, `503`)
- [x] `axe-core` WCAG 2.2 AA (`0` violations on 6 core routes)
- [x] Lighthouse Desktop **`99 / 100 / 100 / 100`** (`LCP 0.8 s`, `CLS 0.004`, `TBT 0 ms`)
- [x] Responsive matrix (`17` widths `/` + `35` inner checks = `0` overflows)
- [x] `0` broken images (`110` rendered `<img>`), `0` hidden `ScrollReveal` nodes, `0` console errors, `0` CSP violations
- [x] Branded `404`, `error.tsx`, `global-error.tsx`, `@graph` JSON-LD with `\u003c` escape, `sitemap.xml`, preview-safe `robots.txt`

## Stage 2 — Owner Inputs (Must Complete Before Commercial Launch)
- [ ] Replace AI room mood concepts with owner-approved real photographs (`ISS-001`)
- [ ] Reconcile Instagram phone numbers (`3` conflicting) & `"Vinay Khand"` vs `"Patrakar Puram"` (`ISS-006`)
- [ ] Configure `RESEND_API_KEY`, `ENQUIRY_TO_EMAIL`, `ENQUIRY_FROM_EMAIL` in Vercel Production (`ISS-016`)
- [ ] Review `/privacy` & `/terms` with counsel and remove draft banner (`ISS-028`)
- [ ] *(Recommended)* Supply SVG / `≥1024px` logo (`ISS-007`), approved guest quotes, optional Anushree portrait, Airbnb collage update (`ISS-018`)

## Stage 3 — Deployment & Live Verification
- [ ] Commit & push approved release branch; verify Vercel Preview `/robots.txt` emits `Disallow: /`
- [ ] Merge to `main`; deploy to Vercel Production (`Node 22.x`)
- [ ] Verify live headers (`CSP`, `HSTS`, `nosniff`, `DENY`, `COOP`, `Permissions-Policy`) via `curl -I`
- [ ] Verify live PageSpeed Insights (mobile `≥90` target w/ Brotli + desktop) & Google Rich Results Test
- [ ] Verify one authorized synthetic enquiry reaches owner inbox (SPF/DKIM pass)
- [ ] Complete manual smoke check on real **iOS Safari**, **macOS Safari**, **Firefox**, and **Android Chrome**
- [ ] Submit `/sitemap.xml` to Google Search Console (on final canonical domain)
- [ ] Confirm Vercel Instant Rollback button works and baseline `9376139e` is recorded
