import Link from "next/link";
import { ArrowUpRight, Camera } from "lucide-react";
import { AIRBNB_URL, PROPERTY } from "@/lib/site-data";
import {
  AIRBNB_TOTAL_PHOTO_COUNT,
  MEDIA_ASSETS,
  getActualPropertyMedia,
} from "@/lib/media-library";

export function GalleryHero() {
  const actualCount = getActualPropertyMedia().length;
  const totalPublished = MEDIA_ASSETS.length;

  return (
    <section className="gal-hero" aria-labelledby="gallery-hero-title">
      <div className="home-shell gal-hero-inner">
        <div className="gal-hero-copy">
          <p className="home-eyebrow">
            Visual Journal · {PROPERTY.location}
          </p>
          <h1 id="gallery-hero-title" className="gal-hero-title">
            A closer look
            <br />
            <em>inside Manishree.</em>
          </h1>
          <p className="gal-hero-lead">
            {actualCount > 0
              ? `Browse ${actualCount} verified property photographs alongside editorial atmosphere and Lucknow destination studies.`
              : `Currently displaying ${totalPublished} clearly labeled editorial and licensed Lucknow records. Authorized original photographs of the rooms are pending supply — open the official Airbnb listing to inspect all ${AIRBNB_TOTAL_PHOTO_COUNT} real residence photos today.`}
          </p>
          <div className="gal-hero-meta">
            <span>
              <Camera size={14} strokeWidth={1.5} aria-hidden="true" />
              {totalPublished} local visual records ({actualCount} actual residence photos)
            </span>
            <span className="gal-hero-dot" aria-hidden="true">·</span>
            <span>{AIRBNB_TOTAL_PHOTO_COUNT} verified photos live on Airbnb</span>
          </div>
        </div>

        <div className="gal-hero-actions">
          <a
            href={AIRBNB_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-booking-cta="gallery-hero-airbnb"
            className="home-cta-dark gal-hero-btn"
          >
            <span>View {AIRBNB_TOTAL_PHOTO_COUNT} Airbnb Photos</span>
            <ArrowUpRight size={15} strokeWidth={1.6} aria-hidden="true" />
            <span className="sr-only"> (opens Airbnb in a new tab)</span>
          </a>
          <Link href="/the-stay" className="home-text-link">
            <span>Explore The Residence</span>
            <ArrowUpRight size={14} strokeWidth={1.6} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
