import Link from "next/link";
import { ArrowUpRight, Bolt, ShieldCheck, Sparkles, Zap } from "lucide-react";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { PROPERTY } from "@/lib/site-data";

const ASSURANCES = [
  { icon: ShieldCheck, label: "Single-level privacy", detail: "Independent ground-floor bungalow portion" },
  { icon: Zap, label: "24/7 power backup", detail: "Solar-assisted everyday reliability" },
  { icon: Bolt, label: "EV & e-bike charging", detail: "Free on-premises parking for one car" },
  { icon: Sparkles, label: "Instant Book", detail: "Confirmed immediately on Airbnb" },
] as const;

export function HomeIntro() {
  return (
    <section className="home-intro" id="welcome" aria-labelledby="intro-title">
      <div className="home-shell home-intro-grid">
        <ScrollReveal className="home-intro-media">
          <figure className="home-intro-figure">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/home/welcome-arrival.webp"
              srcSet="/images/thumbs/welcome-arrival.webp 480w, /images/home/welcome-arrival.webp 864w"
              alt="Editorial concept of a teak console table with handmade ceramic vase of mogra jasmine, folded handloom cloth and brass dish in morning sunlight."
              width={864}
              height={1152}
              sizes="(max-width: 900px) 92vw, 38vw"
              loading="lazy"
              decoding="async"
              className="home-intro-img"
            />
            <figcaption className="home-media-caption">
              <strong>A quiet arrival ritual</strong>
              <span>Editorial welcome mood · AI-generated · not a residence photo</span>
            </figcaption>
          </figure>
        </ScrollReveal>

        <ScrollReveal className="home-intro-copy" delay={80}>
          <p className="home-eyebrow">Welcome to {PROPERTY.name}</p>
          <h2 id="intro-title" className="home-heading">
            The warmth of a real home.
            <br />
            <em>The calm of a private retreat.</em>
          </h2>
          <p className="home-lead">
            Set on the ground floor of a quiet family bungalow in Patrakar Puram, Gomti Nagar, Manishree Residency gives your group exclusive space to unpack, cook, gather and rest — never shared with strangers, never fragmented into hotel rooms.
          </p>

          <ul className="home-assurances" aria-label="Residence assurances">
            {ASSURANCES.map(({ icon: Icon, label, detail }) => (
              <li key={label} className="home-assurance-item">
                <span className="home-assurance-icon" aria-hidden="true">
                  <Icon size={17} strokeWidth={1.4} />
                </span>
                <div>
                  <strong>{label}</strong>
                  <p>{detail}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="home-inline-actions">
            <Link href="/the-stay" className="home-cta-dark">
              <span>Explore The Residence</span>
              <ArrowUpRight size={15} strokeWidth={1.6} aria-hidden="true" />
            </Link>
            <Link href="/our-story" className="home-text-link">
              <span>Our hospitality story</span>
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
