import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Compass, Landmark, MapPin, Utensils } from "lucide-react";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import {
  DESTINATIONS,
  getHomePreviewDestinations,
} from "@/lib/destinations";

const ROW_THUMBS: Record<string, string> = {
  "bara-imambara": "/images/thumbs/bara-imambara.webp",
  "ambedkar-park": "/images/thumbs/ambedkar-park-colonnade.webp",
  "awadhi-culture": "/images/thumbs/chikankari-artisan.webp",
};

const DEST_ICON = {
  "bara-imambara": Landmark,
  "patrakar-puram": MapPin,
  "ambedkar-park": Compass,
  hazratganj: Landmark,
  "awadhi-culture": Utensils,
} as const;

export function HomeLucknow() {
  const preview = getHomePreviewDestinations();
  const rumiFeature = DESTINATIONS.find((d) => d.id === "rumi-darwaza") ?? preview[0];
  const supporting = preview.filter((d) => d.id !== rumiFeature.id);

  return (
    <section className="home-lucknow" aria-labelledby="lucknow-title">
      <div className="home-shell">
        <ScrollReveal className="home-section-head">
          <div>
            <p className="home-eyebrow">Discover the city</p>
            <h2 id="lucknow-title" className="home-heading">
              Lucknow, at
              <br />
              <em>your own pace.</em>
            </h2>
          </div>
          <p className="home-head-aside">
            Explore historic landmarks, landscaped promenades and Awadhi traditions beyond Patrakar Puram. Always check current routes and visitor timings before setting out.
          </p>
        </ScrollReveal>

        <div className="lucknow-showcase">
          <ScrollReveal className="lucknow-feature-slot">
            <Link href="/explore-lucknow" className="lucknow-feature-card">
              <Image
                src={rumiFeature.photoSrc ?? "/images/location/rumi-darwaza-golden.webp"}
                alt={rumiFeature.photoAlt ?? rumiFeature.name}
                width={1400}
                height={933}
                sizes="(max-width: 960px) 100vw, 58vw"
                loading="lazy"
                unoptimized
                className="lucknow-feature-img"
              />
              <span className="lucknow-feature-scrim" aria-hidden="true" />
              <div className="lucknow-feature-copy">
                <span className="lucknow-card-kicker">{rumiFeature.categoryLabel}</span>
                <h3>{rumiFeature.name}</h3>
                <p>{rumiFeature.description}</p>
                {rumiFeature.photoCredit && <small>{rumiFeature.photoCredit}</small>}
              </div>
            </Link>
          </ScrollReveal>

          <div className="lucknow-list">
            {supporting.map((item, idx) => {
              const Icon = DEST_ICON[item.id as keyof typeof DEST_ICON] ?? Compass;
              return (
                <ScrollReveal key={item.id} delay={idx * 50}>
                  <Link href="/explore-lucknow" className="lucknow-row">
                    {item.photoSrc ? (
                      <span className="lucknow-row-thumb">
                        <Image
                          src={ROW_THUMBS[item.id] ?? item.photoSrc}
                          alt=""
                          width={160}
                          height={120}
                          sizes="72px"
                          loading="lazy"
                          unoptimized
                          className="h-full w-full object-cover"
                        />
                      </span>
                    ) : (
                      <span className="lucknow-row-icon is-plate" aria-hidden="true">
                        <Icon size={18} strokeWidth={1.35} />
                      </span>
                    )}
                    <div className="lucknow-row-copy">
                      <span className="lucknow-card-kicker">{item.categoryLabel}</span>
                      <h3>{item.name}</h3>
                      <p>{item.description}</p>
                    </div>
                    <ArrowUpRight
                      size={17}
                      strokeWidth={1.4}
                      aria-hidden="true"
                      className="lucknow-row-arrow"
                    />
                  </Link>
                </ScrollReveal>
              );
            })}
          </div>
        </div>

        <ScrollReveal className="home-lucknow-actions" delay={100}>
          <Link href="/explore-lucknow" className="home-cta-dark">
            <span>Explore Lucknow Guide</span>
            <ArrowUpRight size={15} strokeWidth={1.6} aria-hidden="true" />
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
