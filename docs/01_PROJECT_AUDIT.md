# 01 — Complete Project Audit & Readiness Assessment

**Project:** Manishree Residency (`Air_BNB`)
**Audit Date:** 25 December 2026
**Live Deployed URL:** https://airbnb-lime-one.vercel.app/
**Official Airbnb Listing:** https://www.airbnb.co.in/rooms/1590674098743485986 *(short link: `airbnb.com/h/manishree-residency`)*
**Official Instagram:** https://www.instagram.com/manishreeresidency/

---

## 1. Executive Summary & Readiness Score

The existing Manishree Residency codebase is **architecturally sound and tastefully conceived** — it uses a clean single-property Next.js App Router structure with self-hosted typography, honest AI-imagery disclosures, a hardened server-side enquiry route, and zero fake booking/payment mechanics.

**However, it is NOT yet ready for a commercial luxury launch** due to five primary blockers:
1. **Zero owner-approved original property photographs** in the repository (54 real photos live on Airbnb, awaiting owner supply/reuse sign-off).
2. **Low-resolution logo asset** (`100 × 100 px` PNG) and incompatible **SVG social preview card** (`public/social-card.svg`).
3. **Critical visual & accessibility baseline defects** discovered in pre-Phase-01 audit (invisible `1.26:1` cream-on-champagne closing CTA, sub-AA terracotta/olive/placeholder contrast, sub-10px mobile seal text, `11px` iOS-zooming inputs, and unlayered CSS blocking Tailwind v4 utilities). *(Foundational fixes applied in Phase 01.)*
4. **Factual drift vs live Airbnb listing** (site listed `6` guests, `4.96` rating, `79` reviews, `"timing not published"`, and discarded Booking Bar dates; live Airbnb shows **`8` guests**, **`4.98` rating**, **`98` reviews**, **Top 5%**, **2:00 pm / 10:00 am**, and working `?check_in=&check_out=&adults=` handoff). *(Synchronized in Phase 01.)*
5. **Runtime, dependency & deployment hygiene gaps** (Node `v20.20.2` fails `vinext` `npm run build` which requires `>=22.13`; 37 `npm audit` vulnerabilities incl. 4 critical; dual Vercel vs OpenAI Sites/Cloudflare configs; committed `.sites-runtime/` & `.vinext/` artifacts; 60 unused starter `components/ui/*` files and 18 unused deps).

**Current Readiness Assessment:**
- *Architecture & Single-Property Focus:* **Strong (8/10)** — Preserve and evolve; do NOT rebuild from scratch.
- *Design System & Accessibility:* **Improved from Weak (5/10) → Solid Foundation (8/10)** in Phase 01.
- *Visual Content & Brand Assets:* **Launch-Blocked (2/10)** — Pending real photography, high-res logo, and PNG OG card.
- *Security & Dependency Hygiene:* **Needs Hardening (5/10)** — Headers + `images.unoptimized`/`dangerouslyAllowSVG: false` + timeout added in Phase 01; package upgrades deferred to Phase 10.
- *Booking Conversion & Data Accuracy:* **Improved from Moderate (5.5/10) → Strong (8/10)** in Phase 01 (factual sync + live Airbnb URL query-param handoff).

---

## 2. Architecture & Technology Stack

| Layer | Technology & Version | Notes |
| --- | --- | --- |
| Framework | **Next.js `16.3.4`** (App Router, Turbopack) + **Vinext `1.0.0-beta.5`** | Dual build target: `next build` (`vercel.json`) vs `vinext build` (`npm run build` → Cloudflare Workers) |
| UI Runtime | **React `19.2.6`** / `react-dom` `19.2.6` | Strict TypeScript `5.9.3` |
| Styling | **Tailwind CSS `4.2.1`** + `tw-animate-css` `1.4.0` + `vendor/shadcn-tailwind-4.13.0.css` + custom `app/globals.css` (893 lines pre-edit) | **Fixed in Phase 01:** added `app/tokens.css` & moved base resets into `@layer base` |
| Component Primitives | `radix-ui` `1.6.7`, `@base-ui/react` `1.7.0`, `@shadcn/react` `0.3.0`, `lucide-react` `1.31.0`, `class-variance-authority` `0.7.1` | 61 files in `components/ui/`; **60 unused** by custom app code (`button.tsx` imported only by starter `connector-error.tsx`) |
| Carousel / Dates / Forms | `embla-carousel-react` `8.6.0`, `react-day-picker` `10.0.1`, `date-fns` `4.4.0`, `react-hook-form` `7.85.0`, `zod` `3.25.76` | Only `zod` currently active (`app/api/enquiries/route.ts`); Embla & DayPicker ready for Phases 04–05 |
| Backend / Edge / DB | `app/api/enquiries/route.ts` (`runtime = "edge"`, Resend REST API), `worker/index.ts`, `drizzle-orm` `0.45.2` (empty `db/schema.ts`) | `.openai/hosting.json` has `d1: null, r2: null` — DB/R2 unused |
| Node Runtime | `package.json` requires **`>=22.13.0`** | **Local env runs `v20.20.2`** — breaks `vinext` (`node:fs/promises` `glob` missing) while `next build` passes |

### Unused Dependencies Identified (18 — not directly imported by app, custom components, lib, or worker)
`@base-ui/react`, `@hookform/resolvers`, `@shadcn/react`, `class-variance-authority`, `cmdk`, `date-fns`, `drizzle-orm`, `embla-carousel-react`, `input-otp`, `next-themes`, `radix-ui` *(now used via `components/system/overlays.tsx` in Phase 01)*, `react-day-picker`, `react-dom` *(peer runtime)*, `react-hook-form`, `react-resizable-panels`, `recharts`, `sonner`, `vaul`.
*(Do NOT blindly delete `radix-ui`, `embla-carousel-react`, `react-day-picker`, `date-fns`, or `react-dom` — preserve those for Phases 04–06!)*

### Starter Scaffolding Preserved (Do Not Delete Without Approval)
`app/chatgpt-auth.ts`, `components/connector-error.tsx`, `lib/connector-*.ts*`, `lib/connectors.ts`, `db/*`, `drizzle/*`, `examples/d1/*`, `scripts/connector-preview/*`, `scripts/vite/*`, `.openai/hosting.json`, `worker/index.ts`.

### Environment Variables Referenced (Zero Secrets Exposed / Zero `.env` Files Present)
- `RESEND_API_KEY` — missing locally (enquiry API intentionally returns HTTP `503`)
- `ENQUIRY_TO_EMAIL` — missing locally
- `ENQUIRY_FROM_EMAIL` — missing locally
- Note: `.gitignore` originally omitted `.env`, `.env.*`, `.dev.vars`, `.sites-runtime/`, `.vinext/`, and `outputs/` (**fixed in Phase 01**). Existing committed `.sites-runtime/` and `.vinext/dev/lock.json` files remain untouched pending owner approval to untrack.

---

## 3. Dependency Security Audit (`npm audit` Baseline)

**Total: 37 vulnerabilities** (`4 critical`, `14 high`, `18 moderate`, `1 low`).

- **Critical (4):**
  - `next` (`16.3.4`, direct; fix `16.5.3`) — includes `GHSA-2464-fhr4-w9xw` (Image Optimization RCE w/ SVGs), `GHSA-vcvr-r3jv-pc5j` (`next/og`), `GHSA-673q-mjm6-r5xr` (`use cache` typed arrays), plus SSRF `GHSA-cjq9-62q9-8jv4`. *(Phase 01 mitigation: `images: { unoptimized: true, dangerouslyAllowSVG: false }` in `next.config.ts`. None of `next/og` or `use cache` are used.)*
  - `react-server-dom-webpack` (`19.2.6`, direct; fix `19.3.1`) — RSC RCE `GHSA-xqc2-xf4c-x3h3` & DoS.
  - `vite` (`8.0.13`, direct dev; fix `8.4.6`) — dev-server network RCE `GHSA-p4f5-76q4-ffq7` + path bypasses.
  - `cross-spawn` (transitive; Windows batch injection — fix available).
- **High Direct (4):** `@cloudflare/vite-plugin` (`1.37.1` → `1.72.4`), `vinext` (`1.0.0-beta.5` → `1.4.9`), `wrangler` (`4.92.0`), `zod` (`3.25.76` → `4.6.7`, **major** breaking bump — constrained input lengths already protect enquiry endpoint).
- **High/Moderate/Low Transitive:** `miniflare`, `sharp`, `undici`, `ws`, `brace-expansion`, `browserslist`, `es-toolkit`, `image-size`, `js-yaml`, `source-map-js`, `@vercel/og`, `satori`, `esbuild`, `drizzle-kit`, `typescript-eslint`, `minimatch`, `semver`, `terser`, `@babel/core`, etc.

*Upgrades are scheduled carefully in **Phase 10** after confirming target deployment stack (Vercel vs Cloudflare/Vinext) and Node `>=22.13` so peer deps don't break mid-audit.*

---

## 4. Existing Routes & Page-by-Page Audit

All routes inspected via source code + existing baseline screenshots (`outputs/visual-checks/`) + live Vercel inspection (`/` and `/the-stay`):

| Route | Existing Functionality | Visual / Content / UX Weaknesses | Accessibility / Perf / Conversion Issues | Phase Target |
| --- | --- | --- | --- | --- |
| **`/`** (`app/page.tsx`, `components/homepage.tsx`) | Split hero, fact ribbon, BookingBar, Welcome, Rituals, 5 Spaces list, Art of Living, Amenities grid, Review banner, Host section, Decorative Map, FAQ accordion, Closing CTA | AI still lifes instead of real home photos; `MR LUCKNOW` seal sits directly over bright chai cup; `"01 — 05"` slider indicator misleading (only 1 photo); **closing CTA cream-on-champagne invisible (`1.26:1`)**; glowing lamp behind quote copy; redundant `home-ritual-section` duplicates gallery photos | Sub-11px copy (`10px` body/notes, `4px–6px` mobile seals); terracotta/olive/placeholder contrast failures; live site BookingBar lacked `id`/`name` attributes & discarded selected dates; mobile hero image pushes CTAs below fold (`844px`); live `<title>` lacked `\| Manishree Residency` template suffix | Phase 01 (critical fixes) → Phase 02 & 04 (redesign) |
| **`/the-stay`** (`app/the-stay/page.tsx`) | Whole-home hero, 4-stat ribbon, privacy explainer, 5 spaces list, honest photo note, 8 amenities, accessibility note, house notes, FAQ, CTA | Text-heavy with zero actual room photographs; CSS-only `M` monogram hero aside; only 8 of 71 real amenities shown; missing sleeping setup details (double bed + cot per room, extra mattresses), check-in/out hours, and transparent add-on charges | `10px` descriptions & notes; hardcoded `"Up to six guests"` string (fixed in Phase 01); lacks sticky booking CTA on mobile | Phase 03 |
| **`/the-stay#spaces`** (anchor) | Jumps to `#spaces` on `/the-stay` | Duplicated in primary desktop nav alongside `/the-stay`, causing ambiguous active state | Nav highlight broken (`pathname === "/the-stay#spaces"` never true — fixed in Phase 01) | Phase 02 (remove duplicate nav item) |
| **`/gallery`** (`app/gallery/page.tsx`, `components/gallery-grid.tsx`) | 7 filter tabs, 12-col asymmetric grid, custom modal lightbox with Escape/Arrow/Tab trap + touch swipe | 4 of 7 filter tabs (`Bedrooms`, `Living Room`, `Kitchen`, `Courtyard`) show empty "Approved originals needed" placeholders; zero real residence photography | `8px` labels on bright linen/tea photos (scrim & size improved in Phase 01); no pinch-to-zoom (upgrade to PhotoSwipe in Phase 05); no thumbnail strip | Phase 05 |
| **`/our-story`** (`app/our-story/page.tsx`) | Story hero, philosophy, Chikankari mood image, Anushree profile band, 3 core values, Instagram CTA | Decorative `M` and `A` circles instead of real host/home imagery; `--terracotta` italic on `--champagne` failed AA normal (`2.57:1`) | `10px–11px` body/card copy; no Superhost/response-rate trust proof (`100%` / within an hour) | Phase 06 |
| **`/explore-lucknow`** (`app/explore-lucknow/page.tsx`) | Hero w/ city stamp, Gomti Nagar intro, credited Bara Imambara photo (CC BY 2.5), 3 Google Maps search links, privacy note | Minimal 3-item nearby list; CSS `L` monogram bottom section feels placeholder-like; Bara Imambara photo explicitly labeled *not* immediate neighbourhood (honest, good!) | `9px` attribution small text (bumped to `11px` in Phase 01); verified local highlights (Roastery Coffee House, parks, stadium, Madhurima bakery, airport/Hazratganj timing) not yet added (owner verify first) | Phase 08 |
| **`/contact`** (`app/contact/page.tsx`, `components/enquiry-form.tsx`) | 3 contact option columns, validated EnquiryForm (`POST /api/enquiries`), quick FAQ, booking CTA | Middle contact icon uses plain text `↗` while siblings use Lucide icons; email delivery returns `503` until Resend env vars are set | `11px` form inputs trigger iOS Safari auto-zoom (fixed to `16px` mobile in Phase 01!); `#aa9b8d` placeholder failed contrast (`2.66:1` → fixed!); SSR/CSR `min` date hydration risk (fixed in Phase 01!); no inline field-level `aria-invalid` error binding yet | Phase 09 |
| **`/privacy`** (`app/privacy/page.tsx`) | Clear plain-English enquiry & no-storage privacy notice | Needs DPDP Act 2023 owner/legal review note and Resend disclosure verification | `10px` mobile policy prose | Phase 12 (legal sign-off) |
| **`/terms`** (`app/terms/page.tsx`) | Non-booking disclaimer, owner review alert banner, link to Airbnb | Internal `"For the owner:"` alert banner still visible publicly — must be resolved & removed prior to launch | `10px` mobile policy prose | Phase 12 (legal sign-off) |
| **`/_not-found`** | Was raw Next.js default 404 | **No branded 404 page** | **Fixed in Phase 01** (`app/not-found.tsx` using `components/system/*`) | Done (Phase 01) |
| **`/robots.txt`, `/sitemap.xml`** | Dynamic metadata routes pointing to `SITE_URL` | `SITE_URL` points to `chatgpt.site`, NOT `airbnb-lime-one.vercel.app` or a custom domain; sitemap `lastModified` hardcoded `2026-10-26` | Unify domain before Search Console submission | Phase 11 |

---

## 5. Technical, SEO & Property Data Audit Summary

- **SEO & Metadata:** Strong baseline (`metadataBase`, `title.template`, canonicals, `LodgingBusiness` JSON-LD, `robots.txt`, `sitemap.xml`). Weaknesses: `public/social-card.svg` uses SVG + relative `<image href>` (broken on WhatsApp/X/Facebook/LinkedIn), `SITE_URL` mismatch with Vercel live host, missing `VacationRental`/`FAQPage` schema enrichment.
- **API Security (`app/api/enquiries/route.ts`):** Strong Zod validation, strict origin check (improved in Phase 01 with `x-forwarded-host` awareness), 16 KB body cap, honeypot silent `202`, per-isolate rate limit (`5 / 15 min`), `Cache-Control: no-store`, zero DB PII retention. Phase 01 added `AbortSignal.timeout(10000)` to Resend `fetch` and synced `max(PROPERTY.maximumGuests)`.
- **Security Headers (`next.config.ts`):** Originally empty! **Added in Phase 01:** `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, and `HSTS`.
- **Property Truth Verification (25 Dec 2026):**
  - *Single private residence:* Ground floor of a bungalow, separate entrance — preserved faithfully.
  - *Airbnb live updates synced to `lib/site-data.ts`:* `maximumGuests: 8`, `rating: 4.98`, `reviewCount: 98`, `guestFavouriteTopPercent: "Top 5% of homes"`, `checkInTime: "After 2:00 pm"`, `checkOutTime: "Before 10:00 am"`, `listingVerifiedAt: "2026-12-25"`.
  - *Unresolved owner checks:* Airbnb sleeping widget lists `2 floor mattresses` vs description `4 extra beds (₹1,000/night)`; Instagram shows **3 conflicting phone numbers** (`+91 9839433009`, `+91 751-8679136`, `+91 9451246627`) and `"Vinay Khand"` in one reel vs `"Patrakar Puram, Gomti Nagar"`.
  - *Safety disclosure:* Exterior CCTV (entry/exit & backyard only), smoke alarm, fire extinguisher, first aid kit present; **carbon monoxide alarm unavailable** on Airbnb.
- **Documentation Contradiction Fixed:** `README.md` claimed the logo was a typographic fallback; updated to accurately note `public/images/brand/manishree-logo.png` is a `100 × 100 px` PNG needing a high-res replacement.
