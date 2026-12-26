# 59 — Phase 11 Technical Baseline & Readiness Audit

**Audit Date:** 26 December 2026  
**Project:** Manishree Residency (`https://airbnb-lime-one.vercel.app/`)  
**Framework:** Next.js `16.3.4` (baseline) → **`16.5.3` (post-upgrade)** · React `19.2.6` · Tailwind CSS `4.2.1` · Node `v20.20.2`

---

## 1. Initial Technical Baseline (Before Phase 11 Fixes)

| Dimension | Baseline State | Finding / Risk |
| --- | --- | --- |
| Production build | `npx next build` PASS; `npm run build` (Vinext) fails on Node 20 | `engines.node >=22.13.0` (`ISS-003`) |
| TypeScript check | Manual `tsc --noEmit` (no `typecheck` script) | Stale `.next/types` risk (`ISS-034`) |
| ESLint | 0 errors, 0 warnings | Clean |
| Automated unit tests | 22/22 passing | Booking, destinations, enquiry, trust |
| Canonical `SITE_URL` | Hardcoded `manishree-residency-lucknow.deeploach33.chatgpt.site` | **P1 SEO mismatch** vs live Vercel URL (`ISS-015`) |
| Homepage `<title>` | `"A private luxury stay in Lucknow"` (32 chars, no brand) | Next.js `title.template` skipped root `app/page.tsx` |
| Descriptions | `/the-stay`: 206 chars; `/explore-lucknow`: 188 chars | Slightly over SERP truncation length |
| Structured Data | Global `LodgingBusiness` only | Missing `Organization`, `WebSite`, inner-page `BreadcrumbList` |
| `robots.txt` / `sitemap.xml` | Stale `2026-10-26`, flat `0.6` priority, no `/api/` disallow, no preview guard | Needed upgrade |
| Error boundaries | Branded `not-found.tsx` only | Missing `app/error.tsx` and `app/global-error.tsx` |
| Security headers (local) | 5 headers (`nosniff`, `DENY`, `Referrer`, `Permissions`, `HSTS`) | Missing `Content-Security-Policy` & `COOP`, `X-Powered-By` not disabled |
| Security headers (live Vercel) | Only `HSTS` present on `airbnb-lime-one.vercel.app` | Live deployment serves older pre-Phase-01 build |
| Cache headers | None explicit for `/fonts/*`, `/images/thumbs/*`, `/images/*` | Suboptimal browser caching |
| `npm audit` | 37 vulns (`4` critical, `14` high, `18` moderate, `1` low) | `next@16.3.4` critical (`GHSA-vcvr-r3jv-pc5j`) |
| Lighthouse Desktop (baseline) | Perf `100` · A11y `93` · BP `100` · SEO `100` | 3 `axe-core` issues on `/`, 1 on `/gallery` |
| Lighthouse Mobile (baseline) | Perf `88` · A11y `93` · BP `100` · SEO `100` · LCP `4.0 s` | `uses-responsive-images` waste (`161 KiB` mobile / `427 KiB` desktop) |

---

## 2. Executive Summary of Phase 11 Improvements

- Upgraded `next` & `eslint-config-next` `16.3.4 → 16.5.3` (critical `GHSA-vcvr-r3jv-pc5j` fixed; `critical: 4 → 3`).
- Dynamic env-driven `SITE_URL` (`NEXT_PUBLIC_SITE_URL`, default `https://airbnb-lime-one.vercel.app`), fixed root `<title>`, tightened inner descriptions, upgraded `sitemap.xml` and `robots.txt` (with `/api/` disallow + preview `Disallow: /`).
- Expanded JSON-LD to `@graph` (`Organization` + `WebSite` + `LodgingBusiness`) + `BreadcrumbList` across all 7 inner routes.
- Added `Content-Security-Policy`, `Cross-Origin-Opener-Policy`, `poweredByHeader: false`, and ordered `Cache-Control` rules for fonts, thumbnails, and images.
- Added branded `app/error.tsx` and `app/global-error.tsx` error boundaries.
- Added `"typecheck": "next typegen && tsc --noEmit"` to `package.json`.
- Resolved **100% of `axe-core` WCAG 2.2 AA violations** across all 6 core routes (`Accessibility: 93 → 100` desktop & mobile).
- Added native `srcSet` on `HomeSpaces` & `HomeIntro` and switched `HomeLucknow` row thumbnails to `public/images/thumbs/*.webp` (cutting desktop `uses-responsive-images` waste `427 KiB → 211 KiB`).
