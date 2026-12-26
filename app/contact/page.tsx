import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Camera, MapPin } from "lucide-react";
import { IllustrativeFigure } from "@/components/illustrative-figure";
import { EnquiryForm } from "@/components/enquiry-form";
import { FAQAccordion } from "@/components/faq-accordion";
import {
  PUBLIC_NEIGHBOURHOOD_ANCHOR,
  getGoogleMapsSearchUrl,
} from "@/lib/destinations";
import { BreadcrumbJsonLd } from "@/components/system/breadcrumb-json-ld";
import { pageMetadata } from "@/lib/page-metadata";
import { AIRBNB_URL, INSTAGRAM_URL, PROPERTY } from "@/lib/site-data";
import { HOST_PROFILE } from "@/lib/trust";

export const metadata = pageMetadata(
  "Contact & Enquiries",
  "Ask a question about staying at Manishree Residency in Patrakar Puram, Gomti Nagar, Lucknow. Bookings, live availability and policies are handled on Airbnb.",
  "/contact",
);

export default function ContactPage() {
  return (
    <main className="inner-page contact-page">
      <BreadcrumbJsonLd items={[{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }]} />
      {/* 1. Refined Contact Hero */}
      <section className="contact-hero-v2 section-pad">
        <div className="contact-hero-v2-grid">
          <div className="contact-heading-v2">
            <p className="eyebrow">A warm welcome begins here</p>
            <h1>
              A warm welcome
              <br />
              <em>starts with a conversation.</em>
            </h1>
            <p>
              Ask about the residence, mobility access, longer visits or arrival notes — or check live dates directly on Airbnb.
            </p>
          </div>
          <figure className="contact-hero-figure">
            <div className="contact-hero-frame">
              <Image
                src="/images/lifestyle/travel-journal.webp"
                alt="Editorial flat lay of an open blank linen journal, cup of tea, brass bookmark and jasmine flowers."
                fill
                sizes="(max-width: 900px) 100vw, 40vw"
                priority
                unoptimized
                className="object-cover"
              />
            </div>
            <figcaption>
              Editorial correspondence mood · AI-generated · not a property photograph
            </figcaption>
          </figure>
        </div>
      </section>

      {/* 2. Clear Communication Pathways (ISS-033 icon consistency fixed) */}
      <section className="contact-options section-pad" aria-label="Communication options">
        <div className="contact-option">
          <span className="contact-option-mark" aria-hidden="true">
            <ArrowUpRight size={20} strokeWidth={1.4} />
          </span>
          <p className="eyebrow">Reserve your stay</p>
          <h2>Book through Airbnb.</h2>
          <p>
            Live availability, nightly pricing, instant booking and final house rules are managed exclusively on the official listing.
          </p>
          <a
            className="text-link"
            href={AIRBNB_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-booking-cta="contact-pathway-airbnb"
          >
            Open the Airbnb listing <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div className="contact-option">
          <span className="contact-option-mark" aria-hidden="true">
            <MapPin size={19} strokeWidth={1.4} />
          </span>
          <p className="eyebrow">The neighbourhood</p>
          <h2>{PROPERTY.location}</h2>
          <p>
            Public area reference only. Exact street address and gate directions are shared by Airbnb after booking confirmation.
          </p>
          <a
            className="text-link"
            href={getGoogleMapsSearchUrl(PUBLIC_NEIGHBOURHOOD_ANCHOR.mapQuery)}
            target="_blank"
            rel="noopener noreferrer"
          >
            Open area on Google Maps <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div className="contact-option">
          <span className="contact-option-mark" aria-hidden="true">
            <Camera size={19} strokeWidth={1.4} />
          </span>
          <p className="eyebrow">Follow the house</p>
          <h2>Manishree, in moments.</h2>
          <p>
            Explore room glimpses and updates on the official Instagram account. Avoid sharing private booking details publicly.
          </p>
          <a
            className="text-link"
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            Visit Instagram <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>

      {/* 3. Enquiry Form + Aside */}
      <section className="contact-form-section section-pad">
        <div className="contact-form-aside">
          <p className="eyebrow">Your stay, your questions</p>
          <h2>
            Tell us what
            <br />
            <em>you have in mind.</em>
          </h2>
          <p>
            Hosted by <strong>{HOST_PROFILE.name}</strong> ({HOST_PROFILE.role}). Enquiries are validated securely on the server and forwarded via email when configured — never stored in a website database.
          </p>
          <p className="contact-meta-note">
            Direct phone and WhatsApp contact numbers are intentionally omitted here until one official business number is confirmed by the property owner.
          </p>
          <span className="contact-aside-rule" />
          <span className="contact-aside-note">
            Up to {PROPERTY.maximumGuests} guests · entire private residence
          </span>
          <IllustrativeFigure
            className="contact-editorial-photo"
            src="/images/hero/morning-chai.webp"
            alt="Illustrative still life of chai, jasmine flowers and soft ivory linen in morning light."
            title="A warm welcome, in spirit"
            note="AI-generated still life · not a property photograph"
            width={1122}
            height={1402}
          />
        </div>
        <EnquiryForm />
      </section>

      {/* 4. Neighbourhood Guide Shortcut */}
      <section className="section-pad py-0">
        <div className="contact-location-strip">
          <div>
            <p className="eyebrow">Explore the area</p>
            <p>
              Planning your visit around {PROPERTY.location}? Browse verified parks, landmarks, markets and transit links with our privacy-safe neighbourhood map.
            </p>
          </div>
          <Link href="/explore-lucknow#neighbourhood-map" className="home-cta-dark">
            <span>Open Lucknow Guide</span>
            <ArrowUpRight size={15} strokeWidth={1.6} aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* 5. FAQs */}
      <section id="contact-faq" className="contact-faq section-pad scroll-mt-24">
        <div>
          <p className="eyebrow">A few quick answers</p>
          <h2>
            Good to know
            <br />
            <em>before you write.</em>
          </h2>
          <a
            className="text-link"
            href={AIRBNB_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-booking-cta="contact-faq-airbnb"
          >
            See live listing details <span aria-hidden="true">↗</span>
          </a>
        </div>
        <FAQAccordion />
      </section>

      {/* 6. Final Reservation CTA */}
      <section className="contact-book has-bg">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/hero/closing-banner.webp"
          alt="Editorial evening mood of a pierced brass lantern glowing against warm terracotta limewash plaster."
          width={1344}
          height={756}
          loading="lazy"
          className="home-closing-bg"
        />
        <div className="home-closing-glow" aria-hidden="true" />
        <div className="contact-book-inner">
          <p className="eyebrow is-light-eyebrow">Ready when you are</p>
          <h2>
            Make a little room
            <br />
            <em>for Lucknow.</em>
          </h2>
          <a
            className="button button-light"
            href={AIRBNB_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-booking-cta="contact-closing-airbnb"
          >
            Check availability on Airbnb <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
          </a>
          <p className="contact-book-note">
            Background mood image: AI-generated evening lantern concept · not a property photograph
          </p>
        </div>
      </section>
    </main>
  );
}
