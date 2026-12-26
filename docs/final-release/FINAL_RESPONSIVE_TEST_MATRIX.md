# Final Responsive & Cross-Browser Test Matrix — Manishree Residency

**Audit Date:** 26 December 2026  
**Source Logs:** `outputs/phase12/phase12-verification.json`, `outputs/phase12/phase12-reverification.json`, and Phase 12 mobile re-check (`MOBILE_DRAWER_RESULT`).

---

## 1. Homepage 17-Width Responsive Matrix (Verified Live in Playwright Chromium)

| Width (px) | Height (px) | Doc Overflow (px) | Header Overflow (px) | Status |
| :---: | :---: | :---: | :---: | :---: |
| `320` | `844` *(also tested `640`)* | **`0`** | **`0`** | **PASS** |
| `360` | `844` | **`0`** | **`0`** | **PASS** |
| `375` | `844` | **`0`** | **`0`** | **PASS** |
| `390` | `844` | **`0`** | **`0`** | **PASS** |
| `393` | `844` | **`0`** | **`0`** | **PASS** |
| `412` | `844` | **`0`** | **`0`** | **PASS** |
| `430` | `844` | **`0`** | **`0`** | **PASS** |
| `540` | `844` | **`0`** | **`0`** | **PASS** |
| `768` | `1024` | **`0`** | **`0`** | **PASS** |
| `820` | `1024` | **`0`** | **`0`** | **PASS** |
| `1024` | `900` | **`0`** | **`0`** | **PASS** |
| `1280` | `900` | **`0`** | **`0`** | **PASS** |
| `1366` | `900` | **`0`** | **`0`** | **PASS** |
| `1440` | `900` | **`0`** | **`0`** | **PASS** |
| `1536` | `900` | **`0`** | **`0`** | **PASS** |
| `1920` | `900` *(+ shot `1080`)* | **`0`** | **`0`** | **PASS** |
| `2560` | `900` | **`0`** | **`0`** | **PASS** |

*Note: At `320×640` scrolled to `y=700`, `.stay-mobile-bar.is-visible` rendered cleanly with `overflow: 0`.*

## 2. Inner Routes × 5 Representative Widths (`35` Checks)

Every inner route (`/the-stay`, `/gallery`, `/our-story`, `/explore-lucknow`, `/contact`, `/privacy`, `/terms`) passed at **`320px`, `390px`, `768px`, `1440px`, and `1920px`** with **`0 px` horizontal overflow** across all **35/35** checks.

## 3. Browser Engine Availability & Honest Coverage Disclosure

| Engine / Browser | Host Availability | Status | Notes |
| --- | --- | :---: | --- |
| **Chromium** (Playwright `chromium-1255` headless) | Installed | **PASS (Automated + Visual)** | All 52 viewport checks, 29 screenshots, interactive E2E |
| **Google Chrome** `159.0.8154.113` | `/Applications/Google Chrome.app` | **PASS (Lighthouse in Phase 11)** | Used for Lighthouse desktop & mobile runs |
| **Safari / WebKit** `26.6.2` | `/Applications/Safari.app` (no Playwright WebKit binary installed) | **NOT VERIFIED** | Manual real-device Safari / iOS Safari check recommended pre-launch |
| **Mozilla Firefox** | Not installed | **NOT VERIFIED** | Not installed in local test environment |
| **Microsoft Edge** | Not installed | **NOT VERIFIED** | Chromium-based; manual smoke check recommended pre-launch |
| **Physical iOS / Android Devices** | Not attached | **NOT VERIFIED** | Only Chromium mobile emulation (`hasTouch: true, isMobile: true`) was executed |

## 4. Visual Captures Saved (`outputs/phase12/`)

- **Desktop `1920`:** `home-1920.png`, `the-stay-1920.png`, `gallery-1920.png`
- **Desktop `1440`:** `home-1440.png` *(post-fix)*, `the-stay-1440.png`, `gallery-1440.png`, `our-story-1440.png`, `explore-lucknow-1440.png`, `contact-1440.png`, `privacy-1440.png`, `terms-1440.png`, `404-1440.png`
- **Tablet `768`:** `home-768.png`, `the-stay-768.png`, `gallery-768.png`
- **Mobile `390`:** `home-390.png`, `the-stay-390.png`, `gallery-390.png`, `our-story-390.png`, `explore-lucknow-390.png`, `contact-390.png`
- **Interactive States:** `mobile-menu-390.png`, `reservation-drawer-390.png`, `booking-calendar-1440.png`, `guest-selector-1440.png`, `gallery-lightbox-1440.png`, `amenities-dialog-1440.png`, `contact-validation-1440.png`, `map-loaded-1440.png`
