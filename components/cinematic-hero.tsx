"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowDown,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Star,
} from "lucide-react";
import { AIRBNB_URL, PROPERTY } from "@/lib/site-data";
import {
  HERO_FALLBACK_MEDIA,
  HERO_PROPERTY_SLIDES,
  type HeroSlide,
} from "@/lib/image-content";
import { cn } from "@/lib/utils";

const AUTOPLAY_INTERVAL_MS = 6500;

export function CinematicHero({
  slides = HERO_PROPERTY_SLIDES,
}: {
  slides?: HeroSlide[];
}) {
  const hasRealCarousel = slides.length >= 2;
  const activeSlides = slides.length > 0 ? slides : [HERO_FALLBACK_MEDIA];
  const [index, setIndex] = useState(0);
  const [autoplay, setAutoplay] = useState(hasRealCarousel);
  const [pausedByHover, setPausedByHover] = useState(false);
  const pointerStartX = useRef<number | null>(null);

  const safeIndex = index % activeSlides.length;
  const current = activeSlides[safeIndex];

  const goTo = useCallback(
    (next: number) => {
      setIndex((next + activeSlides.length) % activeSlides.length);
    },
    [activeSlides.length],
  );

  const step = useCallback(
    (delta: -1 | 1) => {
      setIndex((prev) => (prev + delta + activeSlides.length) % activeSlides.length);
    },
    [activeSlides.length],
  );

  useEffect(() => {
    if (!hasRealCarousel || !autoplay || pausedByHover) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % activeSlides.length);
    }, AUTOPLAY_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [hasRealCarousel, autoplay, pausedByHover, activeSlides.length]);

  const onKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (!hasRealCarousel) return;
    if (event.key === "ArrowRight") {
      event.preventDefault();
      step(1);
      setAutoplay(false);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      step(-1);
      setAutoplay(false);
    }
  };

  return (
    <section
      className="cinematic-hero"
      aria-labelledby="hero-title"
      aria-roledescription={hasRealCarousel ? "carousel" : undefined}
      aria-label={hasRealCarousel ? "Manishree Residency property showcase" : undefined}
      onMouseEnter={() => setPausedByHover(true)}
      onMouseLeave={() => setPausedByHover(false)}
      onKeyDown={onKeyDown}
      onTouchStart={(event) => {
        if (!hasRealCarousel) return;
        pointerStartX.current = event.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(event) => {
        if (!hasRealCarousel) return;
        const start = pointerStartX.current;
        pointerStartX.current = null;
        if (start === null) return;
        const end = event.changedTouches[0]?.clientX ?? start;
        if (Math.abs(end - start) > 48) {
          step(end < start ? 1 : -1);
          setAutoplay(false);
        }
      }}
    >
      {/* Background media layer — full-bleed with zero layout shift */}
      <div className="cinematic-hero-media">
        {activeSlides.map((slide, slideIdx) => {
          const isActive = slideIdx === safeIndex;
          return (
            <div
              key={slide.id}
              className={cn(
                "cinematic-hero-slide",
                isActive ? "is-active" : "is-inactive",
              )}
              aria-hidden={!isActive}
            >
              {slide.mobileSrc ? (
                <picture className="cinematic-hero-picture">
                  <source media="(max-width: 767px)" srcSet={slide.mobileSrc} />
                  <img
                    src={slide.src}
                    alt={slide.alt}
                    width={slide.width}
                    height={slide.height}
                    fetchPriority={slideIdx === 0 ? "high" : "auto"}
                    loading={slideIdx === 0 ? "eager" : "lazy"}
                    decoding={slideIdx === 0 ? "sync" : "async"}
                    style={{ objectPosition: slide.objectPosition ?? "center" }}
                    className="cinematic-hero-img cinematic-hero-img-fill"
                  />
                </picture>
              ) : (
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  fill
                  sizes="100vw"
                  priority={slideIdx === 0}
                  fetchPriority={slideIdx === 0 ? "high" : "auto"}
                  loading={slideIdx === 0 ? "eager" : "lazy"}
                  unoptimized
                  style={{ objectPosition: slide.objectPosition ?? "center" }}
                  className="cinematic-hero-img"
                />
              )}
            </div>
          );
        })}
        <span className="cinematic-hero-scrim" aria-hidden="true" />
      </div>

      {/* Editorial foreground content */}
      <div className="cinematic-hero-content">
        <div className="cinematic-hero-copy">
          <p className="cinematic-hero-eyebrow hero-stagger-1">
            <span>{PROPERTY.neighborhood}</span>
            <span className="cinematic-hero-dot" aria-hidden="true">·</span>
            <span>Private Bungalow Residence</span>
          </p>

          <h1 id="hero-title" className="cinematic-hero-title hero-stagger-2">
            A little luxury.
            <br />
            <em>A lot like home.</em>
          </h1>

          <p className="cinematic-hero-desc hero-stagger-3">
            The entire private ground floor of a quiet bungalow in Patrakar Puram — two serene bedrooms, a generous lounge, kitchen and independent entrance for up to {PROPERTY.maximumGuests} guests.
          </p>

          <div className="cinematic-hero-trust hero-stagger-3">
            <span className="cinematic-hero-rating">
              <Star size={14} fill="currentColor" strokeWidth={1.2} aria-hidden="true" />
              <strong>{PROPERTY.rating.toFixed(2)}</strong>
            </span>
            <span>{PROPERTY.reviewCount} Airbnb reviews</span>
            <span aria-hidden="true" className="cinematic-hero-dot">·</span>
            <span>{PROPERTY.guestFavouriteTopPercent}</span>
            <span aria-hidden="true" className="cinematic-hero-dot">·</span>
            <span>Superhost</span>
          </div>

          <div className="cinematic-hero-actions hero-stagger-4">
            <a
              href={AIRBNB_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-booking-cta="hero-primary"
              className="cinematic-btn-primary"
            >
              <span>Book Your Stay</span>
              <ArrowUpRight size={16} strokeWidth={1.6} aria-hidden="true" />
              <span className="sr-only"> on Airbnb (opens in a new tab)</span>
            </a>
            <Link href="/the-stay" className="cinematic-btn-secondary">
              <span>Explore The Residence</span>
            </Link>
          </div>

          <div className="cinematic-hero-tertiary hero-stagger-4">
            {current.isIllustrative ? (
              <a
                href={AIRBNB_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-booking-cta="hero-photos"
              >
                <span>View real property photos on Airbnb</span>
                <ArrowUpRight size={13} strokeWidth={1.5} aria-hidden="true" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ) : (
              <Link href="/gallery">
                <span>Browse full gallery</span>
                <ArrowUpRight size={13} strokeWidth={1.5} aria-hidden="true" />
              </Link>
            )}
            <span aria-hidden="true" className="cinematic-hero-dot">·</span>
            <Link href="/our-story">Meet your host, {PROPERTY.host}</Link>
          </div>
        </div>
      </div>

      {/* Bottom meta bar: scroll cue, optional slider controls, honest caption */}
      <div className="cinematic-hero-footer">
        <a href="#plan-your-stay" className="cinematic-scroll-cue">
          <span>Plan your stay</span>
          <ArrowDown size={14} strokeWidth={1.5} aria-hidden="true" />
        </a>

        {hasRealCarousel && (
          <div className="cinematic-slider-controls" aria-label="Hero slide controls">
            <button
              type="button"
              className="cinematic-slider-icon"
              aria-label="Previous property photo"
              onClick={() => {
                step(-1);
                setAutoplay(false);
              }}
            >
              <ChevronLeft size={16} strokeWidth={1.6} aria-hidden="true" />
            </button>
            <div className="cinematic-slider-dots" role="tablist" aria-label="Choose slide">
              {activeSlides.map((slide, slideIdx) => (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={slideIdx === safeIndex}
                  aria-label={`Show ${slide.spaceLabel} (${slideIdx + 1} of ${activeSlides.length})`}
                  onClick={() => {
                    goTo(slideIdx);
                    setAutoplay(false);
                  }}
                  className={cn(
                    "cinematic-slider-dot",
                    slideIdx === safeIndex && "is-active",
                  )}
                />
              ))}
            </div>
            <button
              type="button"
              className="cinematic-slider-icon"
              aria-label="Next property photo"
              onClick={() => {
                step(1);
                setAutoplay(false);
              }}
            >
              <ChevronRight size={16} strokeWidth={1.6} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="cinematic-slider-icon"
              aria-label={autoplay ? "Pause slideshow" : "Play slideshow"}
              aria-pressed={!autoplay}
              onClick={() => setAutoplay((prev) => !prev)}
            >
              {autoplay ? (
                <Pause size={13} strokeWidth={1.6} aria-hidden="true" />
              ) : (
                <Play size={13} strokeWidth={1.6} aria-hidden="true" />
              )}
            </button>
          </div>
        )}

        <p className="cinematic-hero-caption" aria-live={hasRealCarousel ? "polite" : undefined}>
          {current.isIllustrative ? (
            <>
              <span>{current.caption}</span>
            </>
          ) : (
            <>
              <strong>{current.spaceLabel}</strong>
              <span aria-hidden="true"> · </span>
              <span>{current.caption}</span>
            </>
          )}
        </p>
      </div>
    </section>
  );
}
