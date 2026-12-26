import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import {
  PUBLIC_NEIGHBOURHOOD_ANCHOR,
  getGoogleMapsSearchUrl,
} from "@/lib/destinations";
import { AIRBNB_URL, INSTAGRAM_URL, PROPERTY } from "@/lib/site-data";

export function SiteFooter() {
  return (
    <footer className="site-footer luxury-footer">
      <div className="footer-top">
        <div className="footer-brand-block">
          <Link href="/" className="luxury-footer-brand" aria-label={`${PROPERTY.name} home`}>
            <span className="luxury-footer-mark">
              <Image
                src="/images/brand/manishree-logo.png"
                alt=""
                width={100}
                height={100}
                unoptimized
                className="h-full w-full rounded-full object-cover"
              />
            </span>
            <span className="luxury-footer-wordmark">
              <strong>Manishree</strong>
              <small>Residency · Lucknow</small>
            </span>
          </Link>
          <p>
            A quieter kind of luxury, shaped around the warmth of a private ground-floor home in Gomti Nagar.
          </p>
          <small className="footer-independent-note">
            Independent property website. Confirmed reservations, availability and payments are handled on Airbnb.
          </small>
        </div>

        <div className="footer-column">
          <p className="footer-label">Discover</p>
          <Link href="/the-stay">The Stay</Link>
          <Link href="/the-stay#spaces">Our Spaces</Link>
          <Link href="/gallery">Gallery</Link>
          <Link href="/our-story">Our Story</Link>
          <Link href="/explore-lucknow">Explore Lucknow</Link>
        </div>

        <div className="footer-column">
          <p className="footer-label">Plan your stay</p>
          <a
            href={AIRBNB_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-booking-cta="footer-airbnb"
          >
            Book on Airbnb{" "}
            <ArrowUpRight size={12} strokeWidth={1.6} aria-hidden="true" className="inline" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <Link href="/contact">Contact & Enquiries</Link>
          <Link href="/contact#contact-faq">FAQs</Link>
          <Link href="/the-stay#house-rules">House Rules</Link>
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
            Instagram{" "}
            <ArrowUpRight size={12} strokeWidth={1.6} aria-hidden="true" className="inline" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>

        <div className="footer-column footer-location">
          <p className="footer-label">Location</p>
          <span>{PROPERTY.location}</span>
          <span>Exact street address is shared by Airbnb after booking.</span>
          <a
            href={getGoogleMapsSearchUrl(PUBLIC_NEIGHBOURHOOD_ANCHOR.mapQuery)}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-location-link"
          >
            <span>Public area on Google Maps</span>
            <ArrowUpRight size={12} strokeWidth={1.6} aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} {PROPERTY.name}</span>
        <span className="footer-endline">Made for the moments that matter.</span>
        <div>
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/terms">Website Terms</Link>
        </div>
      </div>
    </footer>
  );
}
