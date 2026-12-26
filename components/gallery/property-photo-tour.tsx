import {
  ArrowUpRight,
  Bath,
  BedDouble,
  CookingPot,
  DoorOpen,
  Sofa,
  Trees,
} from "lucide-react";
import { AIRBNB_URL } from "@/lib/site-data";
import {
  AIRBNB_TOTAL_PHOTO_COUNT,
  PROPERTY_PHOTO_TOUR,
  getMediaByCategory,
  type MediaCategory,
} from "@/lib/media-library";
import { ResilientImage } from "@/components/gallery/resilient-image";

const TOUR_ICON = {
  "entrance-exterior": DoorOpen,
  "sun-room": BedDouble,
  "sky-room": BedDouble,
  "the-lounge": Sofa,
  "the-kitchen": CookingPot,
  bathrooms: Bath,
  "the-courtyard": Trees,
} as const;

export function PropertyPhotoTour({
  onSelectCategory,
}: {
  onSelectCategory?: (category: MediaCategory) => void;
}) {
  return (
    <section
      className="gal-tour-section"
      id="photo-tour"
      aria-labelledby="photo-tour-title"
    >
      <div className="home-shell">
        <div className="gal-tour-head">
          <div>
            <p className="home-eyebrow">Space-by-space photo tour</p>
            <h2 id="photo-tour-title" className="home-heading">
              Walk through all
              <br />
              <em>seven areas of the home.</em>
            </h2>
          </div>
          <p className="home-head-aside">
            Every area belongs to the same private ground-floor residence. Photo counts mirror the live Airbnb tour ({AIRBNB_TOTAL_PHOTO_COUNT} total photographs verified 25 December 2026).
          </p>
        </div>

        <ol className="gal-tour-list">
          {PROPERTY_PHOTO_TOUR.map((stop) => {
            const Icon = TOUR_ICON[stop.id as keyof typeof TOUR_ICON] ?? Sofa;
            const localPropertyPhotos = getMediaByCategory(stop.category).filter(
              (m) => m.classification === "actual-property",
            );
            const hasLocalPhotos = localPropertyPhotos.length > 0;

            return (
              <li key={stop.id} className="gal-tour-card">
                <div className={`gal-tour-media tone-${stop.tone}`}>
                  {hasLocalPhotos ? (
                    <ResilientImage
                      src={localPropertyPhotos[0].thumbSrc ?? localPropertyPhotos[0].src}
                      alt={localPropertyPhotos[0].alt}
                      width={localPropertyPhotos[0].width}
                      height={localPropertyPhotos[0].height}
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  ) : (
                    <div className="gal-tour-plate">
                      <span className="gal-tour-plate-rule" aria-hidden="true" />
                      <span className="gal-tour-plate-icon" aria-hidden="true">
                        <Icon size={22} strokeWidth={1.2} />
                      </span>
                      <span className="gal-tour-plate-meta">
                        {stop.airbnbPhotoCount} photos on Airbnb
                      </span>
                    </div>
                  )}
                </div>

                <div className="gal-tour-body">
                  <div className="gal-tour-meta-row">
                    <span>{stop.order}</span>
                    <span>{stop.airbnbSection}</span>
                  </div>
                  <h3>{stop.name}</h3>
                  <p>{stop.description}</p>
                  {hasLocalPhotos && onSelectCategory ? (
                    <button
                      type="button"
                      className="home-text-link"
                      onClick={() => onSelectCategory(stop.category)}
                    >
                      <span>View {localPropertyPhotos.length} photos</span>
                      <ArrowUpRight size={14} strokeWidth={1.6} aria-hidden="true" />
                    </button>
                  ) : (
                    <a
                      href={AIRBNB_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="home-text-link"
                    >
                      <span>View {stop.airbnbPhotoCount} Airbnb photos</span>
                      <ArrowUpRight size={14} strokeWidth={1.6} aria-hidden="true" />
                      <span className="sr-only"> (opens Airbnb in a new tab)</span>
                    </a>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
