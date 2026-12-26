# Final Issue Resolution Register — Manishree Residency

**Audit Date:** 26 December 2026  
**Cross-Reference:** Synchronized cleanly with [docs/07_ISSUE_REGISTER.md](file:///Users/sumitthakur/Documents/property25/Air_BNB/docs/07_ISSUE_REGISTER.md).

---

## 1. Reconciled Totals (Original 35 Issues)

| Severity | Total | Fully Fixed | Partially Fixed | Open |
| --- | :---: | :---: | :---: | :---: |
| **P0 — Critical** | `6` | `2` | `1` | `3` |
| **P1 — High** | `12` | `8` | `1` | `3` |
| **P2 — Medium** | `11` | `5` | `3` | `3` |
| **P3 — Minor** | `6` | `6` | `0` | `0` |
| **Subtotal (Original `ISS-001`–`ISS-035`)** | **`35`** | **`21`** | **`5`** | **`9`** |

*Plus **`26`** additional QA defects discovered & **Fixed and Verified** across Phases 06–12 (total **`47` resolved**, **`5` partially fixed**, **`9` open** across `61` tracked items).*

---

## 2. Outstanding Open & Partially Fixed Issues (Actionable Summary)

| ID | Severity | Area | Current Status | Root Cause / Remaining Limitation | Owner / Next Action |
| --- | :---: | --- | :---: | --- | --- |
| **`ISS-001`** | **P0** | Visual Assets | **Open (Blocker)** | `0` local owner-approved real property photos (`54` live on Airbnb) | Owner supplies photos + reuse sign-off |
| **`ISS-006`** | **P0** | Brand Trust | **Open (Blocker)** | `@manishreeresidency` Instagram lists 3 phone numbers + `"Vinay Khand"` vs `"Patrakar Puram"` | Owner reconciles public contact info |
| **`ISS-003`** | **P0** | Build / Node | **Open (Env)** | `npm run build` (Vinext) fails on Node `v20.20.2` (`engines.node >=22.13`); `vercel.json` `next build` passes cleanly | Use Node 22+ or remove Vinext config if Vercel-only |
| **`ISS-004`** | **P0** | Security | **Partially Fixed** | `next` & `eslint-config-next` upgraded `16.3.4 → 16.5.3` (`37 → 36`); `3` dev/starter criticals remain (`react-server-dom-webpack`, `vite`, `cross-spawn`) | Maintenance PR when starter/React 19.3 aligns |
| **`ISS-007`** | **P1** | Brand Assets | **Open** | `manishree-logo.png` is `100×100` px (Google recommends `≥112×112`) | Owner supplies SVG or `≥1024px` PNG |
| **`ISS-016`** | **P1** | Backend / Ops | **Open (Blocker)** | `RESEND_API_KEY`, `ENQUIRY_TO_EMAIL`, `ENQUIRY_FROM_EMAIL` unset → HTTP `503` fallback | Configure Resend domain & Vercel secrets |
| **`ISS-018`** | **P1** | Airbnb Listing | **Open** | Repeated sofa angles in top-5 collage; `2` floor mattresses vs `4` extra beds wording; `Sun/Sky Room` absent on Airbnb | Owner updates Airbnb listing |
| **`ISS-012`** | **P1** | Mobile Typography | **Partially Fixed** | Inputs fixed to `16px`, body copy `≥12px`; `15` compact badges/captions on `/` render at `10–10.5px` | Optional P3 bump to `11px` |
| **`ISS-028`** | **P2** | Legal | **Open (Blocker)** | `"For the owner:"` draft notice live on `/terms`; DPDP Act review pending on `/privacy` | Qualified legal / owner review |
| **`ISS-022`** | **P2** | Repo Hygiene | **Partially Fixed** | `.gitignore` fixed; old runtime artifacts & `outputs/manishree-residency.tar.gz` remain in git history | Owner decides on git cleanup |
| **`ISS-023`** | **P2** | Maintenance | **Open** | `53` unused `components/ui/*` files & `13` unused runtime deps from starter | Safe pruning PR after owner confirmation |
| **`ISS-024`** | **P2** | Runtime | **Open** | `/api/enquiries` uses deprecated `runtime = "edge"` & per-isolate rate limiter | Switch to `runtime = "nodejs"` post-launch |
| **`ISS-026`** | **P2** | Navigation | **Partially Fixed** | 6-link nav kept (`The Stay` + `Our Spaces`) with accurate `#spaces` active state | Optional consolidation to 5 links |
| **`ISS-029`** | **P2** | Content / Trust | **Partially Fixed** | Architecture & `65`-item matrix done; owner-approved quotes, Anushree portrait & exact bed widths absent | Owner supplies approvals/specs |

## 3. All 21 Fully Fixed Original Issues (Verified)

- **P0 (2):** `ISS-002` (closing CTA contrast), `ISS-005` (Airbnb data sync `8` guests / `4.98` / `98` reviews / timings).
- **P1 (8):** `ISS-008` (static JPEG OG cards), `ISS-009` (WCAG contrast tokens), `ISS-010` (editorial scrims), `ISS-011` (Booking Bar Airbnb handoff), `ISS-013` (`@layer base` CSS resets), `ISS-014` (CSP/security headers locally — **redeploy required for live Vercel**), `ISS-015` (dynamic `SITE_URL`), `ISS-017` (mobile hero CTAs above fold).
- **P2 (5):** `ISS-019` (BookingBar `id`/`name` + validation), `ISS-020` (`useSyncExternalStore` IST date), `ISS-021` (branded `404`), `ISS-025` (Gallery filters/lightbox/media library), `ISS-027` (DayPicker/guest stepper/drawer).
- **P3 (6):** `ISS-030` (`README.md`), `ISS-031` (Resend timeout + forwarded host), `ISS-032` (fake hero slider chrome), `ISS-033` (`/contact` Lucide icons), `ISS-034` (`npm run typecheck` script), `ISS-035` (WebP optimization, thumbs, `/` `title.absolute`).

## 4. Phase 12 Independent Fixes Resolved (`2` New)

- **`P12-01` (`ScrollReveal` fast-jump `opacity: 0` fix):** `components/motion/scroll-reveal.tsx` — verified `hiddenReveals: 0` across all 8 routes including direct jump to bottom of `/`.
- **`P12-02` (JSON-LD `<` escape):** `app/layout.tsx`, `components/system/breadcrumb-json-ld.tsx` — escaped `<` as `\u003c`.
- *(Doc sync: `docs/55` heading count `11 → 12` rejected Wikimedia candidates.)*
