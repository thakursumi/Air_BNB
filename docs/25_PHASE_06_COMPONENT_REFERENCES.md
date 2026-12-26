# 25 — Phase 06 Component & Market References

All market and component references reviewed for Phase 06 are catalogued below. Zero new npm dependencies were installed — existing `react-day-picker` v10.0.1, `date-fns` v4.4.0, `radix-ui` 1.6.7, `zod` 3.25.76, and `lucide-react` 1.31.0 covered every requirement cleanly.

## 1. Market Benchmarks
| Brand & Exact URL | Observed Principle | Applied to Manishree |
| --- | --- | --- |
| **Airbnb listing** — https://www.airbnb.co.in/rooms/1590674098743485986 | Sticky right-rail card, clear `check_in`/`check_out`/`adults` handoff, instant booking trust | `StayBookingCard`, `buildVerifiedAirbnbHandoff()` |
| **Airbnb** — https://www.airbnb.com/ | Clean range calendar highlighting, concise nights readout, zero visual clutter | `BookingDateRangePicker` |
| **Booking.com** — https://www.booking.com/ | Clear date pairing, mobile bottom sticky bar, structured pre-handoff summary | `MobileBookingBar`, `BookingSummary` |
| **Vrbo** — https://www.vrbo.com/ | Explicit whole-home booking clarity | `"Entire private residence"` in every summary |
| **StayVista / SaffronStays** — https://www.stayvista.com/ · https://www.saffronstays.com/ | Enquiry alternative beside booking button for group/special questions | *"Ask a question about these dates →"* handoff to `/contact#enquiry-form` |
| **Plum Guide / Aman / Six Senses / Oberoi** — https://www.plumguide.com/ · https://www.aman.com/ · https://www.sixsenses.com/en/ · https://www.oberoihotels.com/ | Calm editorial typography, sharp `0px` luxury borders, understated CTA copy | `app/phase06-booking.css` |

## 2. Component Reference Mapping
| Reference & Exact URL | Decision | Rationale |
| --- | --- | --- |
| **React DayPicker** — https://daypicker.dev/ | **Applied (`v10.0.1`)** | Already installed; handles range, month/year nav, leap years, WCAG keyboard nav, `showOutsideDays={false}` |
| **shadcn Calendar & Date Picker / Popover** — https://ui.shadcn.com/docs/components/calendar · https://ui.shadcn.com/docs/components/date-picker · https://ui.shadcn.com/docs/components/popover | **Applied** | Reuses `components/ui/{calendar,popover}.tsx` with `collisionPadding={16}` |
| **Adobe React Aria DateRangePicker** — https://react-spectrum.adobe.com/react-aria/DateRangePicker.html | Evaluated — reference only | Avoids adding duplicate accessibility stack alongside Radix + DayPicker |
| **shadcn Sheet / Drawer / Dialog** — https://ui.shadcn.com/docs/components/sheet · https://www.radix-ui.com/primitives/docs/components/dialog | **Applied (`Sheet`)** | Single `MobileBookingDrawer` (`z-[var(--z-modal)] = 100`) with focus trap, Escape, scroll lock, safe-area inset |
| **React Hook Form / Zod / shadcn Form** — https://zod.dev/ · https://react-hook-form.com/ | **Zod active on `/api/enquiries`** | Pure validation module `lib/booking.ts` avoids unnecessary form-lib weight on compact booking widgets |
| **Sonner / Alert / Skeleton** — https://ui.shadcn.com/docs/components/alert | **Inline `BookingValidationMessage` (`role="alert"`)** | Inline accessible alerts outperform transient toasts for booking errors |
| **Motion / GSAP / React Bits** — https://motion.dev/docs/react | CSS transitions only | Instant responsive booking controls honoring `prefers-reduced-motion` |
