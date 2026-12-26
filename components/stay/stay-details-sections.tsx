import Link from "next/link";
import Image from "next/image";
import {
  Accessibility,
  ArrowUpRight,
  Award,
  Bath,
  BedDouble,
  Briefcase,
  CalendarDays,
  Check,
  Compass,
  KeyRound,
  Lock,
  MapPin,
  ShieldCheck,
  Sofa,
  Star,
  Users,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HOST_PROFILE, TRUST_RATING } from "@/lib/trust";
import {
  ACCESSIBILITY_HIGHLIGHTS,
  AIRBNB_URL,
  FAQS,
  GUEST_ACCESS_ITEMS,
  HOUSE_RULES_VERIFIED,
  PROPERTY,
  RULES_TO_CONFIRM,
  SLEEPING_ARRANGEMENTS,
  SPACE_EDITORIAL_EXTENDED,
} from "@/lib/site-data";

export function StayOverviewSection() {
  const highlights = [
    { icon: KeyRound, label: "Entire ground floor", detail: "Private bungalow portion" },
    { icon: BedDouble, label: `${PROPERTY.bedrooms} bedrooms`, detail: "Booked together" },
    { icon: Users, label: `Up to ${PROPERTY.maximumGuests} guests`, detail: "2 beds + extra bedding" },
    { icon: Bath, label: `${PROPERTY.bathrooms} bathrooms`, detail: "2 full + 1 WC" },
    { icon: MapPin, label: PROPERTY.neighborhood, detail: "Patrakar Puram area" },
  ] as const;

  const suitability = [
    { icon: Users, label: "Family stays" },
    { icon: Briefcase, label: "Business travel" },
    { icon: Compass, label: "Leisure travellers" },
    { icon: CalendarDays, label: "Longer visits (28+ days)" },
  ] as const;

  return (
    <section id="overview" className="stay-section" aria-labelledby="stay-overview-title">
      <p className="home-eyebrow">About the residence</p>
      <h2 id="stay-overview-title" className="stay-section-heading">
        One complete stay. <em>Never shared.</em>
      </h2>
      <p className="stay-section-lead">
        Manishree Residency is the entire private ground-floor guest portion of a family bungalow in Patrakar Puram, Gomti Nagar. You reserve the whole residence together — The Sun Room and The Sky Room are named bedrooms inside that single booking, never independent hotel rooms or separate calendars.
      </p>

      <ul className="stay-inline-highlights" aria-label="Key residence facts">
        {highlights.map(({ icon: Icon, label, detail }) => (
          <li key={label}>
            <Icon size={17} strokeWidth={1.35} aria-hidden="true" />
            <div>
              <strong>{label}</strong>
              <span>{detail}</span>
            </div>
          </li>
        ))}
      </ul>

      <div className="stay-access-block">
        <h3 className="stay-subsection-title">Guest access & privacy</h3>
        <div className="stay-access-grid">
          {GUEST_ACCESS_ITEMS.map((item) => (
            <div key={item.title} className="stay-access-item">
              {item.kind === "note" ? (
                <Lock size={16} strokeWidth={1.5} aria-hidden="true" />
              ) : (
                <ShieldCheck size={16} strokeWidth={1.5} aria-hidden="true" />
              )}
              <div>
                <strong>{item.title}</strong>
                <p>{item.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="stay-suitability-row">
        <span className="stay-suitability-label">Best suited for</span>
        <ul>
          {suitability.map(({ icon: Icon, label }) => (
            <li key={label}>
              <Icon size={14} strokeWidth={1.5} aria-hidden="true" />
              <span>{label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function StaySleepingSection() {
  return (
    <section id="sleeping" className="stay-section" aria-labelledby="stay-sleeping-title">
      <p className="home-eyebrow">Where you’ll sleep</p>
      <h2 id="stay-sleeping-title" className="stay-section-heading">
        Sleeping <em>arrangements.</em>
      </h2>
      <p className="stay-section-lead">
        All sleeping spaces belong to the single ground-floor booking for up to {PROPERTY.maximumGuests} guests. Exact bed widths/dimensions are not listed on Airbnb — confirm directly with the host if needed.
      </p>

      <div className="stay-sleeping-grid">
        {SLEEPING_ARRANGEMENTS.map((room) => (
          <article key={room.id} className={`stay-sleeping-card tone-${room.tone}`}>
            <div className="stay-sleeping-icon" aria-hidden="true">
              {room.id === "the-lounge" ? (
                <Sofa size={22} strokeWidth={1.3} />
              ) : (
                <BedDouble size={22} strokeWidth={1.3} />
              )}
            </div>
            <span className="stay-sleeping-airbnb">{room.airbnbLabel}</span>
            <h3>{room.name}</h3>
            <strong>{room.beds}</strong>
            <p>{room.detail}</p>
          </article>
        ))}
      </div>

      <p className="stay-honesty-callout">
        <strong>Note on extra-bed count:</strong> Airbnb’s sleeping summary widget displays 2 floor mattresses in the lounge, whereas the listing description notes up to 4 extra beds (₹1,000/extra bed/night). Please confirm your exact group setup with {PROPERTY.host} on Airbnb before arrival.
      </p>
    </section>
  );
}

const SPACE_WALKTHROUGH_CONCEPTS = {
  "sun-room": {
    src: "/images/spaces/sun-room-reading-corner.webp",
    alt: "Editorial concept of a cane armchair beside a terracotta arched niche, travertine table and jasmine.",
    badge: "Concept mood",
    caption: "AI-generated reading corner mood · not a residence photo",
    objectPosition: "50% 48%",
  },
  "sky-room": {
    src: "/images/hero/linen-mood-hero.webp",
    alt: "Editorial texture study of soft daylight across layered ivory, champagne and sand linen.",
    badge: "Texture mood",
    caption: "AI-generated linen mood study · not a residence photo",
    objectPosition: "50% 50%",
  },
  "the-lounge": {
    src: "/images/home/evening-atmosphere.webp",
    alt: "Editorial evening concept of golden palm shadows across plaster toward a brass table lamp and sofa.",
    badge: "Concept mood",
    caption: "AI-generated evening lounge mood · not a residence photo",
    objectPosition: "54% 52%",
  },
  "the-kitchen": {
    src: "/images/hero/morning-chai.webp",
    alt: "Illustrative still life of morning chai, jasmine flowers and soft linen in sunlight.",
    badge: "Still life mood",
    caption: "AI-generated morning ritual · meals not included",
    objectPosition: "50% 55%",
  },
  "the-courtyard": {
    src: "/images/location/janeshwar-pavilion.webp",
    alt: "Carved sandstone pavilion arch framed by lush greenery in Janeshwar Mishra Park, Lucknow.",
    badge: "Lucknow mood",
    caption: "Park pavilion · Gkm563 · Wikimedia Commons · CC0",
    objectPosition: "50% 45%",
  },
} as const;

export function StaySpacesSection() {
  return (
    <section id="spaces" className="stay-section" aria-labelledby="stay-spaces-title">
      <p className="home-eyebrow">A room-by-room walkthrough</p>
      <h2 id="stay-spaces-title" className="stay-section-heading">
        Five spaces inside <em>one private home.</em>
      </h2>
      <p className="stay-section-lead">
        Instagram highlights name The Sun Room and The Sky Room; Airbnb lists them as Bedroom 1 and Bedroom 2. Mood studies below are clearly labeled editorial concepts — click any space to inspect its verified photographs on Airbnb.
      </p>

      <div className="stay-editorial-spaces">
        {SPACE_EDITORIAL_EXTENDED.map((space, idx) => {
          const reversed = idx % 2 === 1;
          const concept = SPACE_WALKTHROUGH_CONCEPTS[space.id];
          const imgSrc = space.photoSrc ?? concept.src;
          const imgAlt = space.photoSrc ? space.name : concept.alt;
          return (
            <article
              key={space.id}
              id={space.id}
              className={`stay-editorial-space ${reversed ? "is-reversed" : ""}`}
            >
              <div className={`stay-space-media tone-${space.tone}`}>
                <Image
                  src={imgSrc}
                  alt={imgAlt}
                  fill
                  sizes="(max-width: 900px) 100vw, 44vw"
                  loading="lazy"
                  unoptimized
                  style={{ objectPosition: space.photoSrc ? "center" : concept.objectPosition }}
                  className="object-cover"
                />
                <span className="stay-space-scrim" aria-hidden="true" />
                {!space.photoSrc && (
                  <>
                    <span className="mr-concept-badge">{concept.badge}</span>
                    <div className="stay-space-overlay-bar">
                      <span className="stay-space-overlay-cap">{concept.caption}</span>
                      <a
                        href={AIRBNB_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="stay-space-overlay-link"
                      >
                        {space.photoCount} real photos <ArrowUpRight size={12} strokeWidth={1.6} aria-hidden="true" />
                      </a>
                    </div>
                  </>
                )}
              </div>

              <div className="stay-space-copy">
                <span className="stay-space-kicker">
                  {space.number} · {space.category}
                </span>
                <h3>{space.name}</h3>
                <p>{space.description}</p>
                <ul className="stay-space-features">
                  {space.features.map((feat) => (
                    <li key={feat}>
                      <Check size={14} strokeWidth={1.7} aria-hidden="true" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export function StayAccessibilitySection() {
  return (
    <section id="accessibility" className="stay-section" aria-labelledby="stay-access-title">
      <p className="home-eyebrow">Step-free living</p>
      <h2 id="stay-access-title" className="stay-section-heading">
        Accessibility <em>features.</em>
      </h2>
      <p className="stay-section-lead">
        Airbnb displays 11 host-provided and reviewed accessibility features for this ground-floor residence. We do not claim universal wheelchair certification — always confirm doorway widths or turning clearance for specific mobility devices.
      </p>

      <div className="stay-access-list-card">
        <div className="stay-access-list-head">
          <Accessibility size={20} strokeWidth={1.4} aria-hidden="true" />
          <strong>Airbnb-reviewed highlights</strong>
        </div>
        <ul>
          {ACCESSIBILITY_HIGHLIGHTS.map((item) => (
            <li key={item}>
              <Check size={15} strokeWidth={1.7} aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
          <li>
            <Check size={15} strokeWidth={1.7} aria-hidden="true" />
            <span>Step-free path into the kitchen and WC alongside Bathroom 1</span>
          </li>
          <li>
            <Check size={15} strokeWidth={1.7} aria-hidden="true" />
            <span>Disabled parking spot listed under guest entrance & parking</span>
          </li>
        </ul>
        <Link href="/contact" className="home-text-link mt-3">
          <span>Ask the host about specific mobility needs</span>
          <ArrowUpRight size={14} strokeWidth={1.6} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}

export function StayHouseRulesSection() {
  return (
    <section id="house-rules" className="stay-section" aria-labelledby="stay-rules-title">
      <p className="home-eyebrow">Policies & expectations</p>
      <h2 id="stay-rules-title" className="stay-section-heading">
        House rules & <em>important notes.</em>
      </h2>
      <p className="stay-section-lead">
        Verified from the official Airbnb listing on {PROPERTY.listingVerifiedLabel}. Airbnb’s booking terms govern every confirmed reservation.
      </p>

      <dl className="stay-rules-table">
        {HOUSE_RULES_VERIFIED.map((rule) => (
          <div key={rule.label} className="stay-rule-row">
            <dt>{rule.label}</dt>
            <dd>{rule.value}</dd>
          </div>
        ))}
      </dl>

      <div className="stay-confirm-box">
        <h3>Confirm with {PROPERTY.host} before travelling</h3>
        <ul>
          {RULES_TO_CONFIRM.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <a
          href={AIRBNB_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="home-text-link mt-2"
        >
          <span>Read live house rules on Airbnb</span>
          <ArrowUpRight size={14} strokeWidth={1.6} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

export function StayTrustStrip() {
  return (
    <section className="stay-trust-band" aria-label="Verified Airbnb trust summary">
      <div className="home-shell stay-trust-inner">
        <div className="stay-trust-stats">
          <div className="stay-trust-rating">
            <Star size={24} fill="currentColor" strokeWidth={1.2} aria-hidden="true" />
            <strong>{TRUST_RATING.overall.toFixed(2)}</strong>
            <span>out of {TRUST_RATING.scale} · {TRUST_RATING.reviewCount} reviews</span>
          </div>
          <p className="stay-trust-meta">
            <Award size={15} strokeWidth={1.5} aria-hidden="true" />
            <span>
              {TRUST_RATING.recognition.join(" · ")} · Hosted by {HOST_PROFILE.name} ({HOST_PROFILE.responseRate}) · Verified {TRUST_RATING.verifiedLabel}
            </span>
          </p>
        </div>
        <a
          href={TRUST_RATING.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-booking-cta="stay-trust-reviews"
          className="home-cta-outline-light"
        >
          <span>Read All {TRUST_RATING.reviewCount} Reviews</span>
          <ArrowUpRight size={15} strokeWidth={1.6} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

export function StayFaqSection() {
  return (
    <section id="faqs" className="home-faq" aria-labelledby="stay-faq-title">
      <div className="home-shell home-faq-grid">
        <div className="home-faq-aside">
          <p className="home-eyebrow">Good to know</p>
          <h2 id="stay-faq-title" className="home-heading">
            Questions about
            <br />
            <em>this stay.</em>
          </h2>
          <p className="home-lead">
            Practical answers on whole-home booking, sleeping, cooking, parking and check-in.
          </p>
          <Link href="/contact" className="home-text-link">
            <span>Ask the host directly</span>
            <ArrowUpRight size={14} strokeWidth={1.6} aria-hidden="true" />
          </Link>
        </div>

        <Accordion
          type="single"
          collapsible
          defaultValue="stay-faq-0"
          className="home-faq-accordion"
        >
          {FAQS.map((item, idx) => (
            <AccordionItem
              key={item.question}
              value={`stay-faq-${idx}`}
              className="home-faq-item"
            >
              <AccordionTrigger className="home-faq-trigger">
                <span>{item.question}</span>
              </AccordionTrigger>
              <AccordionContent className="home-faq-content">
                <p>{item.answer}</p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
