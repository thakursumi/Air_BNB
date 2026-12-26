"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, Expand, Info } from "lucide-react";
import { AIRBNB_URL } from "@/lib/site-data";
import {
  AIRBNB_TOTAL_PHOTO_COUNT,
  VIRTUAL_TOUR_SCENES,
  getActiveMediaCategories,
  getMediaByCategory,
  getSortedMedia,
  type MediaCategory,
} from "@/lib/media-library";
import { GalleryLightbox } from "@/components/gallery/gallery-lightbox";
import { PropertyPhotoTour } from "@/components/gallery/property-photo-tour";
import { ResilientImage } from "@/components/gallery/resilient-image";
import { VirtualTourSlot } from "@/components/gallery/virtual-tour-slot";
import { cn } from "@/lib/utils";

type ActiveFilter = "All" | MediaCategory;

function getGridClass(_index: number, isPanorama: boolean): string {
  if (isPanorama) return "is-panorama";
  return "is-editorial";
}

export function GalleryExperience() {
  const activeCategories = useMemo(() => getActiveMediaCategories(), []);
  const allAssets = useMemo(() => getSortedMedia(), []);
  const filters: ActiveFilter[] = useMemo(
    () => ["All", ...activeCategories],
    [activeCategories],
  );

  const [filter, setFilter] = useState<ActiveFilter>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const galleryRef = useRef<HTMLElement | null>(null);

  const visibleItems = useMemo(() => getMediaByCategory(filter), [filter]);

  // Read shareable query params on client mount (?category=...&photo=...)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const paramCat = params.get("category");
    const paramPhoto = params.get("photo");

    let initialFilter: ActiveFilter = "All";
    if (paramCat && activeCategories.includes(paramCat as MediaCategory)) {
      initialFilter = paramCat as MediaCategory;
    }

    const raf = window.requestAnimationFrame(() => {
      setFilter(initialFilter);
      if (paramPhoto) {
        const list = getMediaByCategory(initialFilter);
        const foundIdx = list.findIndex((item) => item.id === paramPhoto);
        if (foundIdx >= 0) {
          setLightboxIndex(foundIdx);
        } else {
          // Fall back to All if the photo lives outside the category param
          const allIdx = allAssets.findIndex((item) => item.id === paramPhoto);
          if (allIdx >= 0) {
            setFilter("All");
            setLightboxIndex(allIdx);
          }
        }
      }
    });
    return () => window.cancelAnimationFrame(raf);
  }, [activeCategories, allAssets]);

  const syncUrl = useCallback((nextFilter: ActiveFilter, photoId?: string | null) => {
    const url = new URL(window.location.href);
    if (nextFilter === "All") url.searchParams.delete("category");
    else url.searchParams.set("category", nextFilter);

    if (photoId) url.searchParams.set("photo", photoId);
    else url.searchParams.delete("photo");

    window.history.replaceState({}, "", url.pathname + url.search + url.hash);
  }, []);

  const handleFilterChange = (next: ActiveFilter) => {
    setFilter(next);
    setLightboxIndex(null);
    syncUrl(next, null);
  };

  const openPhoto = (idx: number, btn: HTMLButtonElement) => {
    triggerRef.current = btn;
    setLightboxIndex(idx);
    syncUrl(filter, visibleItems[idx]?.id ?? null);
  };

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
    syncUrl(filter, null);
    window.requestAnimationFrame(() => triggerRef.current?.focus());
  }, [filter, syncUrl]);

  const handleIndexChange = useCallback(
    (idx: number) => {
      setLightboxIndex(idx);
      syncUrl(filter, visibleItems[idx]?.id ?? null);
    },
    [filter, syncUrl, visibleItems],
  );

  const handleSelectTourCategory = (category: MediaCategory) => {
    if (activeCategories.includes(category)) {
      handleFilterChange(category);
      galleryRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <section
        ref={galleryRef}
        className="gal-grid-section"
        aria-label="Published visual journal"
      >
        <div className="home-shell">
          <div className="gal-toolbar">
            <div
              className="gal-filter-rail"
              role="group"
              aria-label="Filter gallery by category"
            >
              {filters.map((item) => {
                const count = getMediaByCategory(item).length;
                const isActive = filter === item;
                return (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => handleFilterChange(item)}
                    className={cn("gal-filter-btn", isActive && "is-active")}
                  >
                    <span>{item === "All" ? "All Published" : item}</span>
                    <small>{count}</small>
                  </button>
                );
              })}
            </div>

            <span className="gal-count-status" aria-live="polite">
              Showing {visibleItems.length}{" "}
              {visibleItems.length === 1 ? "image" : "images"}
            </span>
          </div>

          <div className="gal-honesty-banner">
            <Info size={16} strokeWidth={1.6} aria-hidden="true" />
            <p>
              <strong>Strict separation between concept &amp; property photos:</strong> No AI rooms are listed under actual residence room tabs (<em>Sun Room</em>, <em>Sky Room</em>, <em>Lounge</em>, <em>Kitchen</em>, <em>Courtyard</em>, <em>Bathrooms</em>). Those tabs activate once owner-approved originals arrive. Below is our curated visual journal of editorial concepts and licensed Lucknow photography, followed separately by the verified 7-stop Airbnb photo tour.
            </p>
            <a
              href={AIRBNB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="home-text-link shrink-0"
            >
              <span>See {AIRBNB_TOTAL_PHOTO_COUNT} Airbnb photos</span>
              <ArrowUpRight size={14} strokeWidth={1.6} aria-hidden="true" />
            </a>
          </div>

          <div className="gal-editorial-grid">
            {visibleItems.map((asset, idx) => (
              <button
                key={asset.id}
                type="button"
                className={cn(
                  "gal-card",
                  getGridClass(idx, asset.layoutHint === "panorama"),
                )}
                onClick={(event) => openPhoto(idx, event.currentTarget)}
                aria-label={`Open ${asset.title} in fullscreen viewer`}
              >
                <ResilientImage
                  src={asset.src}
                  alt={asset.alt}
                  width={asset.width}
                  height={asset.height}
                  sizes={
                    asset.layoutHint === "panorama"
                      ? "(max-width: 768px) 100vw, 100vw"
                      : "(max-width: 768px) 100vw, 50vw"
                  }
                  priority={idx < 2}
                  objectPosition={asset.objectPosition}
                  imageClassName="gal-card-img"
                />
                <span className="gal-card-scrim" aria-hidden="true" />
                <span className="gal-card-expand" aria-hidden="true">
                  <Expand size={14} strokeWidth={1.6} />
                </span>
                <span className="gal-card-meta">
                  <span className="gal-card-cat">{asset.category}</span>
                  <strong>{asset.title}</strong>
                  <small>
                    {asset.classification === "destination"
                      ? asset.sourceAttribution
                      : asset.caption}
                  </small>
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <PropertyPhotoTour onSelectCategory={handleSelectTourCategory} />
      <VirtualTourSlot scenes={VIRTUAL_TOUR_SCENES} />

      {lightboxIndex !== null && (
        <GalleryLightbox
          items={visibleItems}
          activeIndex={lightboxIndex}
          onClose={closeLightbox}
          onIndexChange={handleIndexChange}
        />
      )}
    </>
  );
}
