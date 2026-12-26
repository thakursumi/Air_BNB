import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { SPACE_CONCEPT_MEDIA } from "@/lib/image-content";
import { AIRBNB_URL, SPACE_DETAILS, SPACES } from "@/lib/site-data";

export function HomeSpaces() {
  const orderedIds = ["the-lounge", "sun-room", "sky-room", "the-kitchen", "the-courtyard"] as const;
  const orderedSpaces = orderedIds
    .map((id) => SPACES.find((s) => s.id === id))
    .filter((s): s is (typeof SPACES)[number] => Boolean(s));

  return (
    <section className="home-spaces" id="spaces" aria-labelledby="spaces-title">
      <div className="home-shell">
        <ScrollReveal className="home-section-head">
          <div>
            <p className="home-eyebrow">Inside the residence</p>
            <h2 id="spaces-title" className="home-heading">
              Five spaces.
              <br />
              <em>One private home.</em>
            </h2>
          </div>
          <p className="home-head-aside">
            Every booking unlocks the entire ground-floor home. Visuals below are clearly labeled editorial concept moods — never actual room photographs.
          </p>
        </ScrollReveal>

        <div className="spaces-bento" role="list" aria-label="Spaces inside Manishree Residency">
          {orderedSpaces.map((space, idx) => {
            const detail = SPACE_DETAILS[space.id];
            const concept = SPACE_CONCEPT_MEDIA[space.id];
            const isFeatured = Boolean(detail.featured);
            const hasRealPhoto = Boolean(detail.photoSrc);
            const imgSrc = detail.photoSrc ?? concept.src;
            const imgAlt = detail.photoAlt ?? concept.alt;

            return (
              <ScrollReveal
                key={space.id}
                delay={idx * 45}
                className={isFeatured ? "space-bento-slot is-featured" : "space-bento-slot"}
              >
                <Link
                  href={`/the-stay#${space.id}`}
                  role="listitem"
                  className={`space-bento-card tone-${space.tone} ${isFeatured ? "is-featured" : ""}`}
                >
                  <div className="space-bento-media">
                    {hasRealPhoto ? (
                      <Image
                        src={imgSrc}
                        alt={imgAlt}
                        fill
                        sizes={isFeatured ? "(max-width: 900px) 100vw, 50vw" : "(max-width: 900px) 100vw, 33vw"}
                        loading="lazy"
                        unoptimized
                        style={{ objectPosition: "center" }}
                        className="space-bento-photo"
                      />
                    ) : (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={imgSrc}
                        srcSet={`${concept.thumbSrc} ${concept.thumbWidth}w, ${imgSrc} ${concept.width}w`}
                        sizes={isFeatured ? "(max-width: 900px) 100vw, 44vw" : "(max-width: 900px) 100vw, 29vw"}
                        alt={imgAlt}
                        width={concept.width}
                        height={concept.height}
                        loading="lazy"
                        decoding="async"
                        style={{ objectPosition: concept.objectPosition ?? "center" }}
                        className="absolute inset-0 h-full w-full object-cover space-bento-photo"
                      />
                    )}
                    <span className="space-bento-scrim" aria-hidden="true" />
                    {!hasRealPhoto && (
                      <>
                        <span className="mr-concept-badge">{concept.badge}</span>
                        <span className="space-bento-media-note">{concept.caption}</span>
                      </>
                    )}
                  </div>

                  <div className="space-bento-body">
                    <div className="space-bento-meta">
                      <span className="space-bento-type">{space.type}</span>
                      <span className="space-bento-num">{space.number}</span>
                    </div>
                    <h3>{space.name}</h3>
                    <p>{space.description}</p>
                    <ul className="space-bento-tags">
                      {detail.highlights.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                    <span className="space-bento-cta">
                      <span>Explore space</span>
                      <ArrowUpRight size={15} strokeWidth={1.5} aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </ScrollReveal>
            );
          })}
        </div>

        <ScrollReveal className="spaces-honest-bar" delay={120}>
          <p>
            <strong>Photography transparency:</strong> Images above represent editorial hospitality mood inspiration (AI-generated concepts and one CC0 Lucknow botanical photo) — not photographs of the actual rooms. To inspect the residence as it stands today, view all 54 verified photos on Airbnb.
          </p>
          <a
            href={AIRBNB_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-booking-cta="spaces-photos"
            className="home-text-link"
          >
            <span>See 54 Airbnb photos</span>
            <ArrowUpRight size={14} strokeWidth={1.6} aria-hidden="true" />
            <span className="sr-only"> (opens Airbnb in a new tab)</span>
          </a>
        </ScrollReveal>
      </div>
    </section>
  );
}
