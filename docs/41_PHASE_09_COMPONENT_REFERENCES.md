# 41 — Phase 09 Market & Component References

| Reference URL | Category | Decision & Applied Principle |
| --- | --- | --- |
| `https://www.aman.com/` / `sixsenses.com` / `rosewoodhotels.com` / `oberoihotels.com` / `tajhotels.com` / `thehoxton.com` | Luxury hospitality | Restrained communication pathways, calm editorial typography, clear separation of enquiries vs bookings |
| `https://www.stayvista.com/contact-us` / `saffronstays.com` / `airbnb.com` | Rental enquiries | Explicit guest count/dates prefill, official Airbnb reservation channel preserved |
| `https://zod.dev/` | Validation | Strict server + client schema (`lib/enquiry.ts`, `z.object(...).strict()`) already installed (`3.25.76`) |
| `https://ui.shadcn.com/docs/components/accordion` / `radix-ui.com` | FAQs | Reused existing accessible `FAQAccordion` on `/contact#contact-faq` |
| `https://resend.com/docs` | Email provider | Maintained existing Resend HTTP API path (`RESEND_API_KEY`, `ENQUIRY_TO_EMAIL`, `ENQUIRY_FROM_EMAIL`, optional `ENQUIRY_SEND_ACK`) — zero new SDK bloat |
| `https://cheatsheetseries.owasp.org/` | Security | CSRF origin checks, strict schema, CRLF/XSS escaping, `16 KB` payload cap, honeypot, duplicate guard, zero-PII logging |
| `https://footer.design/` | Footer | Balanced 4-column editorial layout with zero fake awards, newsletter bloat, or unused social icons |
| `https://developers.cloudflare.com/turnstile/` / `hcaptcha.com` | Spam protection | Documented as optional future upgrade if spam exceeds honeypot + rate limiting (no unapproved paid/account keys added) |
| `https://sonner.emilkowal.ski/` / `react-hook-form.com` / `nodemailer.com` | Skipped | Inline `role="alert"` banners and shared `validateEnquiryPayload()` cover all form states without extra runtime JS |
