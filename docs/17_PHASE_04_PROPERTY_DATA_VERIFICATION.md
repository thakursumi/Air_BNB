# 17 — Phase 04 Property Data Verification Matrix

Every factual field rendered on `/the-stay` traces directly to either the **live official Airbnb listing** (inspected 25 December 2026) or the **official `@manishreeresidency` Instagram Highlights** (used for room naming only). Zero prices, bed dimensions, distances, reviews, or amenities were fabricated.

---

## 1. Verified Source Registry

| Field / Claim | Exact Value Displayed | Primary Source | Verification Status |
| --- | --- | --- | --- |
| Property Name | `Manishree Residency` | Airbnb + Instagram | Verified (25 Dec 2026) |
| Accommodation Type | Private ground-floor portion of a bungalow (entire stay) | Airbnb | Verified |
| Location (public only) | `Patrakar Puram, Gomti Nagar, Lucknow` | Airbnb | Verified *(IG reel discrepancy `"Vinay Khand"` flagged for owner)* |
| Bedrooms / Beds / Baths | `2 bedrooms` · `2 beds` · `2.5 bathrooms` (2 full + 1 WC) | Airbnb | Verified |
| Maximum Capacity | `8 guests` *(note: prompt mentioned 6 as old baseline; live Airbnb confirms 8 — kept live verified value)* | Airbnb | Verified (25 Dec 2026) |
| Rating & Review Count | `4.98 / 5` · `98 reviews` · `Top 5% of homes` · `Superhost` · `Instant Book` | Airbnb | Verified (25 Dec 2026) |
| Space Names | `The Sun Room`, `The Sky Room`, `The Lounge`, `The Kitchen`, `The Courtyard` | Instagram Highlights (`Sun Room`, `Sky Room`) + existing site | Verified naming *(cross-referenced to Airbnb `Bedroom 1`, `Bedroom 2`, `Living room`, `Full kitchen`, `Back garden`)* |
| Sleeping Setup | `Bedroom 1`: 1 double bed + 1 cot · `Bedroom 2`: 1 double bed + 1 cot · `Lounge`: 2 floor mattresses (widget) vs up to 4 extra beds (description) | Airbnb | **Verified + discrepancy honestly flagged** |
| Check-in / Check-out | After `2:00 pm` / Before `10:00 am` | Airbnb | Verified (25 Dec 2026) |
| Photo Tour Counts | `Living room`: 12 · `Bedroom 1`: 7 · `Bedroom 2`: 7 · `Full kitchen + kitchenette`: 12 · `Back garden + exteriors`: 9 *(total incl. baths/WC: 54)* | Airbnb Photo Tour | Verified (25 Dec 2026) |
| Amenities (11 groups) | Bathroom, Bedroom & Laundry, Entertainment & Family, Heating & Cooling, Internet & Workspace, Kitchen & Dining, Outdoor & Location, Parking & Facilities, Accessibility (11), Safety, Guest Services | Airbnb (71 listed amenities) | Verified (25 Dec 2026) |
| Chargeable / Upon-request Add-ons | Extra bed `₹1,000/night`, caretaker utensil cleaning `₹100/day`, driver bed + washroom `₹700/night`, green gas on actuals, taxi via Mr. Shailendra | Airbnb listing description | Verified (25 Dec 2026) |
| Unavailable Disclosures | Meals/refreshments not included; non-veg cooking not permitted in kitchen; **no carbon monoxide alarm** | Airbnb | Verified (25 Dec 2026) |
| Accessibility Features | 11 features (disabled parking, step-free entry `>32 in`, step-free BR1/BR2/Lounge/Kitchen/Bath1/WC, grab bars + step-free shower in Bath 1) | Airbnb | Verified (25 Dec 2026) |
| House Rules | No smoking/vaping, no pets, no parties/events/filming, quiet hours `10 pm–9 am`, ID proof (preferably Aadhaar both sides), no unauthorized visitors, HOA/checkout rules | Airbnb | Verified (25 Dec 2026) |
| Host Info | `Anushree` · Superhost · Homemaker · `11 months hosting` · `100%` response rate · `Responds within an hour` · Identity verified | Airbnb | Verified (25 Dec 2026) |

---

## 2. Missing Owner-Approved Assets & Confirmations (Still Blocked)
1. **All interior & exterior photographs** (54 real photos exist on Airbnb; zero owner-supplied originals in local repo):
   - Populate `photoSrc` in `STAY_SHOWCASE_SLOTS` and `SPACE_EDITORIAL_EXTENDED` inside `lib/site-data.ts`.
2. **Bed widths / dimensions** (e.g., Queen vs King for double beds) and **reconciliation of 2 floor mattresses vs 4 extra beds**.
3. **Exact door widths / turning clearances** for specific wheelchair users beyond Airbnb's `>32 in` entrance statement.
4. **Early check-in / late check-out** policy wording and confirmation of **current cancellation tier**.
5. **High-resolution logo** (SVG / transparent PNG ≥1024px) and **static PNG social share card** (`1200×630`).
