"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  Compass,
  Landmark,
  MapPin,
  ShoppingBag,
  TrainFront,
  Trees,
  Utensils,
} from "lucide-react";
import {
  DESTINATION_CATEGORIES,
  DESTINATIONS,
  getGoogleMapsSearchUrl,
  type DestinationCategoryId,
  type DestinationFilterId,
} from "@/lib/destinations";
import { NeighbourhoodMap } from "@/components/lucknow/neighbourhood-map";
import { cn } from "@/lib/utils";

const CATEGORY_ICON: Record<DestinationCategoryId, typeof Landmark> = {
  heritage: Landmark,
  "food-culture": Utensils,
  shopping: ShoppingBag,
  parks: Trees,
  nearby: Compass,
  transport: TrainFront,
};

export function DestinationExplorer() {
  const [filter, setFilter] = useState<DestinationFilterId>("all");
  const [selectedMapId, setSelectedMapId] = useState<string>("neighbourhood");
  const [mapActivated, setMapActivated] = useState(false);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const visible =
    filter === "all"
      ? DESTINATIONS
      : DESTINATIONS.filter((d) => d.category === filter);

  const countFor = (id: DestinationFilterId) =>
    id === "all"
      ? DESTINATIONS.length
      : DESTINATIONS.filter((d) => d.category === id).length;

  const focusTabByIndex = (nextIndex: number) => {
    const count = DESTINATION_CATEGORIES.length;
    const idx = ((nextIndex % count) + count) % count;
    setFilter(DESTINATION_CATEGORIES[idx].id);
    tabRefs.current[idx]?.focus();
  };

  const previewOnMap = (id: string) => {
    setSelectedMapId(id);
    setMapActivated(true);
    const el = document.getElementById("neighbourhood-map");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <section
        id="destinations"
        className="dest-explorer-section"
        aria-labelledby="destinations-heading"
      >
        <div className="home-shell">
          <div className="home-section-head">
            <div>
              <p className="home-eyebrow">Curated places across the city</p>
              <h2 id="destinations-heading" className="home-heading">
                Places worth
                <br />
                <em>your afternoon.</em>
              </h2>
            </div>
            <p className="home-head-aside">
              Verified public landmarks from UP Tourism, Lucknow District Portal and UPMRC (checked 25 December 2026). No fabricated walking distances, ticket prices or opening hours.
            </p>
          </div>

          <div
            className="dest-filter-tabs"
            role="tablist"
            aria-label="Filter Lucknow destinations"
          >
            {DESTINATION_CATEGORIES.map((cat, idx) => {
              const selected = filter === cat.id;
              return (
                <button
                  key={cat.id}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  tabIndex={selected ? 0 : -1}
                  aria-selected={selected}
                  onClick={() => setFilter(cat.id)}
                  onKeyDown={(event) => {
                    if (event.key === "ArrowRight") {
                      event.preventDefault();
                      focusTabByIndex(idx + 1);
                    } else if (event.key === "ArrowLeft") {
                      event.preventDefault();
                      focusTabByIndex(idx - 1);
                    } else if (event.key === "Home") {
                      event.preventDefault();
                      focusTabByIndex(0);
                    } else if (event.key === "End") {
                      event.preventDefault();
                      focusTabByIndex(DESTINATION_CATEGORIES.length - 1);
                    }
                  }}
                  className={cn("dest-filter-tab", selected && "is-active")}
                >
                  <span>{cat.label}</span>
                  <small>{countFor(cat.id)}</small>
                </button>
              );
            })}
          </div>

          <div className="dest-cards-grid" role="tabpanel" aria-live="polite">
            {visible.map((item) => {
              const Icon = CATEGORY_ICON[item.category];
              return (
                <article
                  key={item.id}
                  className={cn("dest-card", `tone-${item.tone}`)}
                >
                  <div className="dest-card-media">
                    {item.photoSrc && item.photoAlt ? (
                      <>
                        <Image
                          src={item.photoSrc}
                          alt={item.photoAlt}
                          fill
                          sizes="(max-width: 767px) 100vw, (max-width: 1120px) 50vw, 33vw"
                          loading="lazy"
                          unoptimized
                          className="dest-card-img"
                        />
                        {item.photoCredit && (
                          <span className="dest-card-credit">{item.photoCredit}</span>
                        )}
                      </>
                    ) : (
                      <div className="dest-card-plate" aria-hidden="true">
                        <span className="dest-card-plate-rule" />
                        <span className="dest-card-plate-icon">
                          <Icon size={24} strokeWidth={1.25} />
                        </span>
                        <span className="dest-card-plate-area">{item.area}</span>
                      </div>
                    )}
                  </div>

                  <div className="dest-card-body">
                    <span className="dest-card-kicker">{item.categoryLabel}</span>
                    <h3>{item.name}</h3>
                    <p>{item.description}</p>
                    <p className="dest-card-note">{item.practicalNote}</p>

                    <div className="dest-card-actions">
                      <button
                        type="button"
                        onClick={() => previewOnMap(item.id)}
                        className="dest-card-map-btn"
                      >
                        <MapPin size={13} strokeWidth={1.6} aria-hidden="true" />
                        <span>View on map</span>
                      </button>
                      <a
                        href={getGoogleMapsSearchUrl(item.mapQuery)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="dest-card-link"
                        aria-label={`Open ${item.name} in Google Maps`}
                      >
                        <span>Directions</span>
                        <ArrowUpRight size={13} strokeWidth={1.6} aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <p className="dest-photo-disclosure">
            Destination photography note: <strong>{DESTINATIONS.filter((d) => Boolean(d.photoSrc)).length} of {DESTINATIONS.length}</strong> destination cards feature genuine licensed Wikimedia Commons photographs (CC0 / CC BY 2.5 / CC BY-SA 4.0) with full author attribution. Remaining cards intentionally retain architectural tonal plates rather than unverified web photos or AI-generated monuments.
          </p>
        </div>
      </section>

      <NeighbourhoodMap
        selectedId={selectedMapId}
        onSelect={setSelectedMapId}
        mapActivated={mapActivated}
        onActivate={() => setMapActivated(true)}
      />
    </>
  );
}
