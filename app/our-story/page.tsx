import Image from "next/image";
import Link from "next/link";
import {
  Accessibility,
  ArrowUpRight,
  Heart,
  Home,
  KeyRound,
  ShieldCheck,
} from "lucide-react";
import { HomeClosing } from "@/components/home/home-closing";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { BreadcrumbJsonLd } from "@/components/system/breadcrumb-json-ld";
import { pageMetadata } from "@/lib/page-metadata";
import { PROPERTY } from "@/lib/site-data";
import { HOST_PROFILE } from "@/lib/trust";

export const metadata = pageMetadata(
  "Our Story",
  "Meet Anushree and discover the hospitality philosophy, private ground-floor residence and Lucknow roots behind Manishree Residency in Patrakar Puram, Gomti Nagar.",
  "/our-story",
);

const BRAND_VALUES = [
  {
    icon: KeyRound,
    title: "Independent privacy",
    description:
      "The entire ground-floor portion is booked together with an independent entrance — never shared with other guests.",
  },
  {
    icon: Home,
    title: "Thoughtful comfort",
    description:
      "Two bedrooms, a generous lounge, modular kitchen and 2.5 bathrooms shaped around unhurried everyday living.",
  },
  {
    icon: Heart,
    title: "Warm Lucknow hosting",
    description:
      "Rooted in mehmaan-nawaazi, with verified 100% response rate on Airbnb and on-site caretaker support (Mr. Anand).",
  },
  {
    icon: Accessibility,
    title: "Practical access",
    description:
      "Single-level living featuring 11 Airbnb-reviewed accessibility features, while inviting guests to confirm exact clearance needs.",
  },
] as const;

export default function OurStoryPage() {
  return (
    <main className="inner-page story-v2">
      <BreadcrumbJsonLd items={[{ name: "Home", path: "/" }, { name: "Our Story", path: "/our-story" }]} />
      {/* 1. Editorial Hero */}
      <section className="story-v2-hero">
        <div className="home-shell story-v2-hero-grid">
          <div>
            <p className="home-eyebrow">Our story · Manishree Residency</p>
            <h1 className="story-v2-title">
              Rooted in Lucknow.
              <br />
              <em>Made to feel like home.</em>
            </h1>
            <p className="story-v2-lead">
              Set inside a quiet bungalow in Patrakar Puram, Gomti Nagar, Manishree Residency is a private ground-floor home shaped by care, practicality and the generous warmth of Lucknow hospitality.
            </p>
            <div className="story-v2-hero-actions">
              <a href="#meet-anushree" className="home-cta-dark">
                <span>Meet {HOST_PROFILE.name}</span>
                <ArrowUpRight size={15} strokeWidth={1.6} aria-hidden="true" />
              </a>
              <Link href="/the-stay" className="home-text-link">
                <span>Explore the residence</span>
                <ArrowUpRight size={14} strokeWidth={1.6} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <figure className="story-v2-hero-figure">
            <div className="story-v2-mood-frame">
              <Image
                src="/images/lifestyle/chikankari-blockprint.webp"
                alt="Documentary photograph of a Lucknow artisan's hands wooden-block-printing paisley Chikankari motifs onto fine cotton."
                fill
                sizes="(max-width: 900px) 100vw, 42vw"
                priority
                unoptimized
                className="object-cover"
              />
            </div>
            <figcaption>
              Authentic Lucknow Chikankari block printing — Photo by Shyam Kumar verma clicks · Wikimedia Commons · <strong>CC0</strong> (warm archival tone WebP).
            </figcaption>
          </figure>
        </div>
      </section>

      {/* 2. Philosophy of Hospitality */}
      <section className="story-v2-band is-cream" aria-labelledby="philosophy-title">
        <div className="home-shell story-v2-split">
          <ScrollReveal>
            <figure className="story-v2-hero-figure">
              <div className="story-v2-light-frame">
                <Image
                  src="/images/lifestyle/chikankari-texture.webp"
                  alt="Editorial texture study of ivory embroidery-inspired cotton fabric and brass dish with jasmine."
                  fill
                  sizes="(max-width: 900px) 100vw, 42vw"
                  loading="lazy"
                  unoptimized
                  className="object-cover"
                />
              </div>
              <figcaption>
                Lucknow-inspired craft mood study (AI-generated illustration) — not a property interior photograph.
              </figcaption>
            </figure>
          </ScrollReveal>

          <ScrollReveal delay={80}>
            <p className="home-eyebrow">Hospitality philosophy</p>
            <h2 id="philosophy-title" className="home-heading">
              Mehmaan-nawaazi,
              <br />
              <em>quietly lived.</em>
            </h2>
            <p className="home-lead">
              Luxury in a private home rarely announces itself loudly. It lives in room to breathe, an unhurried morning in a working kitchen, quiet ground-floor comfort for visiting parents, and the confidence that a real host cares how your stay unfolds.
            </p>
            <p className="home-lead mt-4">
              {HOST_PROFILE.philosophy}
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* 3. Authentic Property Story (Facts Only) */}
      <section className="story-v2-band" aria-labelledby="residence-facts-title">
        <div className="home-shell">
          <ScrollReveal className="home-section-head">
            <div>
              <p className="home-eyebrow">The residence, honestly stated</p>
              <h2 id="residence-facts-title" className="home-heading">
                One ground-floor home
                <br />
                <em>in Gomti Nagar.</em>
              </h2>
            </div>
            <p className="home-head-aside">
              We share only verified residence details from the live Airbnb listing (checked {PROPERTY.listingVerifiedLabel}) — never invented founding dates, heritage claims or awards.
            </p>
          </ScrollReveal>

          <div className="story-v2-facts-grid">
            <article>
              <strong>Entire floor</strong>
              <span>Private ground-floor portion of a bungalow with independent guest entrance.</span>
            </article>
            <article>
              <strong>{PROPERTY.bedrooms} bedrooms</strong>
              <span>The Sun Room and The Sky Room, booked together — never as separate hotel rooms.</span>
            </article>
            <article>
              <strong>Up to {PROPERTY.maximumGuests} guests</strong>
              <span>2 double beds plus cots, with extra floor mattresses arranged via the host.</span>
            </article>
            <article>
              <strong>{PROPERTY.bathrooms} baths</strong>
              <span>2 full bathrooms plus 1 WC, with step-free shower and grab bars in Bathroom 1.</span>
            </article>
          </div>

          <p className="story-v2-honesty">
            <ShieldCheck size={14} strokeWidth={1.6} className="mr-1.5 inline align-text-bottom text-[var(--mr-terracotta-deep)]" aria-hidden="true" />
            Transparency note: Historical family milestones, construction year and founding stories are omitted unless verified directly by the property owner.
          </p>
        </div>
      </section>

      {/* 4. Meet Anushree (Shared Phase 07 High-Contrast Dark Espresso Band) */}
      <section id="meet-anushree" className="host-profile-section" aria-labelledby="host-profile-heading">
        {HOST_PROFILE.photoSrc && HOST_PROFILE.photoApproved ? (
          <div className="home-host-portrait">
            <Image
              src={HOST_PROFILE.photoSrc}
              alt={HOST_PROFILE.photoAlt ?? `Host portrait of ${HOST_PROFILE.name}`}
              fill
              sizes="260px"
              loading="lazy"
              unoptimized
              className="object-cover"
            />
          </div>
        ) : (
          <div className="host-profile-monogram" aria-hidden="true">
            <span>{HOST_PROFILE.name.charAt(0)}</span>
          </div>
        )}
        <div className="host-profile-copy">
          <p className="eyebrow">A warm welcome from</p>
          <h2 id="host-profile-heading">{HOST_PROFILE.name}<em>.</em></h2>
          <p>{HOST_PROFILE.bio}</p>
          <p>{HOST_PROFILE.philosophy}</p>
          <dl className="story-host-stats">
            <div>
              <dt>Status</dt>
              <dd>{HOST_PROFILE.role}</dd>
            </div>
            <div>
              <dt>Experience</dt>
              <dd>{HOST_PROFILE.tenure}</dd>
            </div>
            <div>
              <dt>Response rate</dt>
              <dd>{HOST_PROFILE.responseRate}</dd>
            </div>
            <div>
              <dt>Response time</dt>
              <dd>{HOST_PROFILE.responseTime}</dd>
            </div>
          </dl>
          <p className="home-host-caretaker">{HOST_PROFILE.caretakerNote}</p>
          <p className="home-host-limitations">{HOST_PROFILE.limitationsNote}</p>
          <div className="mt-5 flex flex-wrap items-center gap-5">
            <a
              className="text-link"
              href={HOST_PROFILE.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-booking-cta="our-story-host"
            >
              Meet {HOST_PROFILE.name} on Airbnb <span aria-hidden="true">↗</span>
            </a>
            <Link className="text-link" href="/contact">
              Ask a question <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Thoughtful Details & Brand Values */}
      <section className="story-v2-band" aria-labelledby="values-heading">
        <div className="home-shell">
          <ScrollReveal>
            <p className="home-eyebrow">What shapes every stay</p>
            <h2 id="values-heading" className="home-heading">
              Practical values,
              <br />
              <em>not slogans.</em>
            </h2>
          </ScrollReveal>

          <div className="story-v2-values-grid">
            {BRAND_VALUES.map(({ icon: Icon, title, description }) => (
              <article key={title} className="story-v2-value-card">
                <Icon size={20} strokeWidth={1.35} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>

          <div className="story-v2-trio">
            <figure className="story-v2-trio-card">
              <div className="story-v2-trio-frame">
                <Image
                  src="/images/home/hospitality-details.webp"
                  alt="Folded cream waffle-weave handloom cotton towels, hammered brass tray, neem comb and floating jasmine."
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  loading="lazy"
                  unoptimized
                  className="object-cover"
                />
              </div>
              <figcaption>
                <strong>Thoughtful preparation</strong>
                <span>AI-generated hospitality detail · not a property photo</span>
              </figcaption>
            </figure>

            <figure className="story-v2-trio-card">
              <div className="story-v2-trio-frame">
                <Image
                  src="/images/lifestyle/warm-light.webp"
                  alt="Warm brass table lamp beside a cloth-bound book and fresh jasmine and hibiscus blossoms."
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  loading="lazy"
                  unoptimized
                  className="object-cover"
                />
              </div>
              <figcaption>
                <strong>Calm evening light</strong>
                <span>AI-generated still life · not a property photo</span>
              </figcaption>
            </figure>

            <figure className="story-v2-trio-card">
              <div className="story-v2-trio-frame">
                <Image
                  src="/images/lifestyle/chikankari-artisan.webp"
                  alt="Artisan hands stitching Chikankari embroidery inside a hoop in lattice window light."
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  loading="lazy"
                  unoptimized
                  style={{ objectPosition: "72% 48%" }}
                  className="object-cover"
                />
              </div>
              <figcaption>
                <strong>Living Lucknow craft</strong>
                <span>Bundleofemotions · Wikimedia Commons · CC BY-SA 4.0</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 6. Connection to Lucknow */}
      <section className="story-v2-band is-cream" aria-labelledby="lucknow-connection-title">
        <div className="home-shell story-v2-lucknow-strip">
          <ScrollReveal>
            <p className="home-eyebrow">Beyond the front gate</p>
            <h2 id="lucknow-connection-title" className="home-heading">
              Connected to
              <br />
              <em>the spirit of Lucknow.</em>
            </h2>
            <p className="home-lead">
              From neighbourhood cafés around Patrakar Puram to the 18th-century stone arches of Bara Imambara and Rumi Darwaza, our city guide highlights verified public landmarks, parks, markets and transit connections.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-5">
              <Link href="/explore-lucknow" className="home-cta-dark">
                <span>Explore Lucknow Guide</span>
                <ArrowUpRight size={15} strokeWidth={1.6} aria-hidden="true" />
              </Link>
              <Link href="/gallery" className="home-text-link">
                <span>Browse the gallery</span>
                <ArrowUpRight size={14} strokeWidth={1.6} aria-hidden="true" />
              </Link>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={80}>
            <div className="story-v2-lucknow-photo">
              <Image
                src="/images/location/rumi-darwaza-night.webp"
                alt="Golden illuminated facade of Rumi Darwaza in Old Lucknow at night."
                fill
                sizes="(max-width: 900px) 100vw, 45vw"
                loading="lazy"
                unoptimized
                className="object-cover"
              />
            </div>
            <p className="story-v2-lucknow-credit">
              Rumi Darwaza, Lucknow · Photo by Mrityunjaipathak · Wikimedia Commons · CC BY-SA 4.0 · resized WebP
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* 7. Final Reservation CTA */}
      <HomeClosing />
    </main>
  );
}
