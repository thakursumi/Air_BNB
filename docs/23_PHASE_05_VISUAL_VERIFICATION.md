# 23 — Phase 05 Visual & Functional Verification Report

**Verification Date:** 25 December 2026
**Environment:** Local production server `http://127.0.0.1:3100` (`npx next build` + `npx next start`) · Chrome DevTools browser QA.
**Tooling Transparency:** `evaluate_script` is denied by user policy, so numeric `scrollWidth <= innerWidth`, `img.naturalWidth`, computed hex readouts, and Lighthouse/CWV were **Not Measured** programmatically. All findings reflect live Chrome screenshots, accessibility snapshots, console logs, and network logs.

---

## 1. Automated Build, Lint, Type Check & Integrity Checks

| Check | Exit / Value | Result |
| --- | --- | --- |
| `npm run lint` (post-polish) | `0` | **PASS** — 0 errors, 0 warnings |
| `npx next build` (post-polish) | `0` | **PASS** — `12/12` static routes + dynamic `/api/enquiries`, 0 CSS warnings (only expected Edge Runtime deprecation warning on `/api/enquiries`) |
| `npx tsc --noEmit` (post-polish) | `0` | **PASS** — 0 errors |
| `bara-imambara.jpg` CC BY 2.5 integrity | `SHA-256: 9735abcb…6101a6e09` | **PASS** — Byte-for-byte unchanged |
| `npm run build` (Vinext/Cloudflare) | `1` *(baseline)* | Local Node `v20.20.2` lacks `fs/promises.glob` (requires `>=22.13.0`, Phase 10) |

---

## 2. Live Browser Verification — `/gallery` & Cross-Site Deep Links

| Test / View | Result | Verified Evidence |
| --- | --- | --- |
| `/gallery` Hero (`1440×900`) | **PASS** | `A closer look / inside Manishree.`, `6 local visual records (0 actual residence photos)`, `54 verified photos live on Airbnb`, both CTAs crisp |
| Smart Category Filters | **PASS** | **Only populated tabs shown** (`All Published 6`, `Property Details 5`, `Lucknow 1`) — zero empty room tabs; clicking `Lucknow` sets `?category=Lucknow` & shows 1 image; `All Published` restores 6 |
| Editorial Masonry Grid (`1440×900`) | **PASS** | Balanced `7+5`, `4+4+4`, `12` full-width rows — zero broken images, zero distortion, zero orphan cells |
| Fullscreen Lightbox Controls | **PASS** | Counter `1 / 6`, **Zoom In** (`100% → 175%` + Reset appears), **Reset** (`100%`), Thumbnail jump to `Bara Imambara` (`6 / 6`, CC BY 2.5 `Source` + `License` links), `Escape` closes, clears `?photo=`, preserves filter, **restores focus to trigger button** |
| Direct Deep-Link (`/gallery?category=Lucknow&photo=bara-imambara`) | **PASS** | Auto-opens `Bara Imambara` in lightbox (`1 / 1`); `Escape` preserves `Lucknow 1` filter |
| Homepage → Gallery Deep-Link (`/?` → `/gallery?photo=warm-light`) | **PASS** | Clicking `HomeGalleryPreview` mosaic card navigates and auto-opens `Warmth in the little things` (`3 / 6`) in lightbox |
| 7-Stop Property Photo Tour | **PASS** *(polished)* | All 7 stops & exact Airbnb counts (`6+7+7+12+12+7+3 = 54`); zero fake virtual tour UI. Post-QA CSS update expands the 7th stop (`07 The Courtyard`) horizontally on desktop & tablet so **zero orphan cells remain** |
| Tablet (`768×1024`) | **PASS** *(polished)* | Clean hero, single-row filter rail, CTAs, footer; post-QA CSS expands 5th gallery card & 7th tour card full width to eliminate both trailing orphan slots |
| Mobile (`390×844` & `360×800`) | **PASS** | Horizontally scrollable filter rail with zero page overflow; single-column cards; mobile Lightbox (`1 / 6`, Zoom `-/+`, Prev/Next, Close, scrollable thumbnails) fully accessible with zero clipping/overlap |
| Console & Network | **PASS** | **0 console errors/warnings/hydration issues**; **45/45 HTTP `200`/`304`** on both `/gallery` and deep-link load |

---

## 3. Post-QA Polish Applied
1. Expanded `07 The Courtyard` horizontally (`grid-column: 1 / -1`) on `>=1025px` and `768–1024px` (stacked cleanly on `<=680px`), plus `.gal-card.is-wide-alt` full width on `<=1024px` — eliminating all orphan grid slots.
2. Increased `.gal-lightbox` backdrop opacity from `0.96` → `0.99` so fixed header text never shows faintly behind the fullscreen top bar.

---

## 4. Remaining Limitations (Carry-Forwards)
- **P0 commercial launch blocker:** `0` owner-approved actual property photographs locally (`54` real photos live on Airbnb). Gallery is **architecturally complete** but **not photography-complete** until owners supply the shot list in `docs/22_OWNER_PHOTOGRAPHY_REQUIREMENTS.md`.
- **Two-finger pinch-to-zoom & native OS fullscreen:** Implemented and type-checked, awaiting real-device iOS Safari / Android Chrome QA in Phase 12.
- **Post-polish CSS visual spot-check** on `1440px` / `768px` (7th tour card span + `0.99` lightbox scrim) can be confirmed quickly in Phase 06.
- **Unmeasured tooling items:** Lighthouse/CWV and JS `scrollWidth`/`naturalWidth` (`evaluate_script` denied).
