import Link from "next/link";
import { BreadcrumbJsonLd } from "@/components/system/breadcrumb-json-ld";
import { pageMetadata } from "@/lib/page-metadata";
import { AIRBNB_URL, PROPERTY } from "@/lib/site-data";

export const metadata = pageMetadata(
  "Website Terms",
  "Terms for using the independent Manishree Residency website. Official Airbnb listing and booking terms govern confirmed stays.",
  "/terms",
);

export default function TermsPage() {
  return (
    <main className="inner-page policy-page">
      <BreadcrumbJsonLd items={[{ name: "Home", path: "/" }, { name: "Website Terms", path: "/terms" }]} />
      <section className="policy-heading section-pad">
        <p className="eyebrow">A simple guide to this website</p>
        <h1>
          Website
          <br />
          <em>terms.</em>
        </h1>
        <p>Last updated 25 December 2026 · Draft requiring owner / legal review</p>
      </section>
      <article className="policy-copy section-pad">
        <div className="policy-alert">
          <strong>For the owner:</strong> Review and approve guest-facing legal, privacy and stay terms with qualified counsel before removing this notice for public launch.
        </div>

        <h2>Informational website, not a booking engine</h2>
        <p>
          {PROPERTY.name}’s website is an independent showcase that introduces the residence and supports stay enquiries. Submitting an enquiry does not hold dates or confirm a reservation. This website does not collect payments, guarantee availability or set nightly rates, and is not endorsed by Airbnb.
        </p>

        <h2>Third-party bookings & house rules</h2>
        <p>
          Confirmed reservations, live availability, final pricing, cancellation policies, check-in/out instructions, maximum occupancy and current house rules are governed solely by the official Airbnb listing.
        </p>

        <h2>Accuracy & manually verified facts</h2>
        <p>
          Ratings, amenities and property descriptions on this website are manually maintained snapshots referencing the live listing on {PROPERTY.listingVerifiedLabel}. Details may change; please confirm anything essential to your stay directly with the host before booking.
        </p>

        <h2>Photography & visual rights</h2>
        <p>
          Editorial lifestyle images explicitly labeled as AI-generated concepts are visual mood studies and do not depict actual property rooms. Licensed third-party destination and craft photography (from Wikimedia Commons under CC BY 2.5, CC BY-SA 3.0, CC BY-SA 4.0 and CC0 licenses) remains subject to its respective creator license and attribution. Original brand assets and property descriptions may not be copied without permission.
        </p>

        <h2>Acceptable use & external links</h2>
        <p>
          Please use this website lawfully and refrain from submitting false, harmful, abusive or automated enquiries. External links to Airbnb, Instagram and Google Maps lead to independently operated third-party services.
        </p>

        <h2>Questions about a stay?</h2>
        <p>
          Use the official Airbnb listing to confirm current booking terms for your travel dates.
        </p>
        <a className="text-link" href={AIRBNB_URL} target="_blank" rel="noopener noreferrer">
          Open Airbnb listing <span aria-hidden="true">↗</span>
        </a>
        <span className="policy-back">
          <Link href="/">Return to the residence <span aria-hidden="true">↗</span></Link>
        </span>
      </article>
    </main>
  );
}
