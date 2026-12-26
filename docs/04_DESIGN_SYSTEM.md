# 04 — Master Design System

**Brand Direction:** *“Quiet luxury, modern Indian hospitality and the warmth of a private home.”*

This document specifies the implemented Phase 01 design system for **Manishree Residency**, centralized in [app/tokens.css](file:///Users/sumitthakur/Documents/property25/Air_BNB/app/tokens.css) and bridged into both Tailwind CSS v4 (`@theme inline`) and shadcn/ui semantic variables (`--background`, `--foreground`, `--primary`, `--accent`, etc.).

---

## 1. Design Principles

- **Quiet & Architectural:** Sharp corners (`0px` default), crisp `1px` hairlines (`rgba(44, 31, 27, 0.18)`), generous warm whitespace, zero neon, zero heavy drop shadows, zero floating SaaS glass cards.
- **Honest Visuals First:** Real photography will always lead. Illustrative AI-generated still lifes are framed with high-contrast, honest disclosures and never stand in for actual rooms.
- **Editorial Contrast:** High-contrast serif display headings (`Cormorant Garamond`) paired with calm geometric sans (`DM Sans`) at accessible, readable sizes.
- **WCAG 2.1 AA by Default:** Every foreground/background pair used for body text, navigation, buttons, labels, placeholders, and alerts is verified against WCAG 2.1 AA contrast ratios.

---

## 2. Color Token System & Verified Contrast

### Surfaces & Backgrounds

| Token | Legacy Alias | Hex | Purpose |
| --- | --- | --- | --- |
| `--mr-ivory` | `--ivory` | `#F8F0E7` | Primary page canvas |
| `--mr-ivory-deep` | `--ivory-deep` | `#F0E4D6` | Subtle alternating editorial band |
| `--mr-cream` | `--cream` | `#FFFBF6` | Elevated card, header scrolled, and strip surfaces |
| `--mr-paper` | — | `#FFFDF9` | Form input surface |
| `--mr-champagne` | `--champagne` | `#F2DACB` | Warm feature band (location, closing CTA, story hero) |
| `--mr-peach` | `--peach` | `#E7C6AF` | Dark-canvas display accent & delicate borders |
| `--mr-peach-soft` | — | `#F6E3D3` | Eyebrow text on deep olive/espresso |
| `--mr-espresso` | `--espresso` | `#2C1F1B` | Primary dark canvas (footer, art-of-living band, host profile) |
| `--mr-espresso-soft` | — | `#3F2D27` | Subtle dark surface step |

### Brand, Accent & Ink Tokens

| Token | Legacy Alias | Hex | Contrast (Key Pairings) |
| --- | --- | --- | --- |
| `--mr-espresso` | `--espresso` | `#2C1F1B` | `14.11:1` on ivory · `15.45:1` on cream · `11.88:1` on champagne (**AAA**) |
| `--mr-ink-secondary` | `--ink-soft` | `#594B42` | `7.41:1` on ivory (**AAA**) · `6.24:1` on champagne (**AA**) |
| `--mr-ink-muted` | `--taupe` | `#665344` | `6.45:1` on ivory · `5.43:1` on champagne (**AA**) |
| `--mr-placeholder` | — | `#756559` | `5.49:1` on paper (**AA**) |
| `--mr-terracotta` | `--terracotta` | `#A55331` | `4.79:1` on ivory (**AA**) · `5.25:1` on cream (**AA**) · `4.04:1` on champagne (**AA Large** — italic display headings only) |
| `--mr-terracotta-warm` | — | `#C87950` | Decorative borders, dividers, and large non-text ornaments only |
| `--mr-terracotta-deep` | `--terracotta-deep` | `#924326` | `6.10:1` on ivory · `6.68:1` on cream · `5.13:1` on champagne · `#FFFAF5` text = `6.63:1` (**AA**) |
| `--mr-terracotta-hover` | — | `#7C381F` | Primary CTA hover state |
| `--mr-olive` | `--olive` | `#525B44` | `#FFFBF6` text = `6.94:1` (**AA**) · `#F6E3D3` eyebrow = `5.73:1` (**AA**) |
| `--mr-gold` | `--gold` | `#825F31` | `5.13:1` on ivory (**AA**) — aged brass text/accents |
| `--mr-gold-decorative` | — | `#B99360` | Decorative rules/lines only |
| `--mr-cream-muted` | — | `#D9CBC0` | `10.05:1` on espresso (**AAA**) |

### Semantic States & Overlays

| State | Foreground | Background | Border | Contrast |
| --- | --- | --- | --- | --- |
| Success | `#2F5A38` | `#ECF3ED` | `rgba(47, 90, 56, 0.32)` | `7.05:1` (**AAA**) |
| Error | `#8C2D23` | `#FAEEEB` | `rgba(140, 45, 35, 0.34)` | `7.35:1` (**AAA**) |
| Warning | `#7D5212` | `#FAF2E3` | `rgba(125, 82, 18, 0.32)` | `6.11:1` (**AA**) |
| Focus Ring | `#924326` | `2px solid`, `4px offset` | — | `6.10:1` on ivory (**AA**) |

**Overlays:**
- `--mr-overlay-veil-light`: bottom-weighted warm espresso gradient (`0.72` → `0.08` → transparent)
- `--mr-overlay-veil-strong`: full-height scrim (`0.86` → `0.42` → `0.18`) for quotes over bright highlights
- `--mr-overlay-scrim`: `rgba(27, 20, 17, 0.92)` modal/lightbox backdrop

**Contrast Fixes Made vs Pre-Phase-01 Baseline:**
- Closing section CTA bug fixed (`#FFFBF6` on `#F4DED1` = **`1.26:1` FAIL** → dark espresso `#2C1F1B` button + terracotta-deep link).
- Display italic `--terracotta` darkened (`#C87950` `2.95:1` FAIL on ivory → `#A55331` `4.79:1` AA).
- Review band `--olive` deepened (`#777F68` `4.06:1` / peach eyebrow `2.61:1` FAIL → `#525B44` `6.94:1` / peach-soft `5.73:1` AA).
- Form placeholders darkened (`#AA9B8D` `2.66:1` FAIL → `#756559` `5.49:1` AA).

---

## 3. Typography System

Self-hosted WOFF2 fonts in `public/fonts/` with SIL Open Font License files (`OFL-CormorantGaramond.txt`, `OFL-DMSans.txt`). Preloaded in `app/layout.tsx` with `font-display: swap`.

- **Display Serif (`--font-display`):** `"Cormorant Garamond", "Iowan Old Style", "Palatino Linotype", Georgia, serif` (Regular 400 + Italic 400)
- **Body & UI Sans (`--font-body`):** `"DM Sans", "Avenir Next", "Helvetica Neue", Arial, sans-serif` (Variable 400–600)

| Token | Value (Fluid) | Line Height | Letter Spacing | Usage |
| --- | --- | --- | --- | --- |
| `--text-hero` | `clamp(3.15rem, 7.2vw, 6.75rem)` | `0.92` | `-0.04em` | Homepage hero display H1 |
| `--text-h1` | `clamp(2.65rem, 5.8vw, 5.5rem)` | `0.92` | `-0.04em` | Inner page H1 |
| `--text-display` | `clamp(2.5rem, 5.2vw, 4.75rem)` | `0.98` | `-0.04em` | Feature statement headlines |
| `--text-h2` | `clamp(2.125rem, 4.2vw, 3.75rem)` | `0.98` | `-0.04em` | Section headings |
| `--text-h3` | `clamp(1.375rem, 2.2vw, 2rem)` | `1.12` | `-0.025em` | Space / card titles |
| `--text-body-lg` | `clamp(1rem, 1.15vw, 1.125rem)` | `1.72` | `0` | Lead paragraphs |
| `--text-body` | `0.9375rem` (15px) | `1.72` | `0` | Default prose |
| `--text-body-sm` | `0.875rem` (14px) | `1.65` | `0` | Card copy, FAQ answers |
| `--text-ui` | `0.8125rem` (13px) | `1.35` | `0.02em` | Utility text, nav targets |
| `--text-caption` | `0.75rem` (12px) | `1.4` | `0.03em` | Attribution, photo captions, footnotes |
| `--text-eyebrow` | `0.6875rem` (11px) | `1.45` | `0.16em` | Uppercase tracked labels (**minimum floor for new UI**) |

- **Form Inputs:** `16px` on mobile (`≤ 680px`) to prevent iOS Safari auto-zoom; `14px` on desktop (`≥ 681px`).
- **Pending Font Asset Check:** Verify whether Cormorant Garamond weight `500` or crisp `DM Sans` Cyrillic/Devanagari subsets are needed if Hindi words like *mehmaan-nawaazi* ever use Devanagari script. Current latin subsets cover English completely.

---

## 4. Spacing, Layout, Radii, Shadows & Z-Index

- **Spacing Scale:** 4px base (`--space-1: 4px`, `--space-2: 8px`, `--space-3: 12px`, `--space-4: 16px`, `--space-5: 20px`, `--space-6: 24px`, `--space-8: 32px`, `--space-10: 40px`, `--space-12: 48px`, `--space-16: 64px`, `--space-20: 80px`, `--space-24: 96px`).
- **Section Rhythm:**
  - `--space-section-sm`: `clamp(3.5rem, 6vw, 5.5rem)`
  - `--space-section`: `clamp(4.5rem, 8.5vw, 8.5rem)`
  - `--space-section-lg`: `clamp(5.5rem, 11vw, 10.5rem)`
- **Page Gutter (`--page-pad`):** `clamp(1.375rem, 6vw, 6.5rem)` (`22px` → `104px`)
- **Containers:** `prose` (`768px`), `md` (`1024px`), `lg` (`1280px`), `xl` (`1440px`), `max` (`1600px`).
- **Breakpoints (Target QA Matrix):** `360px`, `390px`, `768px`, `1024px`, `1280px`, `1440px`, `1920px`.
- **Aspect Ratios:** `hero-portrait` (`4/5`), `editorial` (`3/4`), `card` (`4/3`), `landscape` (`3/2`), `panorama` (`21/9`), `square` (`1/1`).
- **Border Radius:** Architectural sharp default `--radius-none: 0px`; subtle `--radius-xs: 2px`, `--radius-sm: 4px`, `--radius-md: 6px`; circular `--radius-pill: 9999px` (reserved strictly for icon buttons, monograms/seals, logo mark).
- **Elevation Hierarchy:** `--shadow-none`, `--shadow-subtle`, `--shadow-card`, `--shadow-elevated`, `--shadow-floating`.
- **Z-Index Hierarchy:** `base (0)`, `raised (10)`, `sticky-cta (40)`, `drawer (49)`, `header (50)`, `popover (60)`, `modal (100)`, `toast (120)`, `skip (200)`.

---

## 5. Motion Design Tokens

| Token | Value | Use |
| --- | --- | --- |
| `--duration-fast` | `160ms` | Icon swaps, focus cues, link color shifts |
| `--duration-base` | `260ms` | Buttons, borders, nav transitions, accordions |
| `--duration-slow` | `420ms` | Drawers, modals, panel reveals |
| `--duration-editorial` | `720ms` | Gentle image hover zoom / entrance fade |
| `--ease-standard` | `cubic-bezier(0.22, 1, 0.36, 1)` | Primary luxury deceleration |
| `--ease-gentle` | `cubic-bezier(0.2, 0.65, 0.25, 1)` | Photography hover & soft fade |
| `--ease-exit` | `cubic-bezier(0.4, 0, 1, 1)` | Closing sheets/overlays |

**Rules:**
- Animate only GPU-composited properties (`transform`, `opacity`).
- Zero bounce/spring overshoot, zero distracting continuous loops.
- `prefers-reduced-motion: reduce` disables transitions, scroll smoothing, pulse/spin animations, and image entrance keyframes globally.

---

## 6. Reusable Component Foundations (`components/system/`)

All primitives are exported from [index.ts](file:///Users/sumitthakur/Documents/property25/Air_BNB/components/system/index.ts):

| File | Components Exported | Purpose |
| --- | --- | --- |
| `buttons.tsx` | `PrimaryButton`, `SecondaryButton`, `TextLink`, `IconButton`, `BookingCTA` | Polymorphic (`asChild`), WCAG focus rings, safe external-link attributes (`rel="noopener noreferrer"` + `sr-only` tab notice) |
| `layout.tsx` | `SectionContainer`, `SectionHeading`, `ResponsiveGrid` | Standardized tone surfaces, section spacing rhythm, container max widths, fluid grids |
| `media.tsx` | `ResponsiveImage` | Ratio-locked image wrapper, scrim variants (`none`/`light`/`strong`), honest disclosure caption slot |
| `cards.tsx` | `PropertyCard`, `AmenityItem`, `ReviewCard` | Architectural 1px-ruled cards with zero SaaS bloat and factual metadata slots |
| `overlays.tsx` | `Modal`, `Drawer`, `DesignAccordion`, `AccessibleTooltip` | Radix-backed accessible overlays wrapping `components/ui/{dialog,sheet,accordion,tooltip}` styled with Manishree tokens |
| `forms.tsx` | `FormField` | Accessible label/required/hint/error wiring (`aria-invalid`, `aria-describedby`), 16px mobile input font |
| `states.tsx` | `SkeletonLoader`, `EmptyState`, `ErrorState`, `LoadingState` | Warm-toned loading, honest missing-photo empty state, and alert feedback patterns |

**Cascade Fix Note:** Base element resets in `app/globals.css` were moved inside `@layer base { ... }` so Tailwind v4 utility classes (`@layer utilities`) used across `components/system/*`, `app/not-found.tsx`, and `components/ui/*` are never silently overridden.
