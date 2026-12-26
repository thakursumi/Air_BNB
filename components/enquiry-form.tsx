"use client";

import { FormEvent, useEffect, useState, useSyncExternalStore } from "react";
import {
  BOOKING_CONFIG,
  buildVerifiedAirbnbHandoff,
  calculateNights,
  clampGuestCount,
  getPropertyTodayIso,
  isValidIsoDate,
  trackBookingEvent,
} from "@/lib/booking";
import {
  ENQUIRY_CATEGORIES,
  validateEnquiryPayload,
  type EnquiryCategoryId,
  type EnquiryFieldErrors,
} from "@/lib/enquiry";
import { AIRBNB_URL, PROPERTY } from "@/lib/site-data";
import { useBooking } from "@/components/booking/booking-context";

type FormState =
  | "idle"
  | "sending"
  | "sent"
  | "configuration"
  | "error"
  | "limited"
  | "duplicate";

const emptySubscribe = () => () => {};

export function EnquiryForm() {
  const { selection, setDates, setGuests } = useBooking();
  const [state, setState] = useState<FormState>("idle");
  const [feedback, setFeedback] = useState("");
  const [referenceId, setReferenceId] = useState("");
  const [fieldErrors, setFieldErrors] = useState<EnquiryFieldErrors>({});

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [category, setCategory] = useState<EnquiryCategoryId>("general");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guestsValue, setGuestsValue] = useState(2);
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);

  const today = useSyncExternalStore(emptySubscribe, () => getPropertyTodayIso(), () => "");

  // Carry dates & guests smoothly from URL params or shared booking draft once on mount
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const todayIso = getPropertyTodayIso();
    const urlIn = params.get("checkIn") ?? "";
    const urlOut = params.get("checkOut") ?? "";
    const urlGuests = params.get("guests");

    const raf = window.requestAnimationFrame(() => {
      if (urlIn && isValidIsoDate(urlIn) && urlIn >= todayIso) {
        setCheckIn(urlIn);
        if (urlOut && isValidIsoDate(urlOut) && calculateNights(urlIn, urlOut) >= 1) {
          setCheckOut(urlOut);
          setDates(urlIn, urlOut);
        }
      } else if (selection.checkIn) {
        setCheckIn(selection.checkIn);
        if (selection.checkOut) setCheckOut(selection.checkOut);
      }

      if (urlGuests !== null) {
        const clamped = clampGuestCount(Number(urlGuests));
        setGuestsValue(clamped);
        setGuests(clamped);
      } else {
        setGuestsValue(selection.guests);
      }
    });
    return () => window.cancelAnimationFrame(raf);
    // Run only once on mount to avoid overwriting user edits
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function clearFieldError(field: keyof EnquiryFieldErrors) {
    setFieldErrors((prev) => {
      if (!(field in prev)) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "sending") return;

    const formData = new FormData(event.currentTarget);
    const payload = {
      name,
      email,
      phone,
      category,
      checkIn,
      checkOut,
      guests: guestsValue,
      message,
      consent,
      website: String(formData.get("website") ?? ""),
    };

    const clientCheck = validateEnquiryPayload(payload, today || getPropertyTodayIso());
    if (!clientCheck.ok) {
      setFieldErrors(clientCheck.fieldErrors);
      setState("error");
      setFeedback(clientCheck.error ?? "Please review the highlighted fields.");
      return;
    }

    setFieldErrors({});
    setState("sending");
    setFeedback("");
    trackBookingEvent("enquiry_cta_clicked", { source: "contact-form-submit" });

    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result: {
        message?: string;
        referenceId?: string;
        fieldErrors?: EnquiryFieldErrors;
      } = await response.json();

      if (response.status === 503) {
        setState("configuration");
        setFeedback(
          result.message || "Enquiry email delivery has not been configured yet.",
        );
      } else if (response.status === 429) {
        setState("limited");
        setFeedback(
          result.message || "Please wait a few minutes before sending another enquiry.",
        );
      } else if (response.status === 409) {
        setState("duplicate");
        setFeedback(
          result.message ||
            "This enquiry was just received. Please wait a couple of minutes before resubmitting.",
        );
      } else if (!response.ok) {
        if (result.fieldErrors) setFieldErrors(result.fieldErrors);
        setState("error");
        setFeedback(result.message || "Please review your details and try again.");
      } else {
        setReferenceId(result.referenceId ?? "");
        setState("sent");
        setFeedback(
          result.message ||
            "Your enquiry has been accepted by the delivery service for forwarding to the host. It is not a confirmed reservation.",
        );
        setName("");
        setEmail("");
        setPhone("");
        setCategory("general");
        setCheckIn("");
        setCheckOut("");
        setGuestsValue(2);
        setMessage("");
        setConsent(false);
      }
    } catch {
      setState("error");
      setFeedback(
        "We could not reach the enquiry service just now. Your details are still here — retry or use Airbnb for a confirmed booking.",
      );
    }
  }

  const airbnbFallbackUrl = buildVerifiedAirbnbHandoff(
    { checkIn, checkOut, guests: guestsValue },
    today || undefined,
  ).url;

  return (
    <div id="enquiry-form" className="enquiry-form-shell scroll-mt-28">
      {state === "sent" ? (
        <div className="form-success" role="status" aria-live="polite">
          <span className="success-mark" aria-hidden="true">✓</span>
          <p className="eyebrow">Enquiry accepted</p>
          <h3>Your note is queued for the host.</h3>
          <p>{feedback}</p>
          {referenceId && (
            <span className="form-reference-tag">Reference: {referenceId}</span>
          )}
          <div className="mt-5 flex flex-wrap items-center gap-5">
            <a
              className="text-link"
              href={airbnbFallbackUrl || AIRBNB_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-booking-cta="enquiry-success-airbnb"
            >
              Continue to Airbnb ↗
            </a>
            <button
              type="button"
              className="trust-review-expand text-[var(--mr-espresso)]"
              onClick={() => {
                setState("idle");
                setFeedback("");
                setReferenceId("");
              }}
            >
              Send another question
            </button>
          </div>
        </div>
      ) : (
        <form className="enquiry-form" noValidate onSubmit={submit}>
          <div className="form-intro">
            <p className="eyebrow">A note to your host</p>
            <h3>Tell us a little about your stay.</h3>
            <p>{BOOKING_CONFIG.messages.enquiryDisclaimer}</p>
          </div>

          <div className="form-grid">
            <label className="form-field" htmlFor="enq-name">
              <span>Full name <i aria-hidden="true">*</i></span>
              <input
                id="enq-name"
                name="name"
                type="text"
                autoComplete="name"
                maxLength={100}
                required
                value={name}
                aria-invalid={Boolean(fieldErrors.name)}
                aria-describedby={fieldErrors.name ? "enq-name-err" : undefined}
                onChange={(e) => {
                  setName(e.target.value);
                  clearFieldError("name");
                }}
              />
              {fieldErrors.name && (
                <span id="enq-name-err" className="form-field-error" role="alert">
                  {fieldErrors.name}
                </span>
              )}
            </label>

            <label className="form-field" htmlFor="enq-email">
              <span>Email address <i aria-hidden="true">*</i></span>
              <input
                id="enq-email"
                name="email"
                type="email"
                autoComplete="email"
                inputMode="email"
                maxLength={254}
                required
                value={email}
                aria-invalid={Boolean(fieldErrors.email)}
                aria-describedby={fieldErrors.email ? "enq-email-err" : undefined}
                onChange={(e) => {
                  setEmail(e.target.value);
                  clearFieldError("email");
                }}
              />
              {fieldErrors.email && (
                <span id="enq-email-err" className="form-field-error" role="alert">
                  {fieldErrors.email}
                </span>
              )}
            </label>

            <label className="form-field" htmlFor="enq-phone">
              <span>Contact number <i aria-hidden="true">*</i></span>
              <input
                id="enq-phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                inputMode="tel"
                placeholder="+91"
                maxLength={24}
                required
                value={phone}
                aria-invalid={Boolean(fieldErrors.phone)}
                aria-describedby={fieldErrors.phone ? "enq-phone-err" : undefined}
                onChange={(e) => {
                  setPhone(e.target.value);
                  clearFieldError("phone");
                }}
              />
              {fieldErrors.phone && (
                <span id="enq-phone-err" className="form-field-error" role="alert">
                  {fieldErrors.phone}
                </span>
              )}
            </label>

            <label className="form-field" htmlFor="enq-category">
              <span>Enquiry topic</span>
              <select
                id="enq-category"
                name="category"
                value={category}
                onChange={(e) => setCategory(e.target.value as EnquiryCategoryId)}
              >
                {ENQUIRY_CATEGORIES.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="form-field" htmlFor="enq-guests">
              <span>Guests (entire stay)</span>
              <select
                id="enq-guests"
                name="guests"
                value={guestsValue}
                aria-invalid={Boolean(fieldErrors.guests)}
                aria-describedby={fieldErrors.guests ? "enq-guests-err" : undefined}
                onChange={(event) => {
                  const next = clampGuestCount(Number(event.target.value));
                  setGuestsValue(next);
                  setGuests(next);
                  clearFieldError("guests");
                }}
              >
                {Array.from({ length: PROPERTY.maximumGuests }, (_, index) => index + 1).map((value) => (
                  <option key={value} value={value}>
                    {value} {value === 1 ? "guest" : "guests"}
                  </option>
                ))}
              </select>
              {fieldErrors.guests && (
                <span id="enq-guests-err" className="form-field-error" role="alert">
                  {fieldErrors.guests}
                </span>
              )}
            </label>

            <label className="form-field" htmlFor="enq-checkin">
              <span>Check in (optional)</span>
              <input
                id="enq-checkin"
                name="checkIn"
                type="date"
                min={today || undefined}
                value={checkIn}
                aria-invalid={Boolean(fieldErrors.checkIn)}
                aria-describedby={fieldErrors.checkIn ? "enq-checkin-err" : undefined}
                onChange={(event) => {
                  setCheckIn(event.target.value);
                  setDates(event.target.value, checkOut);
                  clearFieldError("checkIn");
                  clearFieldError("checkOut");
                }}
              />
              {fieldErrors.checkIn && (
                <span id="enq-checkin-err" className="form-field-error" role="alert">
                  {fieldErrors.checkIn}
                </span>
              )}
            </label>

            <label className="form-field" htmlFor="enq-checkout">
              <span>Check out (optional)</span>
              <input
                id="enq-checkout"
                name="checkOut"
                type="date"
                min={checkIn || today || undefined}
                value={checkOut}
                aria-invalid={Boolean(fieldErrors.checkOut)}
                aria-describedby={fieldErrors.checkOut ? "enq-checkout-err" : undefined}
                onChange={(event) => {
                  setCheckOut(event.target.value);
                  setDates(checkIn, event.target.value);
                  clearFieldError("checkOut");
                  clearFieldError("checkIn");
                }}
              />
              {fieldErrors.checkOut && (
                <span id="enq-checkout-err" className="form-field-error" role="alert">
                  {fieldErrors.checkOut}
                </span>
              )}
            </label>

            <label className="form-field form-field-wide" htmlFor="enq-message">
              <span className="form-field-label-row">
                <span>Your message (optional)</span>
                <span className="contact-char-count" aria-live="off">
                  {message.length} / 1,200
                </span>
              </span>
              <textarea
                id="enq-message"
                name="message"
                rows={4}
                maxLength={1200}
                value={message}
                aria-invalid={Boolean(fieldErrors.message)}
                aria-describedby={fieldErrors.message ? "enq-message-err" : undefined}
                placeholder="Share accessibility questions, longer-stay dates, arrival details or anything else that helps us welcome you."
                onChange={(e) => {
                  setMessage(e.target.value);
                  clearFieldError("message");
                }}
              />
              {fieldErrors.message && (
                <span id="enq-message-err" className="form-field-error" role="alert">
                  {fieldErrors.message}
                </span>
              )}
            </label>
          </div>

          <label className="honeypot" aria-hidden="true">
            Website
            <input name="website" type="text" tabIndex={-1} autoComplete="off" />
          </label>

          <div className="consent-field-wrap">
            <label className="consent-field" htmlFor="enq-consent">
              <input
                id="enq-consent"
                name="consent"
                type="checkbox"
                checked={consent}
                aria-invalid={Boolean(fieldErrors.consent)}
                aria-describedby={fieldErrors.consent ? "enq-consent-err" : undefined}
                onChange={(e) => {
                  setConsent(e.target.checked);
                  clearFieldError("consent");
                }}
              />
              <span>
                I agree that my details may be used to reply to this enquiry. Enquiries are not saved in a website database.
              </span>
            </label>
            {fieldErrors.consent && (
              <span id="enq-consent-err" className="form-field-error" role="alert">
                {fieldErrors.consent}
              </span>
            )}
          </div>

          <div className="form-submit-row">
            <button
              className="button button-dark"
              type="submit"
              disabled={state === "sending"}
            >
              {state === "sending" ? "Submitting enquiry…" : "Send an enquiry"}
              {state !== "sending" && <span aria-hidden="true">↗</span>}
            </button>
            <p className="form-privacy-note">
              No payment details are collected. An enquiry is not a reservation.
            </p>
          </div>

          {feedback && (
            <div
              className={
                state === "configuration"
                  ? "form-feedback is-configuration"
                  : state === "limited" || state === "duplicate"
                    ? "form-feedback is-limited"
                    : "form-feedback is-error"
              }
              role="alert"
              aria-live="polite"
            >
              <p>{feedback}</p>
              {(state === "configuration" || state === "error") && (
                <a
                  href={airbnbFallbackUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-booking-cta="enquiry-fallback-airbnb"
                >
                  Book or message the host on Airbnb ↗
                </a>
              )}
            </div>
          )}
        </form>
      )}
    </div>
  );
}
