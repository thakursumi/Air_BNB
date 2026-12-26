import Link from "next/link";
import { ArrowUpRight, Award, MapPin, ShieldCheck, Star } from "lucide-react";
import { AIRBNB_URL, PROPERTY } from "@/lib/site-data";

export function StayHero() {
  return (
    <section className="stay-hero-v2" aria-labelledby="stay-page-title">
      <div className="home-shell stay-hero-v2-inner">
        <div className="stay-hero-v2-main">
          <p className="home-eyebrow flex flex-wrap items-center gap-x-2 gap-y-0.5">
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={12} strokeWidth={1.6} aria-hidden="true" />
              {PROPERTY.location}
            </span>
            <span className="hidden sm:inline" aria-hidden="true">·</span>
            <span>Complete Private Residence</span>
          </p>

          <h1 id="stay-page-title" className="stay-hero-v2-title">
            {PROPERTY.name} — <em>the whole home, yours.</em>
          </h1>

          <p className="stay-hero-v2-lead">
            The entire private ground-floor portion of a bungalow: two serene bedrooms, a generous lounge, modular kitchen, courtyard outlook and independent entrance.
          </p>

          <div className="stay-hero-v2-meta" aria-label="Verified residence summary">
            <span className="stay-meta-rating">
              <Star size={14} fill="currentColor" strokeWidth={1.2} aria-hidden="true" />
              <strong>{PROPERTY.rating.toFixed(2)}</strong>
              <span>({PROPERTY.reviewCount} reviews)</span>
            </span>
            <span className="stay-meta-dot" aria-hidden="true">·</span>
            <span>
              <Award size={14} strokeWidth={1.5} aria-hidden="true" className="inline mr-1 -mt-0.5" />
              {PROPERTY.guestFavouriteTopPercent} · Superhost
            </span>
            <span className="stay-meta-dot" aria-hidden="true">·</span>
            <span>
              <ShieldCheck size={14} strokeWidth={1.5} aria-hidden="true" className="inline mr-1 -mt-0.5" />
              Instant Book on Airbnb
            </span>
          </div>
        </div>

        <div className="stay-hero-v2-cta-col">
          <a
            href={AIRBNB_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-booking-cta="stay-hero-primary"
            className="home-cta-dark stay-hero-v2-btn"
          >
            <span>Book the Residence on Airbnb</span>
            <ArrowUpRight size={15} strokeWidth={1.6} aria-hidden="true" />
            <span className="sr-only"> (opens Airbnb in a new tab)</span>
          </a>
          <div className="stay-hero-v2-sublinks">
            <a
              href={AIRBNB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="home-text-link"
            >
              <span>View 54 real photos</span>
              <span aria-hidden="true">↗</span>
            </a>
            <Link href="/contact" className="home-text-link">
              <span>Ask the host</span>
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
