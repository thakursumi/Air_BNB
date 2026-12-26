"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, CalendarDays, MessageSquare, Star } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  buildEnquiryHref,
  buildVerifiedAirbnbHandoff,
  formatReadableIsoDate,
  trackBookingEvent,
} from "@/lib/booking";
import { PROPERTY } from "@/lib/site-data";
import { useBooking } from "@/components/booking/booking-context";
import { BookingDateRangePicker } from "@/components/booking/booking-date-range-picker";
import { BookingGuestSelector } from "@/components/booking/booking-guest-selector";
import { BookingSummary } from "@/components/booking/booking-summary";
import { BookingValidationMessage } from "@/components/booking/booking-validation-message";
import { cn } from "@/lib/utils";

export function StayBookingCard() {
  const {
    selection,
    todayIso,
    nights,
    validation,
    setDates,
    setGuests,
    clearDates,
  } = useBooking();
  const [open, setOpen] = useState(false);
  const [submittedError, setSubmittedError] = useState("");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validation.valid) {
      setSubmittedError(validation.error ?? "Please review your selected dates.");
      return;
    }
    setSubmittedError("");
    const handoff = buildVerifiedAirbnbHandoff(selection, todayIso || undefined);
    trackBookingEvent("airbnb_handoff_initiated", {
      source: "stay-sticky-card",
      passedDates: handoff.passedDates,
      passedGuests: handoff.passedGuests,
    });
    window.open(handoff.url, "_blank", "noopener,noreferrer");
  };

  const triggerAriaLabel =
    selection.checkIn && selection.checkOut && nights > 0
      ? `Selected dates: ${formatReadableIsoDate(selection.checkIn)} to ${formatReadableIsoDate(selection.checkOut)}, ${nights} ${nights === 1 ? "night" : "nights"}. Activate to change dates.`
      : selection.checkIn
        ? `Check-in ${formatReadableIsoDate(selection.checkIn)} selected. Activate to choose check-out date.`
        : "Choose check-in and check-out dates";

  return (
    <aside className="stay-booking-aside" aria-label="Check availability for the entire residence">
      <div className="stay-booking-card">
        <div className="stay-booking-card-head">
          <div>
            <p className="stay-booking-kicker">Complete private residence</p>
            <h2>Live rates on Airbnb</h2>
          </div>
          <span className="stay-booking-rating">
            <Star size={14} fill="currentColor" strokeWidth={1.2} aria-hidden="true" />
            <strong>{PROPERTY.rating.toFixed(2)}</strong>
            <small>({PROPERTY.reviewCount})</small>
          </span>
        </div>

        <form onSubmit={handleSubmit} noValidate className="stay-booking-form">
          <Popover
            open={open}
            onOpenChange={(next) => {
              setOpen(next);
              if (next) trackBookingEvent("reservation_widget_opened", { source: "stay-sticky-card" });
            }}
          >
            <PopoverTrigger asChild>
              <button
                type="button"
                className="stay-booking-dates"
                aria-label={triggerAriaLabel}
              >
                <span className="stay-booking-label">
                  <CalendarDays size={13} strokeWidth={1.5} aria-hidden="true" />
                  <span>Dates</span>
                  {nights > 0 && (
                    <span className="stay-booking-nights">
                      {nights} {nights === 1 ? "night" : "nights"}
                    </span>
                  )}
                </span>
                <span className="stay-booking-date-readout">
                  <span className={cn(!selection.checkIn && "is-muted")}>
                    {selection.checkIn ? formatReadableIsoDate(selection.checkIn, false) : "Add date"}
                  </span>
                  <span aria-hidden="true">→</span>
                  <span className={cn(!(selection.checkOut && nights > 0) && "is-muted")}>
                    {selection.checkOut && nights > 0
                      ? formatReadableIsoDate(selection.checkOut, false)
                      : "Check-out"}
                  </span>
                </span>
              </button>
            </PopoverTrigger>
            <PopoverContent
              align="end"
              sideOffset={10}
              collisionPadding={16}
              className="z-[var(--z-popover)] max-h-[calc(100vh-32px)] w-auto overflow-y-auto rounded-none border border-[var(--mr-border)] bg-[var(--mr-cream)] p-4 text-[var(--mr-espresso)] shadow-[var(--shadow-elevated)]"
            >
              <BookingDateRangePicker
                checkIn={selection.checkIn}
                checkOut={selection.checkOut}
                todayIso={todayIso}
                months={2}
                onChange={(ci, co) => {
                  setSubmittedError("");
                  setDates(ci, co);
                }}
                onCompleteRange={() => {
                  window.setTimeout(() => setOpen(false), 160);
                }}
                onClear={() => {
                  setSubmittedError("");
                  clearDates();
                }}
                onDone={() => setOpen(false)}
              />
            </PopoverContent>
          </Popover>

          <div className="stay-booking-guests">
            <BookingGuestSelector
              id="stay-card-guests"
              value={selection.guests}
              onChange={(g) => {
                setSubmittedError("");
                setGuests(g);
              }}
            />
          </div>

          <BookingSummary
            checkIn={selection.checkIn}
            checkOut={selection.checkOut}
            nights={nights}
            guests={selection.guests}
          />

          <BookingValidationMessage message={submittedError} />

          <button
            type="submit"
            data-booking-cta="stay-sticky-card"
            className="stay-booking-submit"
          >
            <span>Check Availability on Airbnb</span>
            <ArrowUpRight size={15} strokeWidth={1.6} aria-hidden="true" />
            <span className="sr-only"> (opens Airbnb in a new tab)</span>
          </button>

          <Link
            href={buildEnquiryHref(selection, todayIso || undefined)}
            onClick={() => trackBookingEvent("enquiry_cta_clicked", { source: "stay-sticky-card" })}
            className="bk-card-enquiry-link"
          >
            <MessageSquare size={14} strokeWidth={1.5} aria-hidden="true" />
            <span>Ask a question about these dates</span>
          </Link>
        </form>
      </div>
    </aside>
  );
}
