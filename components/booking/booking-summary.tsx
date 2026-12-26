import { formatReadableIsoDate } from "@/lib/booking";
import { cn } from "@/lib/utils";

interface BookingSummaryProps {
  checkIn: string;
  checkOut: string;
  nights: number;
  guests: number;
  className?: string;
}

export function BookingSummary({
  checkIn,
  checkOut,
  nights,
  guests,
  className,
}: BookingSummaryProps) {
  return (
    <div className={cn("bk-summary", className)} aria-label="Selected stay summary">
      <div className="bk-summary-row">
        <span>Stay type</span>
        <strong>Entire private residence</strong>
      </div>
      <div className="bk-summary-row">
        <span>Dates</span>
        <strong>
          {checkIn && checkOut && nights > 0
            ? `${formatReadableIsoDate(checkIn, false)} – ${formatReadableIsoDate(checkOut, true)}`
            : checkIn
              ? `${formatReadableIsoDate(checkIn, true)} → select check-out`
              : "Flexible / not selected"}
        </strong>
      </div>
      {nights > 0 && (
        <div className="bk-summary-row">
          <span>Length of stay</span>
          <strong>
            {nights} {nights === 1 ? "night" : "nights"}
          </strong>
        </div>
      )}
      <div className="bk-summary-row">
        <span>Guests</span>
        <strong>
          {guests} {guests === 1 ? "guest" : "guests"}
        </strong>
      </div>
      <p className="bk-summary-note">
        No nightly rates are estimated here. Final availability, total price and Instant Book confirmation happen on Airbnb.
      </p>
    </div>
  );
}
