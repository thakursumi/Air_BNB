# Final Deployment Guide — Manishree Residency

**Audit Date:** 26 December 2026  
**Current Deployment State:** Phases 01–12 changes are **local and uncommitted** on branch `main` (`HEAD: 9376139e`). **No push or production deployment was executed during Phase 12** because P0 launch blockers (`ISS-001`, `ISS-006`, `ISS-016`, `ISS-028`) remain open.

---

## 1. Pre-Deployment Gate (Do Not Skip)

1. Confirm owner sign-off on [FINAL_OWNER_REQUIREMENTS.md](file:///Users/sumitthakur/Documents/property25/Air_BNB/docs/final-release/FINAL_OWNER_REQUIREMENTS.md) — especially real photos (`ISS-001`), public phone reconciliation (`ISS-006`), Resend credentials (`ISS-016`), and legal approval (`ISS-028`).
2. Confirm Vercel Project Settings: Framework `Next.js`, Build Command `next build`, Node `22.x`, env vars from [FINAL_PRODUCTION_CONFIGURATION.md](file:///Users/sumitthakur/Documents/property25/Air_BNB/docs/final-release/FINAL_PRODUCTION_CONFIGURATION.md).
3. Run locally before committing:
   ```bash
   git status --short && git diff --stat
   npm run typecheck && npm run lint && npx next build
   node scripts/test-booking.mjs && node scripts/test-destinations.mjs && node scripts/test-enquiry.mjs && node scripts/test-trust.mjs
   ```
4. Verify zero secrets appear in staged files (`git diff --cached | grep -iE 'RESEND_API_KEY=|re_|BEGIN .*PRIVATE KEY'`).

## 2. Safe Preview → Production Release Workflow

1. Create a release branch (never force-push `main`):
   ```bash
   git checkout -b release/manishree-v1
   git add -A
   git commit -m "feat: complete Manishree Residency Phases 01-12 luxury rebuild"
   git push -u origin release/manishree-v1
   ```
2. Open a Pull Request on GitHub → inspect the **Vercel Preview URL**.
   - Verify `/robots.txt` on Preview returns `Disallow: /` (prevents duplicate indexing).
   - Verify all 8 pages, Gallery lightbox, BookingBar Airbnb handoff, and mobile drawer on real iOS Safari + Android Chrome + Firefox.
3. Merge PR to `main` (triggers Vercel Production deployment to `https://airbnb-lime-one.vercel.app/` or configured custom domain).

## 3. Immediate Post-Deployment Verification

1. Check live headers: `curl -sSI https://airbnb-lime-one.vercel.app/ | head -n 25` (confirm CSP, `nosniff`, `DENY`, `COOP`, `Permissions-Policy`, `HSTS`).
2. Confirm `<title>Manishree Residency | Private Homestay in Lucknow</title>` on `/` and HTTP `404` on a missing path.
3. Confirm `/sitemap.xml` (`8` URLs) and `/robots.txt` (`Allow: /`, `Disallow: /api/`, `Sitemap:`).
4. Run live **PageSpeed Insights** (mobile & desktop) and **Google Rich Results Test**.
5. Submit `/sitemap.xml` in Google Search Console once custom domain is live.
6. Run one authorized synthetic enquiry test against the owner-approved test inbox (never unsolicited) and verify DKIM/SPF inbox delivery.
