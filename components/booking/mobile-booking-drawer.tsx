"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, MessageSquare } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  buildEnquiryHref,
  buildVerifiedAirbnbHandoff,
  trackBookingEvent,
} from "@/lib/booking";
import { useBooking } from "@/components/booking/booking-context";
import { BookingDateRangePicker } from "@/components/booking/booking-date-range-picker";
import { BookingGuestSelector } from "@/components/booking/booking-guest-selector";
import { BookingSummary } from "@/components/booking/booking-summary";
import { BookingValidationMessage } from "@/components/booking/booking-validation-message";

export function MobileBookingDrawer() {
  const {
    selection,
    todayIso,
    nights,
    validation,
    drawerOpen,
    setDates,
    setGuests,
    clearDates,
    closeDrawer,
    restoreDrawerTriggerFocus,
  } = useBooking();
  const [submittedError, setSubmittedError] = useState("");
  const navigatingAwayRef = useRef(false);

  const handleContinue = () => {
    if (!validation.valid) {
      setSubmittedError(validation.error ?? "Please review your selected dates.");
      return;
    }
    setSubmittedError("");
    const handoff = buildVerifiedAirbnbHandoff(selection, todayIso || undefined);
    trackBookingEvent("airbnb_handoff_initiated", {
      source: "mobile-drawer",
      passedDates: handoff.passedDates,
      passedGuests: handoff.passedGuests,
    });
    window.open(handoff.url, "_blank", "noopener,noreferrer");
  };

  return (
    <Sheet
      open={drawerOpen}
      onOpenChange={(open) => {
        if (!open) {
          setSubmittedError("");
          closeDrawer();
        }
      }}
    >
      <SheetContent
        side="bottom"
        onCloseAutoFocus={(event) => {
          event.preventDefault();
          if (navigatingAwayRef.current) {
            navigatingAwayRef.current = false;
            return;
          }
          restoreDrawerTriggerFocus();
        }}
        className="flex max-h-[92svh] flex-col gap-0 rounded-none border-t border-[var(--mr-border)] bg-[var(--mr-cream)] p-0 text-[var(--mr-espresso)]"
      >
        <SheetHeader className="border-b border-[var(--mr-border)] px-5 py-4 text-left">
          <SheetTitle className="font-serif text-[26px] font-normal leading-tight text-[var(--mr-espresso)]">
            Plan your stay
          </SheetTitle>
          <SheetDescription className="font-sans text-[12px] text-[var(--mr-ink-muted)]">
            Entire private ground-floor residence · Select optional dates & guests before continuing to Airbnb.
          </SheetDescription>
        </SheetHeader>

        <div className="flex flex-1 flex-col gap-5 overflow-y-auto px-5 py-4 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
          <BookingDateRangePicker
            checkIn={selection.checkIn}
            checkOut={selection.checkOut}
            todayIso={todayIso}
            months={1}
            onChange={(ci, co) => {
              setSubmittedError("");
              setDates(ci, co);
            }}
            onClear={() => {
              setSubmittedError("");
              clearDates();
            }}
          />

          <div className="border-t border-[var(--mr-border-subtle)] pt-4">
            <BookingGuestSelector
              id="drawer-guests"
              value={selection.guests}
              onChange={(g) => {
                setSubmittedError("");
                setGuests(g);
              }}
              showHint
            />
          </div>

          <BookingSummary
            checkIn={selection.checkIn}
            checkOut={selection.checkOut}
            nights={nights}
            guests={selection.guests}
          />

          <BookingValidationMessage message={submittedError} />

          <div className="flex flex-col gap-2.5">
            <button
              type="button"
              data-booking-cta="mobile-drawer-continue"
              onClick={handleContinue}
              className="bk-submit-btn is-terracotta w-full"
            >
              <span>Continue to Airbnb</span>
              <ArrowUpRight size={15} strokeWidth={1.6} aria-hidden="true" />
              <span className="sr-only"> (opens Airbnb in a new tab)</span>
            </button>

            <Link
              href={buildEnquiryHref(selection, todayIso || undefined)}
              onClick={() => {
                navigatingAwayRef.current = true;
                trackBookingEvent("enquiry_cta_clicked", { source: "mobile-drawer" });
                closeDrawer();
              }}
              className="inline-flex min-h-11 w-full items-center justify-center gap-2 border border-[var(--mr-border)] bg-transparent px-4 font-sans text-[11px] font-semibold uppercase tracking-[0.09em] text-[var(--mr-espresso)] hover:border-[var(--mr-terracotta-deep)] hover:text-[var(--mr-terracotta-deep)]"
            >
              <MessageSquare size={14} strokeWidth={1.5} aria-hidden="true" />
              <span>Ask a question about these dates</span>
            </Link>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
