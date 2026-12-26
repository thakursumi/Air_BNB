"use client";

import { Minus, Plus, Users } from "lucide-react";
import { BOOKING_CONFIG } from "@/lib/booking";
import { cn } from "@/lib/utils";

interface BookingGuestSelectorProps {
  id: string;
  value: number;
  onChange: (next: number) => void;
  compact?: boolean;
  showHint?: boolean;
  className?: string;
}

export function BookingGuestSelector({
  id,
  value,
  onChange,
  compact = false,
  showHint = false,
  className,
}: BookingGuestSelectorProps) {
  const labelId = `${id}-label`;
  const atMin = value <= BOOKING_CONFIG.minGuests;
  const atMax = value >= BOOKING_CONFIG.maxGuests;

  return (
    <div className={cn("bk-guests", compact && "is-compact", className)}>
      <span className="bk-field-label" id={labelId}>
        <Users size={13} strokeWidth={1.5} aria-hidden="true" />
        <span>Guests</span>
        {!compact && (
          <small className="bk-guest-max">max {BOOKING_CONFIG.maxGuests}</small>
        )}
      </span>

      <div className="bk-stepper" role="group" aria-labelledby={labelId}>
        <button
          type="button"
          className="bk-step-btn"
          aria-label="Decrease guest count"
          disabled={atMin}
          onClick={() => onChange(value - 1)}
        >
          <Minus size={14} strokeWidth={1.6} aria-hidden="true" />
        </button>
        <span className="bk-guest-value" aria-live="polite">
          {value} {value === 1 ? "guest" : "guests"}
        </span>
        <button
          type="button"
          className="bk-step-btn"
          aria-label="Increase guest count"
          disabled={atMax}
          onClick={() => onChange(value + 1)}
        >
          <Plus size={14} strokeWidth={1.6} aria-hidden="true" />
        </button>
      </div>

      {showHint && (
        <p className="bk-guest-hint">
          Complete residence accommodates {BOOKING_CONFIG.minGuests}–{BOOKING_CONFIG.maxGuests} guests (extra bedding arranged via host).
        </p>
      )}
    </div>
  );
}
