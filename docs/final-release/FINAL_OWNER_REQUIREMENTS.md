# Final Owner Requirements & Launch Blocker Checklist — Manishree Residency

**Audit Date:** 26 December 2026  
**Purpose:** Single actionable checklist distinguishing engineering work (**completed**) from owner decisions, assets, credentials, and legal approvals (**required before commercial public launch**).

---

## A. Mandatory Launch Blockers (Must Complete Before Go-Live)

| # | Requirement | Issue ID | Type | Current State | Exact Action Needed |
| --- | --- | :---: | :---: | :---: | --- |
| 1 | **Approved Real Residence Photographs** | `ISS-001` | Owner Asset | `0` local `actual-property` photos (`54` on Airbnb) | Supply high-res originals (or written reuse sign-off for the Airbnb photos) organized across Entrance, Sun Room, Sky Room, Lounge, Kitchen, Bathrooms, Courtyard |
| 2 | **Official Public Phone / Area Reconciliation** | `ISS-006` | Owner Approval | Instagram shows `3` phones + `"Vinay Khand"` vs `"Patrakar Puram"` | Confirm one official business phone/WhatsApp (or keep omitted) & update Instagram bio/reels to match Patrakar Puram, Gomti Nagar |
| 3 | **Production Resend Email Credentials** | `ISS-016` | External Integration | Unset → API returns honest `503` | Create Resend account, verify sender domain DNS (SPF/DKIM), set `RESEND_API_KEY`, `ENQUIRY_TO_EMAIL`, `ENQUIRY_FROM_EMAIL` in Vercel |
| 4 | **Legal / Privacy (DPDP Act) & Terms Sign-Off** | `ISS-028` | Owner / Legal | Draft banner `"For the owner:"` visible on `/terms` | Have qualified counsel review `/privacy` & `/terms`, then remove draft notice banner |
| 5 | **Deploy Verified Build to Live Vercel** | `ISS-014` / Live | Release Action | `airbnb-lime-one.vercel.app` still serves pre-Phase-01 build | Approve release PR & merge to Vercel Production (`FINAL_DEPLOYMENT_GUIDE.md`) |

## B. Strongly Recommended Pre-Launch Enhancements

| # | Requirement | Issue ID | Notes |
| --- | --- | :---: | --- |
| 6 | **High-Resolution Logo Master** | `ISS-007` | Replace `100×100` `manishree-logo.png` with vector SVG or `≥1024×1024` transparent PNG (also improves `Organization.logo` eligibility) |
| 7 | **Airbnb Listing Polish** | `ISS-018` | Replace duplicate sofa angles in top-5 collage; clarify `2` floor mattresses vs `4` extra beds; add `Sun Room` & `Sky Room` captions |
| 8 | **Approved Guest Testimonials** | `ISS-029` | Supply written reuse approval + exact verbatim quotes to populate `APPROVED_TESTIMONIALS` in `lib/trust.ts` |
| 9 | **Approved Host Portrait (Optional)** | `ISS-029` | Supply real authorized photo of Anushree (`A` monogram displays cleanly until then — never AI-generated) |
| 10 | **Exact Bed Widths / Wi-Fi Speed** | `ISS-029` | Confirm bed dimensions (queen/king/double) & optional verified Wi-Fi speed test |
| 11 | **Custom Domain** | `ISS-015` | Purchase/assign domain (optional) and set `NEXT_PUBLIC_SITE_URL` in Vercel |
| 12 | **Safety Hospitality Note** | `docs/02` | Consider installing a Carbon Monoxide alarm (listed unavailable on Airbnb) |
| 13 | **Optional Free Analytics** | Config | Enable Vercel Web Analytics / Speed Insights in dashboard if desired (update `/privacy` accordingly) |
