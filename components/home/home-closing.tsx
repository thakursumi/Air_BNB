import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { AIRBNB_URL, PROPERTY } from "@/lib/site-data";

export function HomeClosing() {
  return (
    <section className="home-closing" aria-labelledby="closing-title">
      <Image
        src="/images/hero/closing-banner.webp"
        alt="Editorial evening mood of a pierced brass lantern glowing against warm terracotta limewash plaster."
        fill
        sizes="100vw"
        loading="lazy"
        unoptimized
        className="home-closing-bg"
      />
      <div className="home-closing-glow" aria-hidden="true" />
      <div className="home-shell home-closing-inner">
        <ScrollReveal className="home-closing-frame">
          <p className="home-eyebrow is-light">Reserve your dates</p>
          <h2 id="closing-title" className="home-closing-title">
            Your private home in Lucknow
            <br />
            <em>is ready when you are.</em>
          </h2>
          <p className="home-closing-copy">
            Check live availability, nightly pricing and Instant Book confirmation directly on the official Airbnb listing for {PROPERTY.name}.
          </p>
          <div className="home-closing-actions">
            <a
              href={AIRBNB_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-booking-cta="closing-primary"
              className="home-cta-light"
            >
              <span>Book Your Stay on Airbnb</span>
              <ArrowUpRight size={16} strokeWidth={1.6} aria-hidden="true" />
              <span className="sr-only"> (opens Airbnb in a new tab)</span>
            </a>
            <Link href="/contact" className="home-cta-outline-light">
              <span>Send an Enquiry</span>
            </Link>
          </div>
          <p className="home-closing-meta">
            {PROPERTY.checkInTime} · {PROPERTY.checkOutTime} · Entire ground-floor residence · Up to {PROPERTY.maximumGuests} guests
          </p>
          <p className="home-closing-credit">
            Background mood image: AI-generated evening lantern concept · not a property photograph
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
