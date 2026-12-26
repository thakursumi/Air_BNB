import Image from "next/image";
import {
  Briefcase,
  CalendarDays,
  Compass,
  Home,
  MoonStar,
  Users,
} from "lucide-react";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { EXPERIENCE_PROFILES } from "@/lib/site-data";

const PROFILE_ICON = {
  families: Users,
  leisure: Compass,
  business: Briefcase,
  "longer-stays": CalendarDays,
  "lucknow-discovery": Home,
  "private-getaways": MoonStar,
} as const;

const LIFESTYLE_TRIPTYCH = [
  {
    src: "/images/home/family-stay-mood.webp",
    alt: "Editorial dining mood with four handmade stoneware cups, fresh split figs and cane chairs in morning light.",
    kicker: "Family stays",
    title: "Slow mornings together",
    note: "AI-generated mood · meals not included",
  },
  {
    src: "/images/home/business-travel-mood.webp",
    alt: "Editorial workspace concept of a teak desk, sand-linen notebook, brass pen and soft daylight through sheer curtains.",
    kicker: "Work & focus",
    title: "A quieter desk away",
    note: "AI-generated mood · not a residence photo",
  },
  {
    src: "/images/home/hospitality-details.webp",
    alt: "Editorial hospitality study of waffle-weave handloom cotton towels, hammered brass tray, neem comb and jasmine.",
    kicker: "Everyday care",
    title: "Warmth in the details",
    note: "AI-generated mood · not a residence photo",
  },
] as const;

export function HomeExperiences() {
  return (
    <section
      className="home-experiences"
      aria-labelledby="experiences-title"
    >
      <div className="home-shell">
        <ScrollReveal className="home-section-head">
          <div>
            <p className="home-eyebrow">Made for how you travel</p>
            <h2 id="experiences-title" className="home-heading">
              Who feels most
              <br />
              <em>at home here.</em>
            </h2>
          </div>
          <p className="home-head-aside">
            Manishree Residency is a calm residential bungalow stay. It welcomes families, travellers and working guests — not parties, events or commercial shoots.
          </p>
        </ScrollReveal>

        <div className="experience-triptych">
          {LIFESTYLE_TRIPTYCH.map((card, idx) => (
            <ScrollReveal key={card.title} delay={idx * 55}>
              <figure className="experience-photo-card">
                <div className="experience-photo-frame">
                  <Image
                    src={card.src}
                    alt={card.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    loading="lazy"
                    unoptimized
                    className="object-cover transition-transform duration-700"
                  />
                </div>
                <figcaption>
                  <span>{card.kicker}</span>
                  <strong>{card.title}</strong>
                  <small>{card.note}</small>
                </figcaption>
              </figure>
            </ScrollReveal>
          ))}
        </div>

        <div className="experience-grid">
          {EXPERIENCE_PROFILES.map((profile, idx) => {
            const Icon = PROFILE_ICON[profile.id];
            return (
              <ScrollReveal key={profile.id} delay={idx * 45}>
                <article className="experience-item">
                  <span className="experience-icon" aria-hidden="true">
                    <Icon size={20} strokeWidth={1.35} />
                  </span>
                  <h3>{profile.title}</h3>
                  <p>{profile.detail}</p>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
