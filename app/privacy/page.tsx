import Link from "next/link";
import { BreadcrumbJsonLd } from "@/components/system/breadcrumb-json-ld";
import { pageMetadata } from "@/lib/page-metadata";
import { AIRBNB_URL, PROPERTY } from "@/lib/site-data";

export const metadata = pageMetadata(
  "Privacy Policy",
  "How the Manishree Residency website handles enquiry submissions, browser session storage, optional map embeds and external links.",
  "/privacy",
);

export default function PrivacyPage() {
  return (
    <main className="inner-page policy-page">
      <BreadcrumbJsonLd items={[{ name: "Home", path: "/" }, { name: "Privacy Policy", path: "/privacy" }]} />
      <section className="policy-heading section-pad">
        <p className="eyebrow">The details, handled with care</p>
        <h1>
          Privacy
          <br />
          <em>information.</em>
        </h1>
        <p>Last updated 25 December 2026 · Draft requiring owner / legal review (e.g. DPDP Act)</p>
      </section>
      <article className="policy-copy section-pad">
        <p>
          This website introduces {PROPERTY.name} in {PROPERTY.location}. It does not take payments, confirm reservations or display live booking availability. Airbnb handles bookings, payments and its own platform data processing.
        </p>

        <h2>Information you choose to submit</h2>
        <p>
          The enquiry form collects your name, email address, contact number, enquiry topic, guest count, optional stay dates and optional message, along with explicit privacy consent. Do not submit payment card numbers, identity documents or sensitive personal data through this form.
        </p>

        <h2>How enquiries are processed & delivered</h2>
        <p>
          Submissions are validated server-side with payload-size, origin, honeypot, duplicate-submission and best-effort per-instance rate-limit checks. This website does <strong>not</strong> store enquiries in a database. When email delivery credentials are configured by the owner, the message is forwarded through Resend to the owner’s configured email inbox; Resend may process and retain delivery logs under its own terms. When email delivery is not configured, the form reports this honestly and directs you to Airbnb instead.
        </p>

        <h2>Browser session storage & analytics</h2>
        <p>
          This website does not set advertising cookies or load third-party analytics trackers by default. To keep your selected planning dates and guest count synchronized across pages, the browser stores that non-personal draft strictly inside <code>sessionStorage</code> (<code>mr-booking-draft-v1</code>), which clears automatically when you close your tab. Local zero-PII custom events (<code>manishree:booking</code>) remain inside your browser unless the owner later attaches an approved analytics provider.
        </p>

        <h2>Interactive map & external links</h2>
        <p>
          On Explore Lucknow, the interactive Google Map is click-to-load: no requests are sent to Google until you choose to load the map or open a directions link. External links to Airbnb, Instagram and Google Maps open third-party services governed by their own privacy notices.
        </p>

        <h2>Privacy questions & review notice</h2>
        <p>
          For booking or personal-data enquiries, contact the host via the{" "}
          <a href={AIRBNB_URL} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
            official Airbnb listing
          </a>
          . Please avoid sending sensitive details over public social media.
        </p>
        <span className="policy-back">
          <Link href="/contact">Return to Contact <span aria-hidden="true">↗</span></Link>
        </span>
      </article>
    </main>
  );
}
