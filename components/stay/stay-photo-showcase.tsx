"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Camera } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import { SPACE_CONCEPT_MEDIA } from "@/lib/image-content";
import { AIRBNB_URL, STAY_SHOWCASE_SLOTS } from "@/lib/site-data";

export function StayPhotoShowcase() {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!api) return;
    const update = () => setCurrent(api.selectedScrollSnap());
    update();
    api.on("select", update);
    api.on("reInit", update);
    return () => {
      api.off("select", update);
      api.off("reInit", update);
    };
  }, [api]);

  const renderTile = (
    slot: (typeof STAY_SHOWCASE_SLOTS)[number],
    featured: boolean,
  ) => {
    const concept = SPACE_CONCEPT_MEDIA[slot.id];
    const hasReal = Boolean(slot.photoSrc);
    const src = slot.photoSrc ?? concept.src;
    const alt = slot.photoAlt ?? concept.alt;

    return (
      <a
        href={AIRBNB_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={`stay-showcase-tile tone-${slot.tone} ${featured ? "is-featured" : ""}`}
        aria-label={`${slot.label} — editorial concept preview; view ${slot.airbnbPhotoCount} real photos on Airbnb`}
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes={featured ? "(max-width: 900px) 100vw, 52vw" : "(max-width: 900px) 100vw, 24vw"}
          priority={featured}
          unoptimized
          style={{ objectPosition: hasReal ? "center" : (concept.objectPosition ?? "center") }}
          className="stay-showcase-img"
        />
        <span className="stay-showcase-scrim" aria-hidden="true" />
        {!hasReal && <span className="mr-concept-badge">{concept.badge}</span>}
        <span className="stay-showcase-overlay-meta">
          <span className="stay-showcase-overlay-cat">{slot.airbnbCategory}</span>
          <strong>{slot.label}</strong>
          <small>
            {hasReal
              ? `${slot.airbnbPhotoCount} photos on Airbnb`
              : featured
                ? `${concept.caption} · See ${slot.airbnbPhotoCount} real photos on Airbnb`
                : `Not a residence photo · ${slot.airbnbPhotoCount} real photos on Airbnb`}
          </small>
        </span>
      </a>
    );
  };

  return (
    <section className="stay-showcase-section" aria-label="Property editorial preview">
      <div className="home-shell">
        <div className="stay-showcase-desktop">
          {STAY_SHOWCASE_SLOTS.map((slot) => (
            <div
              key={slot.id}
              className={slot.featured ? "stay-showcase-cell is-featured" : "stay-showcase-cell"}
            >
              {renderTile(slot, slot.featured)}
            </div>
          ))}
        </div>

        <div className="stay-showcase-mobile">
          <Carousel setApi={setApi} opts={{ loop: true }} className="w-full">
            <CarouselContent className="ml-0">
              {STAY_SHOWCASE_SLOTS.map((slot) => (
                <CarouselItem key={slot.id} className="pl-0">
                  <div className="stay-showcase-mobile-frame">
                    {renderTile(slot, true)}
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-3 border-[var(--mr-border)] bg-[rgba(255,251,246,0.94)] text-[var(--mr-espresso)] hover:border-[var(--mr-terracotta-deep)] hover:bg-[var(--mr-cream)] hover:text-[var(--mr-terracotta-deep)]" />
            <CarouselNext className="right-3 border-[var(--mr-border)] bg-[rgba(255,251,246,0.94)] text-[var(--mr-espresso)] hover:border-[var(--mr-terracotta-deep)] hover:bg-[var(--mr-cream)] hover:text-[var(--mr-terracotta-deep)]" />
          </Carousel>
          <div className="stay-showcase-counter" aria-live="polite">
            {current + 1} / {STAY_SHOWCASE_SLOTS.length} · {STAY_SHOWCASE_SLOTS[current]?.label}
          </div>
        </div>

        <div className="stay-showcase-bar">
          <p>
            <Camera size={15} strokeWidth={1.5} aria-hidden="true" />
            <span>
              <strong>Editorial concept imagery shown above:</strong> These hospitality-inspired visuals convey mood only — they are <em>not</em> photographs of the actual rooms. Browse all 54 authentic property photographs on Airbnb.
            </span>
          </p>
          <div className="stay-showcase-bar-actions">
            <a
              href={AIRBNB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="stay-showcase-btn"
            >
              <span>View All 54 Photos on Airbnb</span>
              <ArrowUpRight size={14} strokeWidth={1.6} aria-hidden="true" />
            </a>
            <Link href="/gallery" className="home-text-link">
              <span>Visual journal</span>
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
