# 20 — Phase 05 Component & Market References

Every gallery, lightbox, carousel, masonry, and virtual-tour reference evaluated for Phase 05 is catalogued below with exact URL, licensing/compatibility notes, and selection rationale. **Zero new runtime npm dependencies** were added — avoiding peer-dependency risk, `package-lock.json` churn, and extra bundle weight while delivering full PhotoSwipe-grade interaction UX in native React 19.

---

## 1. Market & Visual Benchmarks

| Brand / Showcase | Exact URL | Observed Principle | Applied in Phase 05 |
| --- | --- | --- | --- |
| Aman | https://www.aman.com/ | Calm unhurried photography pacing, minimal framing, sharp `0px` edges | `GalleryHero`, `GalleryExperience` grid |
| Six Senses / Rosewood / One&Only / Belmond / Oberoi | https://www.sixsenses.com/en/ · https://www.rosewoodhotels.com/ · https://www.oneandonlyresorts.com/ · https://www.belmond.com/ · https://www.oberoihotels.com/ | Fullscreen photography priority, clear captions, zero clutter over hero imagery | Clean corner expand icon + bottom-weighted caption scrim |
| Official Airbnb Photo Tour | https://www.airbnb.co.in/rooms/1590674098743485986 | Space-by-space categorized tour (`54` photos across 11 groups) | 7-stop `PropertyPhotoTour` mirroring exact live counts |
| StayVista / SaffronStays / Plum Guide | https://www.stayvista.com/ · https://www.saffronstays.com/ · https://www.plumguide.com/ | Editorial captions that explain context honestly rather than anonymous photo dumps | `gal-lb-caption` title + honesty/attribution + source/license links |
| Awwwards / Godly / Codrops / SiteInspire | https://www.awwwards.com/websites/hotels-restaurants/ · https://godly.website/ · https://tympanus.net/codrops/ · https://www.siteinspire.com/ | Asymmetric 12-col visual rhythm, crisp hover scale, dark fullscreen viewing stage | `7+5` / `4+4+4` / `12` masonry rhythm + dark `#140E0C` lightbox stage |

---

## 2. Component Library Evaluation & Selection

| Component / Library | Exact URL | Decision | Rationale / Limitations |
| --- | --- | --- | --- |
| **PhotoSwipe** | https://photoswipe.com/ · https://photoswipe.com/getting-started/ | **Pattern adopted** (native React 19 implementation) | PhotoSwipe (~16.5 KB gz, MIT) is the gold-standard zoom/pinch UX. We implemented the same core behaviors (pinch-to-zoom, pan, double-tap, wheel zoom, swipe, keyboard nav, preload, fullscreen, thumbnails, focus trap, scroll lock, error retry) directly inside `GalleryLightbox` without adding an imperative wrapper or extra package. Revisit PhotoSwipe only if 40+ ultra-high-res photos need dynamic canvas zoom. |
| **Yet Another React Lightbox** | https://yet-another-react-lightbox.com/ | Evaluated — skipped | Good React library (MIT), adds ~18+ KB plus plugins (`Zoom`, `Thumbnails`, `Fullscreen`, `Captions`). Unnecessary overhead given `GalleryLightbox` covers all requirements natively. |
| **LightGallery** | https://www.lightgalleryjs.com/demos/ | Evaluated — skipped | **GPLv3 / commercial license required** — avoid license conflict for commercial hospitality client site. |
| **Aceternity Layout Grid / Focus Cards / Bento Grid / Parallax / Apple Cards Carousel** | https://ui.aceternity.com/components/layout-grid · https://ui.aceternity.com/components/focus-cards · https://ui.aceternity.com/components/bento-grid | **Layout principles adapted in pure CSS** | Zero Framer Motion bloat; crisp `12-col` asymmetrical layout (`7+5`, `4+4+4`, `12`) handles portrait + panorama ratios naturally without clipping distortion. |
| **Masonry.js** | https://masonry.desandro.com/ | Evaluated — skipped | Legacy imperative DOM positioning causes CLS on resize/lazy load; CSS Grid delivers predictable zero-CLS rows. |
| **Embla / SwiperJS / Keen Slider** | https://www.embla-carousel.com/examples/ · https://swiperjs.com/demos · https://keen-slider.io/ | **Embla already active on `/the-stay`** | Skipped SwiperJS & Keen Slider to prevent duplicate carousel libraries. |
| **Radix Dialog / Sheet / Tabs** | https://ui.shadcn.com/docs/components/dialog · https://www.radix-ui.com/primitives/docs/components/dialog | Active in Phases 01–04; ARIA group/dialog patterns applied in Phase 05 | `GalleryLightbox` implements full `role="dialog"`, `aria-modal="true"`, Tab focus trap, Escape, and trigger focus return at `z-[var(--z-modal)]`. |
| **Pannellum / Photo Sphere Viewer / Marzipano** | https://pannellum.org/ · https://photo-sphere-viewer.js.org/ · https://marzipano.net/ | **Adapter prepared (`VirtualTourSlot`)** | **Zero 360° panoramas exist yet** — do NOT install heavy WebGL libraries or expose fake tour UI. Recommend **Pannellum** (MIT, ~20 KB) or **Photo Sphere Viewer** (MIT) once owner supplies equirectangular JPEG/WebP (`2:1`, ≥4096×2048). |
