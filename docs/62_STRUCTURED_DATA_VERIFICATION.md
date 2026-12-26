# 62 — Structured Data Verification (Phase 11)

## 1. Implemented Schema.org Entities

| Scope | Schema Type(s) | File | Key Verified Fields |
| --- | --- | --- | --- |
| Global (`app/layout.tsx`) | `@graph` → `Organization` | `lib/trust.ts` | `@id`, `name`, `url`, `logo` (`manishree-logo.png`, 100×100), `sameAs` (Airbnb, Instagram) |
| Global (`app/layout.tsx`) | `@graph` → `WebSite` | `lib/trust.ts` | `@id`, `name`, `url`, `inLanguage: "en-IN"`, `description`, `publisher` |
| Global (`app/layout.tsx`) | `@graph` → `LodgingBusiness` | `lib/trust.ts` | `name`, `description`, `url`, `checkinTime: "14:00"`, `checkoutTime: "10:00"`, `numberOfRooms: 2`, `petsAllowed: false`, `address` (locality/region/country only), 10 verified `amenityFeature` entries, `sameAs` |
| All 7 inner routes | `BreadcrumbList` | `components/system/breadcrumb-json-ld.tsx` | Ordered `ListItem` entries with `position`, `name`, canonical `item` URL |

## 2. Strict Google Policy & Honesty Guardrails

- **No `aggregateRating` or `review`:** Per Google's self-serving review snippet guidelines, ratings copied from Airbnb (`4.98 / 98`) are displayed visibly with attribution/date but **excluded** from JSON-LD (enforced by `scripts/test-trust.mjs`).
- **No `VacationRental` rich-result claim:** Google Vacation Rental rich results require live pricing/availability/instant-book feed partnerships not applicable to an informational referral site.
- **No fabricated fields:** Zero fake prices, availability, street addresses, geo-coordinates, or contact phone numbers.
- **No `FAQPage` rich-result promise:** Google restricts FAQ rich results primarily to government/health sites.
- **Note on `Organization.logo`:** `manishree-logo.png` is currently `100×100 px`; Google recommends ≥112×112 px for logo rich results — flagged under `ISS-007` awaiting owner vector SVG / ≥1024 px master.

## 3. Automated Validation

- Playwright parsed every `<script type="application/ld+json">` across all 8 routes: **`jsonLdValid: true` on 8/8 routes**.
- `node scripts/test-trust.mjs` asserts `@graph` integrity and forbids `aggregateRating`, `review`, and `streetAddress` (**5/5 PASS**).
- Note: Online Google Rich Results Test requires a publicly deployed URL after pushing Phase 11 to Vercel.
