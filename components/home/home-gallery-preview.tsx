import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { AIRBNB_URL } from "@/lib/site-data";
import {
  AIRBNB_TOTAL_PHOTO_COUNT,
  getMediaById,
} from "@/lib/media-library";

const FRAME_CONFIG = [
  { id: "evening-atmosphere", title: "Golden-hour stillness", area: "frame-tall" },
  { id: "chikankari-blockprint", title: "Chikankari block printing", area: "frame-a" },
  { id: "sun-room-reading-corner", title: "Terracotta alcove mood", area: "frame-b" },
] as const;

export function HomeGalleryPreview() {
  const landmark = getMediaById("chota-imambara-aerial");

  return (
    <section
      className="home-gallery-band"
      aria-labelledby="gallery-preview-title"
    >
      <div className="home-shell">
        <ScrollReveal className="home-section-head is-dark">
          <div>
            <p className="home-eyebrow is-light">The visual journal</p>
            <h2 id="gallery-preview-title" className="home-heading is-light">
              A study in warmth,
              <br />
              <em>craft and quiet light.</em>
            </h2>
          </div>
          <p className="home-head-aside is-light">
            Our curated journal pairs quiet-luxury hospitality concepts with genuine licensed photographs of Lucknow craft and heritage — always transparently labeled.
          </p>
        </ScrollReveal>

        <div className="home-mosaic">
          {FRAME_CONFIG.map((cfg, idx) => {
            const asset = getMediaById(cfg.id);
            if (!asset) return null;
            return (
              <ScrollReveal
                key={asset.id}
                delay={idx * 60}
                className={`home-mosaic-slot ${cfg.area}`}
              >
                <Link
                  href={`/gallery?photo=${encodeURIComponent(asset.id)}`}
                  className="home-mosaic-card"
                >
                  <Image
                    src={asset.src}
                    alt={asset.alt}
                    width={asset.width}
                    height={asset.height}
                    sizes={idx === 0 ? "(max-width: 900px) 100vw, 46vw" : "(max-width: 900px) 100vw, 27vw"}
                    loading="lazy"
                    unoptimized
                    style={{ objectPosition: asset.objectPosition ?? "center" }}
                    className="home-mosaic-img"
                  />
                  <span className="home-mosaic-scrim" aria-hidden="true" />
                  <div className="home-mosaic-caption">
                    <strong>{cfg.title}</strong>
                    <span>
                      {asset.classification === "destination"
                        ? asset.sourceAttribution
                        : asset.caption}
                    </span>
                  </div>
                </Link>
              </ScrollReveal>
            );
          })}

          {landmark && (
            <ScrollReveal delay={160} className="home-mosaic-slot frame-wide">
              <Link
                href={`/gallery?category=Lucknow&photo=${encodeURIComponent(landmark.id)}`}
                className="home-mosaic-card is-landmark"
              >
                <Image
                  src={landmark.src}
                  alt={landmark.alt}
                  width={landmark.width}
                  height={landmark.height}
                  sizes="(max-width: 900px) 100vw, 54vw"
                  loading="lazy"
                  unoptimized
                  style={{ objectPosition: landmark.objectPosition ?? "center" }}
                  className="home-mosaic-img"
                />
                <span className="home-mosaic-scrim" aria-hidden="true" />
                <div className="home-mosaic-caption">
                  <strong>{landmark.title}</strong>
                  <span>{landmark.sourceAttribution}</span>
                </div>
              </Link>
            </ScrollReveal>
          )}
        </div>

        <ScrollReveal className="home-gallery-actions" delay={100}>
          <Link href="/gallery" className="home-cta-light">
            <span>View Full Visual Journal</span>
            <ArrowUpRight size={15} strokeWidth={1.6} aria-hidden="true" />
          </Link>
          <a
            href={AIRBNB_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-booking-cta="gallery-band-airbnb"
            className="home-text-link is-light"
          >
            <span>Open {AIRBNB_TOTAL_PHOTO_COUNT} Official Airbnb Photos</span>
            <ArrowUpRight size={14} strokeWidth={1.6} aria-hidden="true" />
            <span className="sr-only"> (opens Airbnb in a new tab)</span>
          </a>
        </ScrollReveal>
      </div>
    </section>
  );
}
