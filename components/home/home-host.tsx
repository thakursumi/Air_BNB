import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BadgeCheck, Clock, MessageCircle } from "lucide-react";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { HOST_PROFILE } from "@/lib/trust";

export function HomeHost() {
  const hasApprovedPhoto = Boolean(HOST_PROFILE.photoSrc && HOST_PROFILE.photoApproved);

  return (
    <section className="home-host" aria-labelledby="host-title">
      <div className="home-shell home-host-grid">
        <ScrollReveal className="home-host-monogram-panel">
          {hasApprovedPhoto && HOST_PROFILE.photoSrc ? (
            <div className="home-host-portrait">
              <Image
                src={HOST_PROFILE.photoSrc}
                alt={HOST_PROFILE.photoAlt ?? `Host portrait of ${HOST_PROFILE.name}`}
                fill
                sizes="(max-width: 768px) 210px, 260px"
                loading="lazy"
                unoptimized
                className="object-cover"
              />
            </div>
          ) : (
            <div className="home-host-monogram" aria-hidden="true">
              <span>{HOST_PROFILE.name.charAt(0)}</span>
            </div>
          )}
          <p className="home-host-badge-line">
            <BadgeCheck size={15} strokeWidth={1.6} aria-hidden="true" />
            <span>{HOST_PROFILE.verification}</span>
          </p>
        </ScrollReveal>

        <ScrollReveal className="home-host-copy" delay={80}>
          <p className="home-eyebrow">Hospitality, from the heart</p>
          <h2 id="host-title" className="home-heading">
            Hosted by <em>{HOST_PROFILE.name}.</em>
          </h2>
          <p className="home-lead">{HOST_PROFILE.bio}</p>

          <dl className="home-host-stats">
            <div>
              <dt>Status</dt>
              <dd>{HOST_PROFILE.role}</dd>
            </div>
            <div>
              <dt>Experience</dt>
              <dd>{HOST_PROFILE.tenure}</dd>
            </div>
            <div>
              <dt>
                <MessageCircle size={13} strokeWidth={1.5} aria-hidden="true" /> Response rate
              </dt>
              <dd>{HOST_PROFILE.responseRate}</dd>
            </div>
            <div>
              <dt>
                <Clock size={13} strokeWidth={1.5} aria-hidden="true" /> Response time
              </dt>
              <dd>{HOST_PROFILE.responseTime}</dd>
            </div>
          </dl>

          <p className="home-host-caretaker">{HOST_PROFILE.caretakerNote}</p>
          <p className="home-host-limitations">{HOST_PROFILE.limitationsNote}</p>

          <div className="home-inline-actions">
            <Link href="/our-story" className="home-cta-dark">
              <span>Meet Your Host</span>
              <ArrowUpRight size={15} strokeWidth={1.6} aria-hidden="true" />
            </Link>
            <a
              href={HOST_PROFILE.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-booking-cta="host-airbnb"
              className="home-text-link"
            >
              <span>Message on Airbnb</span>
              <span aria-hidden="true">↗</span>
              <span className="sr-only"> (opens Airbnb in a new tab)</span>
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
