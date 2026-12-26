# Final Accessibility Report (WCAG 2.2 Level AA) — Manishree Residency

**Audit Date:** 26 December 2026  
**Tooling:** `axe-core` `4.14.1` (Phase 11 post-fix), Lighthouse Accessibility (Phase 11), Playwright manual keyboard & reduced-motion checks (Phase 12).

---

## 1. Automated Scan Results

| Route | `axe-core` Violations (Before P11) | `axe-core` Violations (After P11) | Lighthouse A11y (Desktop / Mobile) |
| --- | :---: | :---: | :---: |
| `/` | `3` (`color-contrast` ×2, `definition-list` ×1, `dlitem` ×8) | **`0`** | **`100 / 100`** |
| `/the-stay` | `0` | **`0`** | — |
| `/gallery` | `1` (`color-contrast` `.gal-filter-btn > small`) | **`0`** | — |
| `/our-story` | `0` | **`0`** | — |
| `/explore-lucknow` | `0` | **`0`** | — |
| `/contact` | `0` | **`0`** | — |

## 2. Phase 12 Manual Keyboard, Focus & Screen-Reader Verification

| Check | Result | Evidence |
| --- | :---: | --- |
| Skip Link is Tab Stop #1 | **PASS** | `firstTab: { tag: "A", cls: "skip-link", text: "Skip to content" }` |
| Skip Link hidden off-screen unfocused | **PASS** | `skipRect.top: -64.8px`, `skipTransform: matrix(1,0,0,1,0,-74.8)` across all 8 routes |
| `<h1>` hierarchy | **PASS** | Exactly **`1` `<h1>`** per route across all 8 public routes + `404` |
| Image `alt` attributes | **PASS** | **`0` missing `alt` attributes** across `110` rendered `<img>` nodes |
| `HomeAmenities` WAI-ARIA tabs | **PASS** | `8` tabs; `ArrowRight` shifts `aria-selected` cleanly (`tab0 → tab1`) |
| `StayAmenities` Dialog `Escape` close | **PASS** | `amenitiesEscapeClosed: true` |
| `GalleryLightbox` keyboard nav & close | **PASS** | `ArrowRight` advances slide; `Escape` closes (`lbClosed: true`) |
| `MobileBookingDrawer` `Escape` + focus restore | **PASS** | `drawerOpen: 1`, `focusRestored: true` back to `.stay-mobile-bar button` |
| `FAQ` Accordion keyboard/ARIA toggle | **PASS** | `aria-expanded` toggles cleanly (`true → false`) |
| Contact form inline validation | **PASS** | `4` `aria-invalid="true"` fields + live `role="alert"` announcements |
| `prefers-reduced-motion: reduce` | **PASS** | `prefersReduce: true`, hero `<h1>` immediately `opacity: 1` |
| `ScrollReveal` non-trap guarantee | **FIXED AND VERIFIED** | Fast jumps cannot leave sections stuck at `opacity: 0` (`hiddenReveals: 0`) |

## 3. Honest Limitations

- Automated scans plus targeted keyboard checks do **not** guarantee full legal WCAG 2.2 AA certification without assistive-technology testing with real screen readers (**VoiceOver on macOS/iOS, NVDA, TalkBack**) — recommended pre-launch.
- **Minor residual typography check (`ISS-012` partial):** `15` compact uppercase badge/caption spans on `/` render at `10–10.5px` (`.mr-concept-badge`, `.space-bento-media-note`, header subline); all body copy is `≥12px` and mobile form inputs are `16px`.
