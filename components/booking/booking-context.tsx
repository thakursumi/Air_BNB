"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import {
  BOOKING_CONFIG,
  calculateNights,
  clampGuestCount,
  getPropertyTodayIso,
  isValidIsoDate,
  trackBookingEvent,
  validateBookingSelection,
  type BookingSelection,
  type BookingValidationResult,
} from "@/lib/booking";

interface BookingContextValue {
  selection: BookingSelection;
  todayIso: string;
  nights: number;
  hasFullRange: boolean;
  validation: BookingValidationResult;
  drawerOpen: boolean;
  setDates: (checkIn: string, checkOut: string) => void;
  setGuests: (guests: number) => void;
  clearDates: () => void;
  openDrawer: (source?: string) => void;
  closeDrawer: () => void;
  restoreDrawerTriggerFocus: () => void;
}

const DEFAULT_SELECTION: BookingSelection = {
  checkIn: "",
  checkOut: "",
  guests: 2,
};

const BookingContext = createContext<BookingContextValue | null>(null);
const emptySubscribe = () => () => {};

function readStoredSelection(todayIso: string): BookingSelection {
  if (typeof window === "undefined") return DEFAULT_SELECTION;
  try {
    const raw = window.sessionStorage.getItem(BOOKING_CONFIG.storageKey);
    if (!raw) return DEFAULT_SELECTION;
    const parsed = JSON.parse(raw) as Partial<BookingSelection>;
    const guests = clampGuestCount(Number(parsed.guests ?? 2));
    const checkIn = typeof parsed.checkIn === "string" ? parsed.checkIn : "";
    const checkOut = typeof parsed.checkOut === "string" ? parsed.checkOut : "";

    // Discard malformed or expired past dates automatically.
    const validIn =
      checkIn && isValidIsoDate(checkIn) && checkIn >= todayIso ? checkIn : "";
    const validOut =
      validIn &&
      checkOut &&
      isValidIsoDate(checkOut) &&
      checkOut >= todayIso &&
      calculateNights(validIn, checkOut) >= 1
        ? checkOut
        : "";

    return { checkIn: validIn, checkOut: validOut, guests };
  } catch {
    return DEFAULT_SELECTION;
  }
}

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [selection, setSelection] = useState<BookingSelection>(DEFAULT_SELECTION);
  const [hydrated, setHydrated] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const lastDrawerTriggerRef = useRef<HTMLElement | null>(null);

  const todayIso = useSyncExternalStore(
    emptySubscribe,
    () => getPropertyTodayIso(),
    () => "",
  );

  // Hydrate saved draft dates safely on client mount (discards past/malformed values)
  useEffect(() => {
    const currentToday = getPropertyTodayIso();
    const restored = readStoredSelection(currentToday);
    const raf = window.requestAnimationFrame(() => {
      setSelection(restored);
      setHydrated(true);
    });
    return () => window.cancelAnimationFrame(raf);
  }, []);

  // Persist non-PII draft selection to sessionStorage
  useEffect(() => {
    if (!hydrated || typeof window === "undefined") return;
    try {
      window.sessionStorage.setItem(
        BOOKING_CONFIG.storageKey,
        JSON.stringify(selection),
      );
    } catch {
      // Storage may be unavailable in strict private browsing modes
    }
  }, [hydrated, selection]);

  // Single sitewide delegated listener for all [data-booking-cta] clicks (zero extra JS on Server Components)
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target instanceof Element ? event.target : null;
      const cta = target?.closest<HTMLElement>("[data-booking-cta]");
      if (!cta) return;
      const label = cta.getAttribute("data-booking-cta") ?? "unknown";
      trackBookingEvent("booking_cta_clicked", { source: label });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const setDates = useCallback((checkIn: string, checkOut: string) => {
    setSelection((prev) => ({ ...prev, checkIn, checkOut }));
    if (checkIn && checkOut && calculateNights(checkIn, checkOut) >= 1) {
      trackBookingEvent("date_range_selected", {
        nights: calculateNights(checkIn, checkOut),
      });
    }
  }, []);

  const setGuests = useCallback((raw: number) => {
    const next = clampGuestCount(raw);
    setSelection((prev) => {
      if (prev.guests === next) return prev;
      trackBookingEvent("guest_count_changed", { guests: next });
      return { ...prev, guests: next };
    });
  }, []);

  const clearDates = useCallback(() => {
    setSelection((prev) => ({ ...prev, checkIn: "", checkOut: "" }));
  }, []);

  const openDrawer = useCallback((source = "sticky-bar") => {
    if (typeof document !== "undefined" && document.activeElement instanceof HTMLElement) {
      lastDrawerTriggerRef.current = document.activeElement;
    }
    setDrawerOpen(true);
    trackBookingEvent("reservation_widget_opened", { source });
  }, []);

  const closeDrawer = useCallback(() => {
    setDrawerOpen(false);
  }, []);

  const restoreDrawerTriggerFocus = useCallback(() => {
    const el = lastDrawerTriggerRef.current;
    lastDrawerTriggerRef.current = null;
    if (!el || !el.isConnected) return;
    window.requestAnimationFrame(() => {
      if (el.isConnected && el.getAttribute("tabindex") !== "-1") {
        el.focus({ preventScroll: true });
      }
    });
  }, []);

  const validation = useMemo(
    () =>
      todayIso
        ? validateBookingSelection(selection, todayIso)
        : { valid: true, nights: 0, hasFullRange: false },
    [selection, todayIso],
  );

  const value = useMemo<BookingContextValue>(
    () => ({
      selection,
      todayIso,
      nights: validation.nights,
      hasFullRange: validation.hasFullRange,
      validation,
      drawerOpen,
      setDates,
      setGuests,
      clearDates,
      openDrawer,
      closeDrawer,
      restoreDrawerTriggerFocus,
    }),
    [
      selection,
      todayIso,
      validation,
      drawerOpen,
      setDates,
      setGuests,
      clearDates,
      openDrawer,
      closeDrawer,
      restoreDrawerTriggerFocus,
    ],
  );

  return (
    <BookingContext.Provider value={value}>{children}</BookingContext.Provider>
  );
}

export function useBooking(): BookingContextValue {
  const ctx = useContext(BookingContext);
  if (!ctx) {
    throw new Error("useBooking must be used within a <BookingProvider />");
  }
  return ctx;
}
