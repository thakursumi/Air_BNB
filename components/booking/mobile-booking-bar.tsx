"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { CalendarDays, Star } from "lucide-react";
import { formatReadableIsoDate } from "@/lib/booking";
import { PROPERTY } from "@/lib/site-data";
import { useBooking } from "@/components/booking/booking-context";
import { cn } from "@/lib/utils";

const SUPPRESSED_ROUTES = new Set(["/contact", "/privacy", "/terms"]);

/**
 * Single sitewide mobile sticky reservation bar (< 1024px).
 * Hides on /contact, /privacy, /terms, at y=0, and whenever a closing CTA or
 * footer enters the viewport — zero competing sticky bars across pages.
 */
export function MobileBookingBar() {
  const pathname = usePathname();
  const { selection, nights, openDrawer, drawerOpen } = useBooking();
  const [pastTop, setPastTop] = useState(false);
  const [nearBottom, setNearBottom] = useState(false);

  const suppressed = SUPPRESSED_ROUTES.has(pathname);

  useEffect(() => {
    if (suppressed) return;
    const onScroll = () => setPastTop(window.scrollY > 420);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const targets = Array.from(
      document.querySelectorAll(".home-closing, .gal-closing, .site-footer"),
    );

    let observer: IntersectionObserver | undefined;
    if (targets.length > 0 && "IntersectionObserver" in window) {
      const intersecting = new Set<Element>();
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) intersecting.add(entry.target);
            else intersecting.delete(entry.target);
          }
          setNearBottom(intersecting.size > 0);
        },
        { threshold: 0.05 },
      );
      targets.forEach((el) => observer?.observe(el));
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer?.disconnect();
    };
  }, [pathname, suppressed]);

  if (suppressed) return null;

  const visible = pastTop && !nearBottom && !drawerOpen;

  return (
    <div
      className={cn("stay-mobile-bar", visible && "is-visible")}
      aria-hidden={!visible}
    >
      <div className="stay-mobile-bar-copy">
        <strong>
          {nights > 0
            ? `${nights} ${nights === 1 ? "night" : "nights"} · ${selection.guests} ${selection.guests === 1 ? "guest" : "guests"}`
            : `Entire stay · ${PROPERTY.maximumGuests} guests`}
        </strong>
        <span>
          {nights > 0 ? (
            <>
              {formatReadableIsoDate(selection.checkIn, false)} – {formatReadableIsoDate(selection.checkOut, false)} · Airbnb rates
            </>
          ) : (
            <>
              <Star size={12} fill="currentColor" strokeWidth={1.2} aria-hidden="true" />
              {PROPERTY.rating.toFixed(2)} ({PROPERTY.reviewCount}) · Check dates
            </>
          )}
        </span>
      </div>

      <button
        type="button"
        tabIndex={visible ? 0 : -1}
        data-booking-cta="mobile-sticky-bar"
        onClick={() => openDrawer("mobile-sticky-bar")}
        className="stay-mobile-bar-btn"
      >
        <CalendarDays size={14} strokeWidth={1.6} aria-hidden="true" />
        <span>Book Your Stay</span>
      </button>
    </div>
  );
}
