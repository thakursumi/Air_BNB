# Final Rollback & Recovery Guide — Manishree Residency

**Audit Date:** 26 December 2026  
**Known Safe Baseline Commit:** `9376139e` (`origin/main`, currently live on `https://airbnb-lime-one.vercel.app/`).

---

## 1. Instant Production Rollback (Vercel — Preferred, `< 30 seconds`)

1. Open **Vercel Dashboard → Project → Deployments**.
2. Locate the previous verified Production deployment (`Ready`).
3. Click **`⋯` → Instant Rollback** (switches Edge traffic immediately with zero rebuild wait).
4. Verify rollback: `curl -sSI https://airbnb-lime-one.vercel.app/` and inspect `/` + `/contact` in a browser.

## 2. Git-Based Rollback (Non-Destructive)

Never `git reset --hard` or `git push --force` on `main`. Use a forward revert commit:
```bash
git checkout main
git pull origin main
git revert --no-commit <bad-commit-sha>
git commit -m "revert: roll back release due to <reason>"
git push origin main
```

## 3. Incident Playbooks

| Scenario | Immediate Action |
| --- | --- |
| **Email delivery failures / Resend outage** | Remove/unset `RESEND_API_KEY` in Vercel temporarily — API immediately degrades cleanly to HTTP `503` and guides guests directly to Airbnb. No data is lost (zero DB). |
| **CSP blocks an approved embed or font** | Check browser DevTools console for violated directive; update `cspDirectives` in `next.config.ts` narrowly (never add `*` wildcard `script-src`). |
| **Broken image or asset mismatch** | Restore original untouched file from `public/images/originals/`, re-run `node scripts/optimize-media.mjs`, rebuild, and redeploy. |
| **Abuse / spam spike on `/api/enquiries`** | Lower `MAX_REQUESTS` in `app/api/enquiries/route.ts` or enable Vercel WAF rate limiting on `POST /api/enquiries`. |
| **Domain / canonical misconfiguration** | Fix `NEXT_PUBLIC_SITE_URL` in Vercel Production env vars and trigger Redeploy (canonical, sitemap, robots, and JSON-LD regenerate automatically). |
