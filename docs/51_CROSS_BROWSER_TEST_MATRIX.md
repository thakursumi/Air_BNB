# 51 — Cross-Browser & Device Compatibility Matrix

*Honest reporting rule: Only Chromium desktop emulation was available in this environment. Do **not** treat unexecuted engines or real hardware as tested.*

| Engine / Environment | Status | Scope Verified |
| --- | --- | --- |
| **Chromium (Chrome MCP desktop emulation)** | **Tested — PASS** | `320×640`, `360×800`, `390×844`, `844×390` landscape, `768×1024`, `1024×768`, `1280×800`, `1440×900`, `1920×1080`, `2560×1440`; Grid, Flex, sticky, Dialog/Sheet/Popover, `react-day-picker`, lightbox, scroll lock, skip link, keyboard tabs, zero console/hydration errors |
| **Safari (macOS WebKit)** | **Not Tested** | Requires macOS Safari manual run (check `backdrop-filter`, `svh`, sticky subnav, `date` input) |
| **iOS Safari (real iPhone)** | **Not Tested** | Requires physical iPhone (check notch/home-indicator safe areas, virtual keyboard, pinch-to-zoom, no auto-zoom on `16px` inputs) |
| **Android Chrome (real device)** | **Not Tested** | Requires physical Android phone (check dynamic URL bar resizing, touch scrolling, drawer swipe) |
| **Firefox (Gecko)** | **Not Tested** | Requires Firefox manual check (check `scrollbar-width`, focus rings, `svh` height) |
| **Microsoft Edge (Chromium)** | **Not Tested** | Expected near-parity with Chromium; manual verification recommended before launch |

## Progressive-Enhancement Notes
- All `target="_blank"` anchors function safely; Phase 11 will standardize legacy `rel="noreferrer"` → `rel="noopener noreferrer"`.
- `env(safe-area-inset-*)` and `svh` fall back gracefully in modern engines.
- Zero CSS masks or experimental Houdini properties required for core navigation or booking.
