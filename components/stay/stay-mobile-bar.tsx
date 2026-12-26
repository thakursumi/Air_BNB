"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Star } from "lucide-react";
import { AIRBNB_URL, PROPERTY } from "@/lib/site-data";
import { cn } from "@/lib/utils";

/**
 * Compact mobile-only sticky reservation bar (< 1080px).
 * Automatically hides while the hero is at y=0 OR when the closing CTA / footer
 * enters the viewport, preventing any obstruction of closing buttons or legal links.
 */
export function StayMobileBar() {
  const [pastTop, setPastTop] = useState(false);
  const [nearFooter, setNearFooter] = useState(false);

  useEffect(() => {
    const onScroll = () => setPastTop(window.scrollY > 360);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const targets = [
      document.querySelector(".home-closing"),
      document.querySelector(".site-footer"),
    ].filter((el): el is Element => Boolean(el));

    let observer: IntersectionObserver | undefined;
    if (targets.length > 0 && "IntersectionObserver" in window) {
      const visibleSet = new Set<Element>();
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) visibleSet.add(entry.target);
            else visibleSet.delete(entry.target);
          }
          setNearFooter(visibleSet.size > 0);
        },
        { threshold: 0.05 },
      );
      targets.forEach((el) => observer?.observe(el));
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer?.disconnect();
    };
  }, []);

  const visible = pastTop && !nearFooter;

  return (
    <div
      className={cn("stay-mobile-bar", visible && "is-visible")}
      aria-hidden={!visible}
    >
      <div className="stay-mobile-bar-copy">
        <strong>Entire residence · {PROPERTY.maximumGuests} guests</strong>
        <span>
          <Star size={12} fill="currentColor" strokeWidth={1.2} aria-hidden="true" />
          {PROPERTY.rating.toFixed(2)} ({PROPERTY.reviewCount}) · Check rates on Airbnb
        </span>
      </div>
      <a
        href={AIRBNB_URL}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={visible ? 0 : -1}
        data-booking-cta="stay-mobile-sticky"
        className="stay-mobile-bar-btn"
      >
        <span>Check Dates</span>
        <ArrowUpRight size={14} strokeWidth={1.6} aria-hidden="true" />
        <span className="sr-only"> on Airbnb (opens in a new tab)</span>
      </a>
    </div>
  );
}
