"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Maximize2,
  Minimize2,
  Minus,
  Plus,
  RotateCcw,
  X,
} from "lucide-react";
import type { MediaAsset } from "@/lib/media-library";
import { cn } from "@/lib/utils";

interface GalleryLightboxProps {
  items: MediaAsset[];
  activeIndex: number;
  onClose: () => void;
  onIndexChange: (index: number) => void;
}

const MIN_ZOOM = 1;
const MAX_ZOOM = 2.5;
const ZOOM_STEP = 0.75;

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function getTouchDistance(t1: React.Touch, t2: React.Touch) {
  return Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
}

export function GalleryLightbox({
  items,
  activeIndex,
  onClose,
  onIndexChange,
}: GalleryLightboxProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const thumbListRef = useRef<HTMLDivElement | null>(null);

  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [loading, setLoading] = useState(true);
  const [errored, setErrored] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const pinchStartRef = useRef<{ dist: number; zoom: number } | null>(null);
  const dragStartRef = useRef<{ x: number; y: number; panX: number; panY: number } | null>(null);

  const active = items[activeIndex];
  const hasMultiple = items.length > 1;

  const resetTransform = useCallback(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }, []);

  const navigate = useCallback(
    (delta: -1 | 1) => {
      if (!hasMultiple) return;
      resetTransform();
      setLoading(true);
      setErrored(false);
      onIndexChange((activeIndex + delta + items.length) % items.length);
    },
    [activeIndex, hasMultiple, items.length, onIndexChange, resetTransform],
  );

  const jumpTo = useCallback(
    (idx: number) => {
      if (idx === activeIndex) return;
      resetTransform();
      setLoading(true);
      setErrored(false);
      onIndexChange(idx);
    },
    [activeIndex, onIndexChange, resetTransform],
  );

  const adjustZoom = useCallback((delta: number) => {
    setZoom((prev) => {
      const next = clamp(Number((prev + delta).toFixed(2)), MIN_ZOOM, MAX_ZOOM);
      if (next <= 1) setPan({ x: 0, y: 0 });
      return next;
    });
  }, []);

  const toggleFullscreen = useCallback(async () => {
    const el = containerRef.current;
    if (!el || typeof document === "undefined") return;
    try {
      if (!document.fullscreenElement) {
        await el.requestFullscreen?.();
      } else {
        await document.exitFullscreen?.();
      }
    } catch {
      // Fullscreen API can be restricted by browser/embedded policy
    }
  }, []);

  // Preload adjacent slides for instantaneous switching
  useEffect(() => {
    if (!hasMultiple) return;
    const prevItem = items[(activeIndex - 1 + items.length) % items.length];
    const nextItem = items[(activeIndex + 1) % items.length];
    for (const candidate of [prevItem, nextItem]) {
      if (candidate) {
        const img = new window.Image();
        img.src = candidate.src;
      }
    }
  }, [activeIndex, hasMultiple, items]);

  // Sync native fullscreen changes
  useEffect(() => {
    const onFs = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onFs);
    return () => document.removeEventListener("fullscreenchange", onFs);
  }, []);

  // Scroll active thumbnail into view smoothly
  useEffect(() => {
    const list = thumbListRef.current;
    const activeBtn = list?.querySelector<HTMLButtonElement>(`[data-thumb-index="${activeIndex}"]`);
    if (activeBtn && list) {
      activeBtn.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    }
  }, [activeIndex]);

  // Body scroll lock, initial focus, keyboard nav & Tab focus trap
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const raf = window.requestAnimationFrame(() => closeButtonRef.current?.focus());

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        navigate(1);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        navigate(-1);
      } else if (event.key === "+" || event.key === "=") {
        event.preventDefault();
        adjustZoom(ZOOM_STEP);
      } else if (event.key === "-") {
        event.preventDefault();
        adjustZoom(-ZOOM_STEP);
      } else if (event.key === "0") {
        event.preventDefault();
        resetTransform();
      } else if (event.key === "Tab") {
        const root = containerRef.current;
        if (!root) return;
        const focusables = Array.from(
          root.querySelectorAll<HTMLElement>(
            'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
          ),
        );
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (!first || !last) return;
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.cancelAnimationFrame(raf);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [adjustZoom, navigate, onClose, resetTransform]);

  if (!active) return null;

  return (
    <div
      ref={containerRef}
      className="gal-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`${active.title} — image ${activeIndex + 1} of ${items.length}`}
      onClick={onClose}
    >
      {/* Top toolbar */}
      <div className="gal-lb-topbar" onClick={(e) => e.stopPropagation()}>
        <div className="gal-lb-meta">
          <span className="gal-lb-counter" aria-live="polite">
            {activeIndex + 1} / {items.length}
          </span>
          <span className="gal-lb-cat">{active.category}</span>
        </div>

        <div className="gal-lb-tools">
          <button
            type="button"
            className="gal-lb-tool"
            aria-label="Zoom out"
            disabled={zoom <= MIN_ZOOM}
            onClick={() => adjustZoom(-ZOOM_STEP)}
          >
            <Minus size={16} strokeWidth={1.6} aria-hidden="true" />
          </button>
          <span className="gal-lb-zoom-readout" aria-live="polite">
            {Math.round(zoom * 100)}%
          </span>
          <button
            type="button"
            className="gal-lb-tool"
            aria-label="Zoom in"
            disabled={zoom >= MAX_ZOOM}
            onClick={() => adjustZoom(ZOOM_STEP)}
          >
            <Plus size={16} strokeWidth={1.6} aria-hidden="true" />
          </button>
          {zoom > 1 && (
            <button
              type="button"
              className="gal-lb-tool"
              aria-label="Reset zoom"
              onClick={resetTransform}
            >
              <RotateCcw size={15} strokeWidth={1.6} aria-hidden="true" />
            </button>
          )}
          <button
            type="button"
            className="gal-lb-tool gal-lb-fs-btn"
            aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
            onClick={toggleFullscreen}
          >
            {isFullscreen ? (
              <Minimize2 size={15} strokeWidth={1.6} aria-hidden="true" />
            ) : (
              <Maximize2 size={15} strokeWidth={1.6} aria-hidden="true" />
            )}
          </button>
          {active.allowDownload && (
            <a
              href={active.src}
              download
              className="gal-lb-tool"
              aria-label={`Download ${active.title}`}
            >
              <Download size={15} strokeWidth={1.6} aria-hidden="true" />
            </a>
          )}
          <button
            ref={closeButtonRef}
            type="button"
            className="gal-lb-close"
            aria-label="Close lightbox"
            onClick={onClose}
          >
            <X size={20} strokeWidth={1.6} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Main stage */}
      <div
        className="gal-lb-stage"
        onClick={(e) => e.stopPropagation()}
        onWheel={(event) => {
          if (event.ctrlKey || zoom > 1) {
            event.preventDefault();
            adjustZoom(event.deltaY < 0 ? 0.25 : -0.25);
          }
        }}
        onTouchStart={(event) => {
          if (event.touches.length === 2) {
            pinchStartRef.current = {
              dist: getTouchDistance(event.touches[0], event.touches[1]),
              zoom,
            };
            touchStartRef.current = null;
          } else if (event.touches.length === 1) {
            if (zoom > 1) {
              dragStartRef.current = {
                x: event.touches[0].clientX,
                y: event.touches[0].clientY,
                panX: pan.x,
                panY: pan.y,
              };
            } else {
              touchStartRef.current = {
                x: event.touches[0].clientX,
                y: event.touches[0].clientY,
              };
            }
          }
        }}
        onTouchMove={(event) => {
          if (event.touches.length === 2 && pinchStartRef.current) {
            const dist = getTouchDistance(event.touches[0], event.touches[1]);
            const scale = dist / pinchStartRef.current.dist;
            const next = clamp(Number((pinchStartRef.current.zoom * scale).toFixed(2)), MIN_ZOOM, MAX_ZOOM);
            setZoom(next);
            if (next <= 1) setPan({ x: 0, y: 0 });
          } else if (event.touches.length === 1 && dragStartRef.current && zoom > 1) {
            setPan({
              x: dragStartRef.current.panX + (event.touches[0].clientX - dragStartRef.current.x),
              y: dragStartRef.current.panY + (event.touches[0].clientY - dragStartRef.current.y),
            });
          }
        }}
        onTouchEnd={(event) => {
          pinchStartRef.current = null;
          dragStartRef.current = null;
          const start = touchStartRef.current;
          touchStartRef.current = null;
          if (!start || zoom > 1) return;
          const end = event.changedTouches[0];
          if (!end) return;
          const dx = end.clientX - start.x;
          const dy = end.clientY - start.y;
          if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) {
            navigate(dx < 0 ? 1 : -1);
          }
        }}
      >
        {hasMultiple && (
          <button
            type="button"
            className="gal-lb-nav is-prev"
            aria-label="Previous image"
            onClick={() => navigate(-1)}
          >
            <ChevronLeft size={24} strokeWidth={1.5} aria-hidden="true" />
          </button>
        )}

        <figure className="gal-lb-figure">
          <div className="gal-lb-img-wrap">
            {loading && !errored && (
              <div className="gal-lb-loading" role="status" aria-label="Loading image">
                <span className="gal-lb-spinner" aria-hidden="true" />
              </div>
            )}
            {errored ? (
              <div className="gal-lb-error" role="alert">
                <p>This image could not be loaded.</p>
                <button
                  type="button"
                  onClick={() => {
                    setErrored(false);
                    setLoading(true);
                    setAttempt((a) => a + 1);
                  }}
                >
                  <RotateCcw size={14} strokeWidth={1.6} aria-hidden="true" />
                  <span>Retry</span>
                </button>
              </div>
            ) : (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                key={`${active.id}-${attempt}`}
                src={active.src}
                alt={active.alt}
                width={active.width}
                height={active.height}
                onLoad={() => setLoading(false)}
                onError={() => {
                  setLoading(false);
                  setErrored(true);
                }}
                onDoubleClick={() => (zoom > 1 ? resetTransform() : adjustZoom(0.75))}
                style={{
                  transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
                  cursor: zoom > 1 ? "zoom-out" : "zoom-in",
                }}
                className={cn("gal-lb-img", loading && "is-loading")}
              />
            )}
          </div>

          <figcaption className="gal-lb-caption" aria-live="polite">
            <div className="gal-lb-caption-main">
              <strong>{active.title}</strong>
              <span>{active.caption}</span>
            </div>
            <div className="gal-lb-caption-attr">
              <span>{active.sourceAttribution}</span>
              {active.sourceUrl && (
                <a href={active.sourceUrl} target="_blank" rel="noopener noreferrer">
                  Source
                </a>
              )}
              {active.licenseUrl && (
                <a href={active.licenseUrl} target="_blank" rel="noopener noreferrer">
                  License
                </a>
              )}
            </div>
          </figcaption>
        </figure>

        {hasMultiple && (
          <button
            type="button"
            className="gal-lb-nav is-next"
            aria-label="Next image"
            onClick={() => navigate(1)}
          >
            <ChevronRight size={24} strokeWidth={1.5} aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Thumbnail strip */}
      {hasMultiple && (
        <div
          ref={thumbListRef}
          className="gal-lb-thumbs"
          role="list"
          aria-label="Image thumbnails"
          onClick={(e) => e.stopPropagation()}
        >
          {items.map((item, idx) => {
            const isCurrent = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="listitem"
                data-thumb-index={idx}
                aria-label={`View ${item.title}`}
                aria-current={isCurrent ? "true" : undefined}
                onClick={() => jumpTo(idx)}
                className={cn("gal-lb-thumb", isCurrent && "is-active")}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={item.thumbSrc ?? item.src} alt="" width={84} height={60} />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
