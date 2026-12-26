# 36 — Phase 08 Market & Component Reference Library

Every reference below was evaluated for storytelling principles, destination usability, licensing, and compatibility with Next.js 16 + React 19 + Tailwind v4 — with zero new npm dependencies added.

---

## 1. Market & Tourism References

| Reference URL | Category | Observed Principle Applied | Limitations |
| --- | --- | --- | --- |
| `https://www.aman.com/` / `sixsenses.com` / `rosewoodhotels.com` / `belmond.com` / `oneandonlyresorts.com` / `thehoxton.com` | Luxury storytelling | Calm editorial rhythm, restraint, asymmetric photo/copy spreads, understated CTAs | Adapted principles without proprietary layouts/assets |
| `https://www.tajhotels.com/` / `oberoihotels.com` / `sujanluxury.com` / `raasjodhpur.com` | Indian heritage | Authentic sense of place rooted in regional craft & hospitality (*mehmaan-nawaazi*) | Did not invent palatial heritage claims for a private bungalow |
| `https://www.airbnb.com/` / `saffronstays.com` / `stayvista.com` / `plumguide.com` | Rental destination guides | Neighbourhood privacy until booking, realistic itineraries, practical transit notes | Single-residence focus; no marketplace cards |
| `https://www.uptourism.gov.in/` / `https://www.upmetrorail.com/` / `https://lucknow.nic.in/` / `https://www.incredibleindia.gov.in/` | Official tourism & transit | Verified landmark histories (1784 Bara Imambara/Rumi Darwaza, 1838 Chota Imambara, 1857 Residency) and Red Line Metro stations | Did not freeze volatile ticket fees, hours, or travel times |
| `https://www.google.com/maps/` | Public maps | Keyless public search links (`?api=1&query=`) and click-to-load `output=embed` iframe | No private residence coordinates published |

---

## 2. Component Decisions

| Reference URL | Decision | Rationale |
| --- | --- | --- |
| `https://developers.google.com/maps/documentation/embed/get-started` / `urls/get-started` | **Adopted (click-to-load)** | Zero API key, zero npm bloat, zero external requests before opt-in, instant fallback links |
| `https://leafletjs.com/` / `https://maplibre.org/` | **Skipped** | Public OpenStreetMap tiles discourage commercial heavy production use without a paid/approved tile provider; adding mapping JS would bloat bundle unnecessarily |
| `https://ui.shadcn.com/docs/components/tabs` | **Native WAI-ARIA pattern** | Roving `tabIndex` + `ArrowLeft`/`ArrowRight`/`Home`/`End` filtering inside `DestinationExplorer` |
| `https://ui.aceternity.com/components/bento-grid` / `focus-cards` / `21st.dev` | **Adapted structurally** | Clean CSS editorial grid & subtle hover border/scale transitions (`app/phase08-pages.css`) |
| `https://motion.dev/` / `https://gsap.com/` | **Skipped** | Reused existing `ScrollReveal` + CSS tokens with `prefers-reduced-motion` |
