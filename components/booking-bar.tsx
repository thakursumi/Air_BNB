"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowUpRight, CalendarDays } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  BOOKING_CONFIG,
  buildEnquiryHref,
  buildVerifiedAirbnbHandoff,
  formatReadableIsoDate,
  trackBookingEvent,
} from "@/lib/booking";
import { PROPERTY } from "@/lib/site-data";
import { useBooking } from "@/components/booking/booking-context";
import { BookingDateRangePicker } from "@/components/booking/booking-date-range-picker";
import { BookingGuestSelector } from "@/components/booking/booking-guest-selector";
import { BookingValidationMessage } from "@/components/booking/booking-validation-message";
import { cn } from "@/lib/utils";

function subscribeMobile(cb: () => void) {
  const mq = window.matchMedia("(max-width: 767px)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

function getMobileSnapshot() {
  return typeof window !== "undefined" && window.matchMedia("(max-width: 767px)").matches;
}

export function BookingBar() {
  const {
    selection,
    todayIso,
    nights,
    validation,
    setDates,
    setGuests,
    clearDates,
    openDrawer,
  } = useBooking();
  const [pickerOpen, setPickerOpen] = useState(false);
  const [submittedError, setSubmittedError] = useState("");
  const isMobile = useSyncExternalStore(subscribeMobile, getMobileSnapshot, () => false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validation.valid) {
      setSubmittedError(validation.error ?? "Please review your selected dates.");
      return;
    }
    setSubmittedError("");
    const handoff = buildVerifiedAirbnbHandoff(selection, todayIso || undefined);
    trackBookingEvent("airbnb_handoff_initiated", {
      source: "homepage-booking-bar",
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

  const triggerLabel = (
    <>
      <span className="reservation-field-label">
        <CalendarDays size={13} strokeWidth={1.5} aria-hidden="true" />
        <span>Check in — Check out</span>
      </span>
      <span className="reservation-date-values">
        <span className={cn(!selection.checkIn && "is-placeholder")}>
          {selection.checkIn ? formatReadableIsoDate(selection.checkIn) : "Check-in"}
        </span>
        <span className="reservation-date-sep" aria-hidden="true">→</span>
        <span className={cn(!(selection.checkOut && nights > 0) && "is-placeholder")}>
          {selection.checkOut && nights > 0
            ? formatReadableIsoDate(selection.checkOut)
            : "Check-out"}
        </span>
        {nights > 0 && (
          <span className="reservation-nights-pill">
            {nights} {nights === 1 ? "night" : "nights"}
          </span>
        )}
      </span>
    </>
  );

  return (
    <section
      id="plan-your-stay"
      className="reservation-wrap"
      aria-label="Plan your stay"
    >
      <form className="reservation-bar" noValidate onSubmit={handleSubmit}>
        <div className="reservation-dates-cell">
          {isMobile ? (
            <button
              type="button"
              id="booking-dates-trigger"
              className="reservation-trigger"
              aria-label={triggerAriaLabel}
              onClick={() => openDrawer("homepage-booking-bar")}
            >
              {triggerLabel}
            </button>
          ) : (
            <Popover
              open={pickerOpen}
              onOpenChange={(next) => {
                setPickerOpen(next);
                if (next) trackBookingEvent("reservation_widget_opened", { source: "homepage-popover" });
              }}
            >
              <PopoverTrigger asChild>
                <button
                  type="button"
                  id="booking-dates-trigger"
                  className="reservation-trigger"
                  aria-label={triggerAriaLabel}
                >
                  {triggerLabel}
                </button>
              </PopoverTrigger>
              <PopoverContent
                align="start"
                sideOffset={12}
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
                    window.setTimeout(() => setPickerOpen(false), 160);
                  }}
                  onClear={() => {
                    setSubmittedError("");
                    clearDates();
                  }}
                  onDone={() => setPickerOpen(false)}
                />
              </PopoverContent>
            </Popover>
          )}
        </div>

        <div className="reservation-guests-cell">
          <BookingGuestSelector
            id="booking-bar-guests"
            value={selection.guests}
            compact
            onChange={(g) => {
              setSubmittedError("");
              setGuests(g);
            }}
          />
        </div>

        <button
          type="submit"
          data-booking-cta="booking-bar"
          className="reservation-submit"
        >
          <span>Check Availability</span>
          <ArrowUpRight size={15} strokeWidth={1.6} aria-hidden="true" />
          <span className="sr-only"> on Airbnb (opens in a new tab)</span>
        </button>
      </form>

      {submittedError && (
        <BookingValidationMessage message={submittedError} className="mt-2.5" />
      )}

      <div className="reservation-note">
        <span>{BOOKING_CONFIG.messages.availabilityNote}</span>
        <span>
          <Link
            href={buildEnquiryHref(selection, todayIso || undefined)}
            onClick={() => trackBookingEvent("enquiry_cta_clicked", { source: "homepage-booking-bar" })}
            className="bk-inline-enquiry"
          >
            Have a question? Enquire with these dates →
          </Link>{" "}
          · {PROPERTY.checkInTime} / {PROPERTY.checkOutTime}
        </span>
      </div>
    </section>
  );
}
