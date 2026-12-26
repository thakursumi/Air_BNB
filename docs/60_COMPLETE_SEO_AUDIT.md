# 60 — Complete Page-by-Page SEO Audit (Phase 11)

**Verified:** 26 December 2026 against local `next@16.5.3` production server (`http://127.0.0.1:3463`).

## 1. Post-Optimization Route Metadata Matrix (All 8 Indexable Routes)

| Route | `<title>` (len) | Desc len | Canonical (`https://airbnb-lime-one.vercel.app...`) | `h1` / Skips | `og:image` | JSON-LD Types | Index Directive |
| --- | --- | :---: | --- | :---: | --- | --- | --- |
| `/` | `Manishree Residency \| Private Homestay in Lucknow` (`49`) | `155` | `https://airbnb-lime-one.vercel.app/` | `1 / 0` | `og-manishree.jpg` | `Organization`, `WebSite`, `LodgingBusiness` | `index, follow` |
| `/the-stay` | `The Stay \| Manishree Residency` (`30`) | `144` | `.../the-stay` | `1 / 0` | `og-manishree.jpg` | `BreadcrumbList`, + `@graph` | `index, follow` |
| `/gallery` | `Gallery \| Manishree Residency` (`29`) | `156` | `.../gallery` | `1 / 0` | `og-manishree.jpg` | `BreadcrumbList`, + `@graph` | `index, follow` |
| `/our-story` | `Our Story \| Manishree Residency` (`31`) | `162` | `.../our-story` | `1 / 0` | `og-manishree.jpg` | `BreadcrumbList`, + `@graph` | `index, follow` |
| `/explore-lucknow` | `Explore Lucknow \| Manishree Residency` (`37`) | `140` | `.../explore-lucknow` | `1 / 0` | `og-lucknow.jpg` | `BreadcrumbList`, + `@graph` | `index, follow` |
| `/contact` | `Contact & Enquiries \| Manishree Residency` (`41`) | `156` | `.../contact` | `1 / 0` | `og-manishree.jpg` | `BreadcrumbList`, + `@graph` | `index, follow` |
| `/privacy` | `Privacy Policy \| Manishree Residency` (`36`) | `129` | `.../privacy` | `1 / 0` | `og-manishree.jpg` | `BreadcrumbList`, + `@graph` | `index, follow` |
| `/terms` | `Website Terms \| Manishree Residency` (`35`) | `126` | `.../terms` | `1 / 0` | `og-manishree.jpg` | `BreadcrumbList`, + `@graph` | `index, follow` |

## 2. Crawlability, Canonicals, Internal Links & Non-Indexable Routes

- **Internal links crawled:** `8` unique internal route paths — **`0` broken links** (all HTTP `200`).
- **`/does-not-exist-test-404`:** Returns genuine HTTP **`404`** with branded luxury recovery page (`app/not-found.tsx`).
- **`/sitemap.xml`:** `8` canonical HTTPS URLs, `lastModified: 2026-12-26`, weighted priority (`1.0` → `0.3`), **zero stale `chatgpt.site` URLs**.
- **`/robots.txt`:** Production allows `/`, disallows `/api/`, and declares `Sitemap: https://airbnb-lime-one.vercel.app/sitemap.xml`. Non-production Vercel previews (`VERCEL_ENV !== "production"`) emit `Disallow: /` to prevent duplicate staging indexing.
- **Duplicate content / trailing slash:** Next.js default `trailingSlash: false` ensures single canonical form per route.
- **Custom domain migration:** Set `NEXT_PUBLIC_SITE_URL=https://your-domain.com` in Vercel Production env vars; canonicals, `sitemap.xml`, `robots.txt`, `og:url`, and JSON-LD update automatically with zero code edits.
- **Social cards:** Static `1200×630` JPEGs (`og-manishree.jpg`, `og-lucknow.jpg`) with full `og:title`, `og:description`, `og:url`, `og:type`, `og:site_name`, and `twitter:card=summary_large_image`.
