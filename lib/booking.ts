import { AIRBNB_URL, PROPERTY } from "./site-data";

/**
 * Manishree Residency — Centralized Booking Architecture & Date Logic (Phase 06)
 * Single source of truth for Airbnb reservation handoff, Asia/Kolkata timezone
 * boundary math, leap-year/range validation, enquiry handoff, and privacy-safe
 * booking event telemetry (zero PII, zero fake availability or pricing).
 */

export const BOOKING_CONFIG = {
  listingUrl: AIRBNB_URL,
  shortUrl: "https://www.airbnb.com/h/manishree-residency",
  listingId: "1590674098743485986",
  propertyTimezone: "Asia/Kolkata",
  bookingModel: "entire-private-residence" as const,
  minGuests: 1,
  maxGuests: PROPERTY.maximumGuests, // 8 — verified live on Airbnb 25 Dec 2026
  supportedParams: ["check_in", "check_out", "adults"] as const,
  unsupportedParams: ["children", "infants", "pets"] as const,
  storageKey: "mr-booking-draft-v1",
  messages: {
    availabilityNote:
      "Selectable dates are for planning only. Live availability, nightly pricing and booking confirmation are handled on Airbnb.",
    missingCheckOut:
      "Select a check-out date at least one night after check-in, or clear dates to browse Airbnb.",
    missingCheckIn:
      "Select a check-in date before choosing check-out, or clear dates to browse Airbnb.",
    pastDate:
      "Choose dates from today onward (India Standard Time).",
    invalidOrder:
      "Choose a check-out date at least one night after check-in.",
    invalidFormat:
      "One of the selected dates is invalid. Please clear and pick valid calendar dates.",
    invalidGuests:
      `Enter a guest count between 1 and ${PROPERTY.maximumGuests}.`,
    enquiryDisclaimer:
      "An enquiry is not a reservation. Use Airbnb for Instant Book confirmation.",
  },
} as const;

export interface BookingSelection {
  checkIn: string; // YYYY-MM-DD or ""
  checkOut: string; // YYYY-MM-DD or ""
  guests: number;
}

export interface BookingValidationResult {
  valid: boolean;
  error?: string;
  field?: "checkIn" | "checkOut" | "guests";
  nights: number;
  hasFullRange: boolean;
}

export type BookingEventName =
  | "booking_cta_clicked"
  | "reservation_widget_opened"
  | "date_range_selected"
  | "guest_count_changed"
  | "airbnb_handoff_initiated"
  | "enquiry_cta_clicked";

const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

/** Returns today's calendar date in India Standard Time (Asia/Kolkata) as YYYY-MM-DD. */
export function getPropertyTodayIso(now: Date = new Date()): string {
  try {
    const parts = new Intl.DateTimeFormat("en-CA", {
      timeZone: BOOKING_CONFIG.propertyTimezone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).formatToParts(now);
    const y = parts.find((p) => p.type === "year")?.value;
    const m = parts.find((p) => p.type === "month")?.value;
    const d = parts.find((p) => p.type === "day")?.value;
    if (y && m && d) return `${y}-${m}-${d}`;
  } catch {
    // Fallback if Intl timezone database is unavailable
  }
  const shifted = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
  return shifted.toISOString().slice(0, 10);
}

/** Validates strict YYYY-MM-DD format AND real calendar existence (handles leap years). */
export function isValidIsoDate(value: string): boolean {
  if (!ISO_DATE_RE.test(value)) return false;
  const [year, month, day] = value.split("-").map(Number);
  if (month < 1 || month > 12 || day < 1 || day > 31) return false;
  const utc = new Date(Date.UTC(year, month - 1, day));
  return (
    utc.getUTCFullYear() === year &&
    utc.getUTCMonth() === month - 1 &&
    utc.getUTCDate() === day
  );
}

/** Converts a YYYY-MM-DD string into a local Date object at midnight with zero UTC shift. */
export function parseIsoToLocalDate(value: string): Date | undefined {
  if (!isValidIsoDate(value)) return undefined;
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day, 0, 0, 0, 0);
}

/** Converts a local Date object into YYYY-MM-DD without UTC conversion drift. */
export function formatLocalDateToIso(date: Date | undefined): string {
  if (!date || Number.isNaN(date.getTime())) return "";
  const y = String(date.getFullYear()).padStart(4, "0");
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/** Calculates exact nights between two valid ISO dates using UTC midnight math. */
export function calculateNights(checkIn: string, checkOut: string): number {
  if (!isValidIsoDate(checkIn) || !isValidIsoDate(checkOut)) return 0;
  const [y1, m1, d1] = checkIn.split("-").map(Number);
  const [y2, m2, d2] = checkOut.split("-").map(Number);
  const t1 = Date.UTC(y1, m1 - 1, d1);
  const t2 = Date.UTC(y2, m2 - 1, d2);
  const diff = Math.round((t2 - t1) / 86_400_000);
  return diff > 0 ? diff : 0;
}

const DISPLAY_MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
] as const;

export function formatReadableIsoDate(value: string, includeYear = true): string {
  if (!isValidIsoDate(value)) return "";
  const [year, month, day] = value.split("-").map(Number);
  return includeYear
    ? `${day} ${DISPLAY_MONTHS[month - 1]} ${year}`
    : `${day} ${DISPLAY_MONTHS[month - 1]}`;
}

export function clampGuestCount(value: number): number {
  if (!Number.isFinite(value)) return 2;
  return Math.min(
    BOOKING_CONFIG.maxGuests,
    Math.max(BOOKING_CONFIG.minGuests, Math.round(value)),
  );
}

/** Validates a booking selection against IST today and verified occupancy rules. */
export function validateBookingSelection(
  selection: BookingSelection,
  todayIso: string = getPropertyTodayIso(),
): BookingValidationResult {
  const checkIn = selection.checkIn.trim();
  const checkOut = selection.checkOut.trim();

  if (
    !Number.isInteger(selection.guests) ||
    selection.guests < BOOKING_CONFIG.minGuests ||
    selection.guests > BOOKING_CONFIG.maxGuests
  ) {
    return {
      valid: false,
      field: "guests",
      error: BOOKING_CONFIG.messages.invalidGuests,
      nights: 0,
      hasFullRange: false,
    };
  }

  if (checkIn && !isValidIsoDate(checkIn)) {
    return {
      valid: false,
      field: "checkIn",
      error: BOOKING_CONFIG.messages.invalidFormat,
      nights: 0,
      hasFullRange: false,
    };
  }
  if (checkOut && !isValidIsoDate(checkOut)) {
    return {
      valid: false,
      field: "checkOut",
      error: BOOKING_CONFIG.messages.invalidFormat,
      nights: 0,
      hasFullRange: false,
    };
  }
  if (checkIn && !checkOut) {
    return {
      valid: false,
      field: "checkOut",
      error: BOOKING_CONFIG.messages.missingCheckOut,
      nights: 0,
      hasFullRange: false,
    };
  }
  if (!checkIn && checkOut) {
    return {
      valid: false,
      field: "checkIn",
      error: BOOKING_CONFIG.messages.missingCheckIn,
      nights: 0,
      hasFullRange: false,
    };
  }

  if (checkIn && checkIn < todayIso) {
    return {
      valid: false,
      field: "checkIn",
      error: BOOKING_CONFIG.messages.pastDate,
      nights: 0,
      hasFullRange: false,
    };
  }
  if (checkOut && checkOut < todayIso) {
    return {
      valid: false,
      field: "checkOut",
      error: BOOKING_CONFIG.messages.pastDate,
      nights: 0,
      hasFullRange: false,
    };
  }

  if (checkIn && checkOut) {
    const nights = calculateNights(checkIn, checkOut);
    if (nights < 1) {
      return {
        valid: false,
        field: "checkOut",
        error: BOOKING_CONFIG.messages.invalidOrder,
        nights: 0,
        hasFullRange: false,
      };
    }
    return { valid: true, nights, hasFullRange: true };
  }

  return { valid: true, nights: 0, hasFullRange: false };
}

/**
 * Constructs an official Airbnb listing URL using ONLY live-verified params
 * (`check_in`, `check_out`, `adults`). If dates are absent or invalid, safely
 * falls back to the base listing URL (never sending malformed/unsupported data).
 */
export function buildVerifiedAirbnbHandoff(
  selection?: Partial<BookingSelection>,
  todayIso: string = getPropertyTodayIso(),
): { url: string; passedDates: boolean; passedGuests: boolean } {
  const url = new URL(BOOKING_CONFIG.listingUrl);
  const checkIn = selection?.checkIn?.trim() ?? "";
  const checkOut = selection?.checkOut?.trim() ?? "";
  const hasGuests =
    typeof selection?.guests === "number" &&
    Number.isInteger(selection.guests) &&
    selection.guests >= BOOKING_CONFIG.minGuests &&
    selection.guests <= BOOKING_CONFIG.maxGuests;

  let passedDates = false;
  if (
    checkIn &&
    checkOut &&
    isValidIsoDate(checkIn) &&
    isValidIsoDate(checkOut) &&
    checkIn >= todayIso &&
    calculateNights(checkIn, checkOut) >= 1
  ) {
    url.searchParams.set("check_in", checkIn);
    url.searchParams.set("check_out", checkOut);
    passedDates = true;
  }

  let passedGuests = false;
  if (hasGuests && selection?.guests) {
    url.searchParams.set("adults", String(selection.guests));
    passedGuests = true;
  }

  return { url: url.toString(), passedDates, passedGuests };
}

/** Builds a Contact enquiry URL carrying optional validated planning dates/guests. */
export function buildEnquiryHref(
  selection?: Partial<BookingSelection>,
  todayIso: string = getPropertyTodayIso(),
): string {
  const params = new URLSearchParams();
  const checkIn = selection?.checkIn?.trim() ?? "";
  const checkOut = selection?.checkOut?.trim() ?? "";
  if (
    checkIn &&
    checkOut &&
    isValidIsoDate(checkIn) &&
    isValidIsoDate(checkOut) &&
    checkIn >= todayIso &&
    calculateNights(checkIn, checkOut) >= 1
  ) {
    params.set("checkIn", checkIn);
    params.set("checkOut", checkOut);
  }
  if (
    typeof selection?.guests === "number" &&
    selection.guests >= BOOKING_CONFIG.minGuests &&
    selection.guests <= BOOKING_CONFIG.maxGuests
  ) {
    params.set("guests", String(Math.round(selection.guests)));
  }
  const qs = params.toString();
  return qs ? `/contact?${qs}#enquiry-form` : "/contact#enquiry-form";
}

/**
 * Privacy-conscious, zero-PII telemetry hook.
 * Dispatches a local CustomEvent (`manishree:booking`) and pushes to
 * `window.dataLayer` only if the owner later configures analytics. Never sends
 * guest names, emails, phones, or fake booking-confirmation events.
 */
export function trackBookingEvent(
  event: BookingEventName,
  details?: Record<string, string | number | boolean | undefined>,
): void {
  if (typeof window === "undefined") return;
  const payload = {
    event,
    listingId: BOOKING_CONFIG.listingId,
    timestamp: new Date().toISOString(),
    ...(details ?? {}),
  };
  try {
    window.dispatchEvent(new CustomEvent("manishree:booking", { detail: payload }));
    const win = window as unknown as { dataLayer?: Array<Record<string, unknown>> };
    if (Array.isArray(win.dataLayer)) {
      win.dataLayer.push(payload);
    }
  } catch {
    // Telemetry must never interrupt guest booking actions.
  }
}
