"use client";

import type { DateRange } from "react-day-picker";
import { Calendar } from "@/components/ui/calendar";
import {
  calculateNights,
  formatLocalDateToIso,
  formatReadableIsoDate,
  parseIsoToLocalDate,
} from "@/lib/booking";
import { cn } from "@/lib/utils";

interface BookingDateRangePickerProps {
  checkIn: string;
  checkOut: string;
  todayIso: string;
  months?: 1 | 2;
  onChange: (checkIn: string, checkOut: string) => void;
  onClear?: () => void;
  onDone?: () => void;
  onCompleteRange?: () => void;
  className?: string;
}

export function BookingDateRangePicker({
  checkIn,
  checkOut,
  todayIso,
  months = 2,
  onChange,
  onClear,
  onDone,
  onCompleteRange,
  className,
}: BookingDateRangePickerProps) {
  const fromDate = parseIsoToLocalDate(checkIn);
  const toDate = parseIsoToLocalDate(checkOut);
  const minDate = parseIsoToLocalDate(todayIso);

  const selected: DateRange | undefined = fromDate
    ? { from: fromDate, to: toDate }
    : undefined;

  const nights = calculateNights(checkIn, checkOut);

  const handleSelect = (next: DateRange | undefined) => {
    if (!next?.from) {
      onChange("", "");
      return;
    }
    const nextIn = formatLocalDateToIso(next.from);
    // Avoid treating same-day click as a valid checkout range
    const rawOut = next.to ? formatLocalDateToIso(next.to) : "";
    const nextOut = rawOut && rawOut > nextIn ? rawOut : "";
    onChange(nextIn, nextOut);
    if (nextIn && nextOut && onCompleteRange) {
      onCompleteRange();
    }
  };

  return (
    <div className={cn("bk-calendar-wrap", className)}>
      <Calendar
        mode="range"
        selected={selected}
        onSelect={handleSelect}
        numberOfMonths={months}
        showOutsideDays={false}
        startMonth={minDate}
        disabled={minDate ? { before: minDate } : undefined}
        defaultMonth={fromDate ?? minDate}
        className={cn(
          "reservation-calendar bk-calendar",
          months === 2 ? "[--cell-size:2.25rem]" : "[--cell-size:2.15rem] w-full",
        )}
        classNames={{
          months:
            months === 2
              ? "relative flex flex-col gap-5 md:flex-row md:gap-9"
              : "relative flex flex-col gap-4",
          week: "mt-1.5 flex w-full",
        }}
      />

      <div className="reservation-calendar-footer">
        <span className="reservation-calendar-summary" aria-live="polite">
          {nights > 0
            ? `${nights} ${nights === 1 ? "night" : "nights"} · ${formatReadableIsoDate(checkIn, false)} – ${formatReadableIsoDate(checkOut, true)}`
            : checkIn
              ? `Check-in: ${formatReadableIsoDate(checkIn)} · Choose check-out`
              : "Planning calendar only · live availability is on Airbnb"}
        </span>

        <div className="reservation-calendar-actions">
          {(checkIn || checkOut) && onClear && (
            <button
              type="button"
              className="reservation-clear-btn"
              onClick={onClear}
            >
              Clear dates
            </button>
          )}
          {onDone && (
            <button
              type="button"
              className="reservation-done-btn"
              onClick={onDone}
            >
              Done
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
