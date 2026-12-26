# Final SEO Report — Manishree Residency

**Audit Date:** 26 December 2026  
**Lighthouse SEO Score:** **`100 / 100`** (Desktop & Mobile, Phase 11 local production build)

---

## 1. Live Route-by-Route Metadata Verification (Phase 12)

| Route | HTTP | `<title>` (`len`) | Desc `len` | Canonical | `og:image` | JSON-LD Types |
| --- | :---: | --- | :---: | --- | --- | --- |
| `/` | `200` | `Manishree Residency \| Private Homestay in Lucknow` (`49`) | `155` | `https://airbnb-lime-one.vercel.app` | `og-manishree.jpg` | `Organization`, `WebSite`, `LodgingBusiness` |
| `/the-stay` | `200` | `The Stay \| Manishree Residency` (`30`) | `144` | `.../the-stay` | `og-manishree.jpg` | `BreadcrumbList` + `@graph` |
| `/gallery` | `200` | `Gallery \| Manishree Residency` (`29`) | `156` | `.../gallery` | `og-manishree.jpg` | `BreadcrumbList` + `@graph` |
| `/our-story` | `200` | `Our Story \| Manishree Residency` (`31`) | `162` | `.../our-story` | `og-manishree.jpg` | `BreadcrumbList` + `@graph` |
| `/explore-lucknow` | `200` | `Explore Lucknow \| Manishree Residency` (`37`) | `140` | `.../explore-lucknow` | `og-lucknow.jpg` | `BreadcrumbList` + `@graph` |
| `/contact` | `200` | `Contact & Enquiries \| Manishree Residency` (`41`) | `156` | `.../contact` | `og-manishree.jpg` | `BreadcrumbList` + `@graph` |
| `/privacy` | `200` | `Privacy Policy \| Manishree Residency` (`36`) | `129` | `.../privacy` | `og-manishree.jpg` | `BreadcrumbList` + `@graph` |
| `/terms` | `200` | `Website Terms \| Manishree Residency` (`35`) | `126` | `.../terms` | `og-manishree.jpg` | `BreadcrumbList` + `@graph` |
| `/non-existent-phase12-route` | **`404`** | Branded Not Found | — | — | — | — |

## 2. Crawlability, Structured Data & Social Cards

- **`/sitemap.xml`:** HTTP `200`, **`8`** canonical HTTPS URLs, `lastModified: 2026-12-26`, weighted priority `1.0 → 0.3`, zero stale `chatgpt.site` URLs.
- **`/robots.txt`:** HTTP `200`, allows `/`, disallows `/api/`, declares `Sitemap:`; automatically emits `Disallow: /` on non-production Vercel previews (`VERCEL_ENV !== "production"`).
- **Dynamic Domain (`NEXT_PUBLIC_SITE_URL`):** All canonicals, `sitemap.xml`, `robots.txt`, `og:url`, and JSON-LD switch cleanly to any custom domain with zero code edits.
- **Structured Data Integrity:** Zero fake `aggregateRating`, `review`, `streetAddress`, GPS coordinates, nightly prices, or availability. Does **not** claim Google Vacation Rental rich-result eligibility. `<` is now escaped as `\u003c` inside JSON-LD `<script>` tags.
- **Social Sharing:** Replaced legacy `public/social-card.svg` with static `1200×630` JPEGs (`og-manishree.jpg`, `og-lucknow.jpg`) with full Open Graph and `twitter:card=summary_large_image`.
- **Internal Links:** `13` unique static targets checked, **`0` broken links**.

## 3. Honest SEO Limitations

- **Live domain not yet updated:** `https://airbnb-lime-one.vercel.app/` still serves the pre-Phase-01 build (`<title>A private luxury stay in Lucknow</title>`); deploying Phases 01–12 is required before submitting `/sitemap.xml` to Google Search Console or running Google Rich Results Test.
- **`Organization.logo` resolution (`ISS-007`):** Current `manishree-logo.png` is `100×100` px (Google recommends `≥112×112` px).
- No search volumes, rankings, or indexing guarantees are claimed.
