import { Accessibility, ArrowUpRight, Lock, MapPin } from "lucide-react";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import {
  ACCESSIBILITY_HIGHLIGHTS,
  CONNECTIVITY_HIGHLIGHTS,
  GOOGLE_MAPS_SEARCH,
  PROPERTY,
} from "@/lib/site-data";

export function HomeLocation() {
  return (
    <section
      className="home-location"
      id="location"
      aria-labelledby="location-title"
    >
      <div className="home-shell home-location-grid">
        <ScrollReveal className="home-location-copy">
          <p className="home-eyebrow">Location & accessibility</p>
          <h2 id="location-title" className="home-heading">
            Patrakar Puram,
            <br />
            <em>Gomti Nagar.</em>
          </h2>
          <p className="home-lead">
            Positioned in a calm, well-connected pocket of Gomti Nagar. For host and guest privacy, the exact street address is shared exclusively by Airbnb after booking confirmation.
          </p>

          <ul className="home-bullet-list">
            {CONNECTIVITY_HIGHLIGHTS.map((item) => (
              <li key={item}>
                <MapPin size={15} strokeWidth={1.5} aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <a
            href={GOOGLE_MAPS_SEARCH}
            target="_blank"
            rel="noopener noreferrer"
            className="home-cta-dark"
          >
            <span>Explore Gomti Nagar on Google Maps</span>
            <ArrowUpRight size={15} strokeWidth={1.6} aria-hidden="true" />
            <span className="sr-only"> (opens Google Maps in a new tab)</span>
          </a>
        </ScrollReveal>

        <ScrollReveal className="home-location-panel" delay={90}>
          <div className="location-privacy-card">
            <div className="location-privacy-head">
              <span className="location-privacy-kicker">
                <Lock size={13} strokeWidth={1.6} aria-hidden="true" />
                <span>Approximate area only</span>
              </span>
              <strong>{PROPERTY.location}</strong>
              <p>
                This is a public neighbourhood summary, not turn-by-turn navigation to the residence gate.
              </p>
            </div>

            <div className="location-access-block">
              <div className="location-access-title">
                <Accessibility size={16} strokeWidth={1.5} aria-hidden="true" />
                <h3>Step-free & accessibility notes</h3>
              </div>
              <ul>
                {ACCESSIBILITY_HIGHLIGHTS.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <small>
                Host-provided features reviewed by Airbnb. Confirm specific mobility needs directly before booking.
              </small>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
