# 49 — Mobile & Tablet Implementation Summary

- **Compact Mobile (`320–375px`):** Added `@media (max-width: 359px)` compact `MobileBookingBar` rules (`padding-inline: 12px`, `gap: 8px`, `10.5px` button), verified `"Entire stay · 8 guests"` copy, `16px` mobile inputs preventing iOS Safari auto-zoom, and safe-area padding (`env(safe-area-inset-bottom)` / `env(safe-area-inset-top)`).
- **Standard & Large Mobile (`390–600px`):** Purpose-built single-column stacking, full-bleed `svh` hero (`clamp(600px, 88svh, 760px)`), horizontal-scrolling filter rails where appropriate, single-month `MobileBookingDrawer` (`max-h-[92svh]`), and `18×18px` consent checkbox.
- **Tablet (`768–1024px`):** Aligned sticky bar & `/the-stay` desktop card breakpoint strictly to `1023px`/`1024px` (`330px` aside at `1024–1120px`), balanced 5-column `PropertyHighlights` row at `1024px`, 2-column gallery cards at `768px`, and clean 1-row WAI-ARIA tabs on desktop.
- **Laptop & Large Desktop (`1280–2560px`):** Max container cap (`--container-max`) preserves editorial reading widths without over-stretching prose or breaking grid proportions.
