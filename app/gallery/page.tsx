import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { GalleryExperience } from "@/components/gallery/gallery-experience";
import { GalleryHero } from "@/components/gallery/gallery-hero";
import { BreadcrumbJsonLd } from "@/components/system/breadcrumb-json-ld";
import { pageMetadata } from "@/lib/page-metadata";
import { AIRBNB_URL, PROPERTY } from "@/lib/site-data";
import { AIRBNB_TOTAL_PHOTO_COUNT } from "@/lib/media-library";

export const metadata = pageMetadata(
  "Gallery",
  `Explore Manishree Residency's editorial visual journal, space-by-space photo tour (${AIRBNB_TOTAL_PHOTO_COUNT} verified photos on Airbnb), and licensed Lucknow landmark photography.`,
  "/gallery",
);

export default function GalleryPage() {
  return (
    <main className="inner-page gal-page">
      <BreadcrumbJsonLd items={[{ name: "Home", path: "/" }, { name: "Gallery", path: "/gallery" }]} />
      <GalleryHero />
      <GalleryExperience />

      <section className="gal-closing" aria-labelledby="gallery-closing-title">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/hero/closing-banner.webp"
          alt="Editorial evening mood of a brass lantern against warm terracotta plaster."
          width={1344}
          height={756}
          loading="lazy"
          className="home-closing-bg"
        />
        <div className="home-closing-glow" aria-hidden="true" />
        <div className="home-shell gal-closing-inner">
          <div className="gal-closing-frame">
            <p className="home-eyebrow is-light">Reserve the entire home</p>
            <h2 id="gallery-closing-title" className="home-closing-title">
              Ready to see {PROPERTY.name}
              <br />
              <em>in person?</em>
            </h2>
            <p className="home-closing-copy">
              Browse all {AIRBNB_TOTAL_PHOTO_COUNT} current residence photographs, live availability and Instant Book terms directly on the official Airbnb listing.
            </p>
            <div className="home-closing-actions">
              <a
                href={AIRBNB_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-booking-cta="gallery-closing-airbnb"
                className="home-cta-light"
              >
                <span>Book Your Stay on Airbnb</span>
                <ArrowUpRight size={16} strokeWidth={1.6} aria-hidden="true" />
                <span className="sr-only"> (opens Airbnb in a new tab)</span>
              </a>
              <Link href="/the-stay" className="home-cta-outline-light">
                <span>Explore The Residence</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
