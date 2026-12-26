import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Plane,
  TrainFront,
} from "lucide-react";
import { HomeClosing } from "@/components/home/home-closing";
import { DestinationExplorer } from "@/components/lucknow/destination-explorer";
import {
  CULTURE_NOTES,
  DESTINATIONS,
  LUCKNOW_HERO_PHOTO,
  PUBLIC_NEIGHBOURHOOD_ANCHOR,
  SUGGESTED_ITINERARIES,
  getGoogleMapsSearchUrl,
} from "@/lib/destinations";
import { BreadcrumbJsonLd } from "@/components/system/breadcrumb-json-ld";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata(
  "Explore Lucknow",
  "Curated Lucknow guide from Gomti Nagar: Bara Imambara, Rumi Darwaza, parks, Awadhi craft, transit hubs and a privacy-safe neighbourhood map.",
  "/explore-lucknow",
  {
    url: "/images/social/og-lucknow.jpg",
    alt: "Explore Lucknow — curated destination guide from Manishree Residency",
  },
);

const TRANSIT_HUBS = DESTINATIONS.filter((d) => d.category === "transport");

export default function ExploreLucknowPage() {
  return (
    <main className="inner-page explore-v2">
      <BreadcrumbJsonLd items={[{ name: "Home", path: "/" }, { name: "Explore Lucknow", path: "/explore-lucknow" }]} />
      {/* 1. Cinematic Destination Hero */}
      <section className="dest-hero" aria-labelledby="explore-hero-title">
        <Image
          src={LUCKNOW_HERO_PHOTO.src}
          alt={LUCKNOW_HERO_PHOTO.alt}
          fill
          sizes="100vw"
          priority
          unoptimized
          className="dest-hero-img"
        />
        <span className="dest-hero-scrim" aria-hidden="true" />
        <div className="dest-hero-content">
          <p className="home-eyebrow is-olive">Destination guide · Lucknow, Uttar Pradesh</p>
          <h1 id="explore-hero-title" className="dest-hero-title">
            Lucknow, at
            <br />
            <em>your own pace.</em>
          </h1>
          <p className="dest-hero-lead">
            A practical, factual guide to the city beyond Patrakar Puram — uniting historic Awadhi monuments, green parks, local crafts, shopping districts and public transit without unverified travel times.
          </p>
          <div className="dest-hero-actions">
            <a href="#destinations" className="home-cta-outline-light">
              <span>Browse {DESTINATIONS.length} Places</span>
              <ArrowUpRight size={15} strokeWidth={1.6} aria-hidden="true" />
            </a>
            <a href="#neighbourhood-map" className="home-text-link">
              <span>Open destination map</span>
              <span aria-hidden="true">↓</span>
            </a>
          </div>
          <p className="dest-hero-credit">
            Destination photograph (not the property): {LUCKNOW_HERO_PHOTO.title} ·{" "}
            <a href={LUCKNOW_HERO_PHOTO.sourceUrl} target="_blank" rel="noopener noreferrer">
              Wikimedia Commons
            </a>{" "}
            ·{" "}
            <a href={LUCKNOW_HERO_PHOTO.licenseUrl} target="_blank" rel="noopener noreferrer">
              CC BY 2.5
            </a>{" "}
            · Photo by Mukerjee, used unchanged.
          </p>
        </div>
      </section>

      {/* 2. Gomti Nagar Neighbourhood Intro */}
      <section className="dest-intro-band" aria-labelledby="neighbourhood-title">
        <div className="home-shell dest-intro-grid">
          <div>
            <p className="home-eyebrow">Your neighbourhood base</p>
            <h2 id="neighbourhood-title" className="home-heading">
              Patrakar Puram,
              <br />
              <em>Gomti Nagar.</em>
            </h2>
          </div>
          <div className="dest-intro-copy">
            <p>
              <strong>{PUBLIC_NEIGHBOURHOOD_ANCHOR.label}</strong> is the public neighbourhood for Manishree Residency. Everyday cafés, shops, green parks and Gomti Nagar railway station are referenced on the official Airbnb listing.
            </p>
            <p>{PUBLIC_NEIGHBOURHOOD_ANCHOR.privacyNote}</p>
            <div className="mt-4 flex flex-wrap items-center gap-5">
              <a
                href={getGoogleMapsSearchUrl(PUBLIC_NEIGHBOURHOOD_ANCHOR.mapQuery)}
                target="_blank"
                rel="noopener noreferrer"
                className="home-cta-dark"
              >
                <span>Patrakar Puram on Google Maps</span>
                <ArrowUpRight size={15} strokeWidth={1.6} aria-hidden="true" />
              </a>
              <Link href="/the-stay" className="home-text-link">
                <span>View the residence</span>
                <ArrowUpRight size={14} strokeWidth={1.6} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3 & 4. Interactive Category Filter, Destination Cards & Click-to-Load Map */}
      <DestinationExplorer />

      {/* 5. Awadhi Food & Local Culture */}
      <section className="story-v2-band" aria-labelledby="culture-title">
        <div className="home-shell">
          <div className="home-section-head">
            <div>
              <p className="home-eyebrow">City character</p>
              <h2 id="culture-title" className="home-heading">
                Awadhi food, craft
                <br />
                <em>& everyday rhythm.</em>
              </h2>
            </div>
            <p className="home-head-aside">
              Independent cultural experiences across Lucknow — distinct from services offered by the homestay.
            </p>
          </div>

          <div className="dest-culture-grid">
            {CULTURE_NOTES.map((item) => (
              <article key={item.id} className="dest-culture-card is-photo">
                <div className="dest-culture-media">
                  <Image
                    src={item.photoSrc}
                    alt={item.photoAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    loading="lazy"
                    unoptimized
                    className="object-cover"
                  />
                  <span className="dest-culture-credit">{item.photoCredit}</span>
                </div>
                <div className="dest-culture-body">
                  <h3>{item.title}</h3>
                  <p>{item.summary}</p>
                  <small>{item.note}</small>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Transport & Connectivity */}
      <section className="story-v2-band is-cream" aria-labelledby="transport-title">
        <div className="home-shell">
          <div className="home-section-head">
            <div>
              <p className="home-eyebrow">Getting around</p>
              <h2 id="transport-title" className="home-heading">
                Transport &
                <br />
                <em>connectivity hubs.</em>
              </h2>
            </div>
            <p className="home-head-aside">
              Verify live timetables, fares and traffic-dependent routes directly before departing. Taxi coordination is available on request through the host (no complimentary airport pickup claimed).
            </p>
          </div>

          <div className="dest-transport-grid">
            {TRANSIT_HUBS.map((hub) => {
              const isAirport = hub.id === "lucknow-airport";
              return (
                <article key={hub.id} className="dest-transport-card">
                  <div className="dest-transport-head">
                    {isAirport ? (
                      <Plane size={20} strokeWidth={1.4} aria-hidden="true" />
                    ) : (
                      <TrainFront size={20} strokeWidth={1.4} aria-hidden="true" />
                    )}
                    <h3>{hub.name}</h3>
                  </div>
                  <p>{hub.description}</p>
                  <p className="text-[12px] text-[var(--mr-ink-muted)]">{hub.practicalNote}</p>
                  <a
                    href={getGoogleMapsSearchUrl(hub.mapQuery)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="dest-card-link mt-1 w-fit"
                  >
                    <span>Open in Google Maps</span>
                    <ArrowUpRight size={13} strokeWidth={1.6} aria-hidden="true" />
                  </a>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Curated Flexible Itineraries */}
      <section className="story-v2-band" aria-labelledby="itineraries-title">
        <div className="home-shell">
          <div className="home-section-head">
            <div>
              <p className="home-eyebrow">Flexible route ideas</p>
              <h2 id="itineraries-title" className="home-heading">
                Suggested city
                <br />
                <em>sequences.</em>
              </h2>
            </div>
            <p className="home-head-aside">
              Self-guided, flexible sequences for your own schedule — not tours operated or bundled by Manishree Residency.
            </p>
          </div>

          <div className="dest-itinerary-grid">
            {SUGGESTED_ITINERARIES.map((itin) => (
              <article key={itin.id} className="dest-itinerary-card">
                <span className="dest-itinerary-kicker">{itin.pace}</span>
                <h3>{itin.title}</h3>
                <ol className="dest-itinerary-stops">
                  {itin.stopIds.map((sid, idx) => {
                    const place = DESTINATIONS.find((d) => d.id === sid);
                    if (!place) return null;
                    return (
                      <li key={sid}>
                        <span>
                          <strong className="mr-2 font-medium text-[var(--mr-terracotta-deep)]">
                            0{idx + 1}
                          </strong>
                          {place.name}
                        </span>
                        <a
                          href={getGoogleMapsSearchUrl(place.mapQuery)}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Map <ArrowUpRight size={12} strokeWidth={1.6} aria-hidden="true" />
                        </a>
                      </li>
                    );
                  })}
                </ol>
                <p className="dest-itinerary-note">{itin.note}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Final Reservation CTA */}
      <HomeClosing />
    </main>
  );
}
