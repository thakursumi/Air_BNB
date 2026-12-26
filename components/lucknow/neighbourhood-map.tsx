"use client";

import { useState } from "react";
import { ArrowUpRight, Lock, Map, MapPin } from "lucide-react";
import {
  DESTINATIONS,
  PUBLIC_NEIGHBOURHOOD_ANCHOR,
  getGoogleMapsEmbedUrl,
  getGoogleMapsSearchUrl,
  type DestinationItem,
} from "@/lib/destinations";
import { cn } from "@/lib/utils";

interface NeighbourhoodMapProps {
  selectedId: string;
  onSelect: (id: string) => void;
  mapActivated: boolean;
  onActivate: () => void;
}

const FEATURED_MAP_IDS = [
  "patrakar-puram",
  "bara-imambara",
  "rumi-darwaza",
  "ambedkar-park",
  "janeshwar-mishra-park",
  "hazratganj",
  "gomti-nagar-station",
  "charbagh-station",
  "lucknow-airport",
] as const;

/**
 * Click-to-activate Google Maps Embed focused exclusively on public landmarks
 * and the public Patrakar Puram neighbourhood — zero private address exposure,
 * zero paid API keys, zero third-party requests until the guest opts in.
 */
export function NeighbourhoodMap({
  selectedId,
  onSelect,
  mapActivated,
  onActivate,
}: NeighbourhoodMapProps) {
  const [iframeError, setIframeError] = useState(false);

  const quickPlaces = FEATURED_MAP_IDS.map((id) =>
    DESTINATIONS.find((d) => d.id === id),
  ).filter((d): d is DestinationItem => Boolean(d));

  const activePlace =
    selectedId === "neighbourhood"
      ? undefined
      : DESTINATIONS.find((d) => d.id === selectedId);

  const activeLabel = activePlace?.name ?? PUBLIC_NEIGHBOURHOOD_ANCHOR.label;
  const activeQuery = activePlace?.mapQuery ?? PUBLIC_NEIGHBOURHOOD_ANCHOR.mapQuery;
  const activeNote =
    activePlace?.practicalNote ?? PUBLIC_NEIGHBOURHOOD_ANCHOR.privacyNote;

  return (
    <section
      id="neighbourhood-map"
      className="dest-map-section"
      aria-labelledby="map-heading"
    >
      <div className="home-shell">
        <div className="home-section-head">
          <div>
            <p className="home-eyebrow">Interactive destination map</p>
            <h2 id="map-heading" className="home-heading">
              Orient yourself across
              <br />
              <em>public landmarks.</em>
            </h2>
          </div>
          <p className="home-head-aside">
            {PUBLIC_NEIGHBOURHOOD_ANCHOR.privacyNote}
          </p>
        </div>

        <div className="dest-map-grid">
          <div className="dest-map-rail" role="group" aria-label="Choose a public place to view on the map">
            <button
              type="button"
              onClick={() => {
                setIframeError(false);
                onSelect("neighbourhood");
                onActivate();
              }}
              className={cn(
                "dest-map-pin-btn",
                selectedId === "neighbourhood" && "is-active",
              )}
            >
              <Lock size={14} strokeWidth={1.6} aria-hidden="true" />
              <span>Patrakar Puram (Public Area)</span>
            </button>

            {quickPlaces.map((place) => (
              <button
                key={place.id}
                type="button"
                onClick={() => {
                  setIframeError(false);
                  onSelect(place.id);
                  onActivate();
                }}
                className={cn(
                  "dest-map-pin-btn",
                  selectedId === place.id && "is-active",
                )}
              >
                <MapPin size={14} strokeWidth={1.6} aria-hidden="true" />
                <span>{place.name}</span>
              </button>
            ))}

            <p className="dest-map-disclaimer">
              Distances and journey times depend on live traffic. Open Google Maps for current turn-by-turn routes.
            </p>
          </div>

          <div className="dest-map-stage">
            {mapActivated && !iframeError ? (
              <iframe
                key={activeQuery}
                title={`Public map showing ${activeLabel}`}
                src={getGoogleMapsEmbedUrl(activeQuery, activePlace ? 14 : 13)}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                onError={() => setIframeError(true)}
                className="dest-map-iframe"
              />
            ) : (
              <div className="dest-map-placeholder">
                <span className="dest-map-placeholder-icon" aria-hidden="true">
                  <Map size={28} strokeWidth={1.25} />
                </span>
                <h3>{activeLabel}</h3>
                <p>
                  {iframeError
                    ? "The embedded map could not load in this browser context. Open the location directly in Google Maps below."
                    : "Click below to load the embedded Google Map for this public area. No map requests are sent until you choose to load it."}
                </p>
                <div className="dest-map-placeholder-actions">
                  {!iframeError && (
                    <button
                      type="button"
                      onClick={onActivate}
                      className="home-cta-dark"
                    >
                      <span>Load interactive map</span>
                    </button>
                  )}
                  <a
                    href={getGoogleMapsSearchUrl(activeQuery)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="home-text-link"
                  >
                    <span>Open in Google Maps</span>
                    <ArrowUpRight size={14} strokeWidth={1.6} aria-hidden="true" />
                  </a>
                </div>
              </div>
            )}

            <div className="dest-map-caption">
              <div>
                <strong>{activeLabel}</strong>
                <span>{activeNote}</span>
              </div>
              <a
                href={getGoogleMapsSearchUrl(activeQuery)}
                target="_blank"
                rel="noopener noreferrer"
                className="dest-map-external"
              >
                <span>Open in Google Maps</span>
                <ArrowUpRight size={14} strokeWidth={1.6} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
