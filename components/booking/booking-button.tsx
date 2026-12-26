"use client";

import { ArrowUpRight } from "lucide-react";
import {
  buildVerifiedAirbnbHandoff,
  trackBookingEvent,
  type BookingSelection,
} from "@/lib/booking";
import { cn } from "@/lib/utils";

interface BookingButtonProps {
  selection?: Partial<BookingSelection>;
  todayIso?: string;
  onValidate?: () => boolean;
  label?: string;
  source?: string;
  variant?: "dark" | "terracotta" | "light";
  className?: string;
  type?: "button" | "submit";
}

export function BookingButton({
  selection,
  todayIso,
  onValidate,
  label = "Check Availability on Airbnb",
  source = "booking-button",
  variant = "dark",
  className,
  type = "button",
}: BookingButtonProps) {
  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    if (type === "submit") return;
    event.preventDefault();
    if (onValidate && !onValidate()) return;
    const handoff = buildVerifiedAirbnbHandoff(selection, todayIso || undefined);
    trackBookingEvent("airbnb_handoff_initiated", {
      source,
      passedDates: handoff.passedDates,
      passedGuests: handoff.passedGuests,
    });
    window.open(handoff.url, "_blank", "noopener,noreferrer");
  };

  return (
    <button
      type={type}
      data-booking-cta={source}
      onClick={type === "button" ? handleClick : undefined}
      className={cn(
        "bk-submit-btn",
        variant === "terracotta" && "is-terracotta",
        variant === "light" && "is-light",
        className,
      )}
    >
      <span>{label}</span>
      <ArrowUpRight size={15} strokeWidth={1.6} aria-hidden="true" />
      <span className="sr-only"> (opens Airbnb in a new tab)</span>
    </button>
  );
}
