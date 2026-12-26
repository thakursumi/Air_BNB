import { z } from "zod";
import { calculateNights, getPropertyTodayIso, isValidIsoDate } from "./booking";
import { AIRBNB_URL, PROPERTY } from "./site-data";

export const ENQUIRY_CATEGORIES = [
  { id: "general", label: "General question" },
  { id: "availability", label: "Dates & stay planning" },
  { id: "accessibility", label: "Accessibility & mobility" },
  { id: "long-stay", label: "Longer stay (28+ days)" },
  { id: "arrival", label: "Arrival & check-in" },
] as const;

export type EnquiryCategoryId = (typeof ENQUIRY_CATEGORIES)[number]["id"];

export const ENQUIRY_CATEGORY_IDS = ENQUIRY_CATEGORIES.map((c) => c.id) as [
  EnquiryCategoryId,
  ...EnquiryCategoryId[],
];

export const ENQUIRY_MAX_BODY_BYTES = 16_000;

export const enquirySchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, "Please enter your full name (at least 2 characters).")
      .max(100, "Name must be 100 characters or fewer.")
      .regex(/^[^\u0000-\u001F\u007F\r\n]+$/, "Please remove control characters from your name."),
    email: z
      .string()
      .trim()
      .email("Please enter a valid email address.")
      .max(254, "Email address is too long.")
      .regex(/^[^\r\n\u0000-\u001F]+$/, "Invalid characters in email address."),
    phone: z
      .string()
      .trim()
      .min(7, "Please enter a valid contact number.")
      .max(24, "Contact number is too long.")
      .regex(/^[+]?[\d\s().-]+$/, "Use digits and optional +, spaces or hyphens only."),
    category: z.enum(ENQUIRY_CATEGORY_IDS).optional().default("general"),
    checkIn: z.string().trim().optional().default(""),
    checkOut: z.string().trim().optional().default(""),
    guests: z
      .number({ invalid_type_error: "Select a guest count." })
      .int("Guest count must be a whole number.")
      .min(1, "Select at least 1 guest.")
      .max(PROPERTY.maximumGuests, `Maximum ${PROPERTY.maximumGuests} guests permitted.`),
    message: z
      .string()
      .trim()
      .max(1200, "Please keep your message within 1,200 characters.")
      .optional()
      .default(""),
    consent: z.literal(true, {
      errorMap: () => ({
        message: "Please confirm you agree to our enquiry privacy notice.",
      }),
    }),
    website: z.string().max(200).optional().default(""),
  })
  .strict();

export type ValidatedEnquiry = z.infer<typeof enquirySchema>;

export type EnquiryFieldErrors = Partial<
  Record<
    "name" | "email" | "phone" | "category" | "checkIn" | "checkOut" | "guests" | "message" | "consent",
    string
  >
>;

export interface EnquiryValidationOutcome {
  ok: boolean;
  data?: ValidatedEnquiry;
  error?: string;
  fieldErrors: EnquiryFieldErrors;
}

export function validateEnquiryPayload(
  raw: unknown,
  todayIso?: string,
): EnquiryValidationOutcome {
  const parsed = enquirySchema.safeParse(raw);
  if (!parsed.success) {
    const fieldErrors: EnquiryFieldErrors = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0];
      if (typeof key === "string" && !(key in fieldErrors)) {
        fieldErrors[key as keyof EnquiryFieldErrors] = issue.message;
      }
    }
    const firstMsg =
      parsed.error.issues[0]?.message ?? "Please review the required fields and try again.";
    return { ok: false, error: firstMsg, fieldErrors };
  }

  const data = parsed.data;
  const fieldErrors: EnquiryFieldErrors = {};
  const today = todayIso ?? getPropertyTodayIso();

  if (data.checkIn && !isValidIsoDate(data.checkIn)) {
    fieldErrors.checkIn = "Choose a valid check-in date.";
  } else if (data.checkIn && data.checkIn < today) {
    fieldErrors.checkIn = "Check-in date must be today or later.";
  }

  if (data.checkOut && !isValidIsoDate(data.checkOut)) {
    fieldErrors.checkOut = "Choose a valid check-out date.";
  } else if (data.checkOut && data.checkOut < today) {
    fieldErrors.checkOut = "Check-out date must be today or later.";
  }

  if (!fieldErrors.checkIn && !fieldErrors.checkOut) {
    if (data.checkIn && !data.checkOut) {
      fieldErrors.checkOut = "Add a check-out date, or clear check-in if dates are flexible.";
    } else if (!data.checkIn && data.checkOut) {
      fieldErrors.checkIn = "Add a check-in date, or clear check-out if dates are flexible.";
    } else if (data.checkIn && data.checkOut && calculateNights(data.checkIn, data.checkOut) < 1) {
      fieldErrors.checkOut = "Check-out date must be at least one night after check-in.";
    }
  }

  const firstError = Object.values(fieldErrors)[0];
  if (firstError) {
    return { ok: false, error: firstError, fieldErrors };
  }

  return { ok: true, data, fieldErrors: {} };
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function getCategoryLabel(id: EnquiryCategoryId): string {
  return ENQUIRY_CATEGORIES.find((c) => c.id === id)?.label ?? "General question";
}

export function generateEnquiryRef(now = new Date()): string {
  const y = now.getUTCFullYear().toString().slice(-2);
  const m = String(now.getUTCMonth() + 1).padStart(2, "0");
  const d = String(now.getUTCDate()).padStart(2, "0");
  const rand =
    typeof globalThis.crypto?.randomUUID === "function"
      ? globalThis.crypto.randomUUID().slice(0, 6).toUpperCase()
      : Math.random().toString(36).slice(2, 8).toUpperCase();
  return `MR-${y}${m}${d}-${rand}`;
}

export function computeSubmissionSignature(enquiry: ValidatedEnquiry): string {
  return [
    enquiry.email.toLowerCase(),
    enquiry.checkIn,
    enquiry.checkOut,
    String(enquiry.guests),
    enquiry.category,
    enquiry.message.slice(0, 180).toLowerCase(),
  ].join("|");
}

function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n\u0000-\u001F\u007F]+/g, " ").trim();
}

export function buildHostEnquiryEmail(
  enquiry: ValidatedEnquiry,
  referenceId: string,
  submittedAtIso = new Date().toISOString(),
): { subject: string; text: string; html: string } {
  const categoryLabel = getCategoryLabel(enquiry.category);
  const stayDates =
    enquiry.checkIn && enquiry.checkOut
      ? `${enquiry.checkIn} to ${enquiry.checkOut} (${calculateNights(enquiry.checkIn, enquiry.checkOut)} nights)`
      : "Flexible / not specified";

  const safeSubjectName = sanitizeHeaderValue(enquiry.name).slice(0, 60);
  const subject = `[${referenceId}] New stay enquiry · ${safeSubjectName}`;

  const text = [
    `New Manishree Residency Website Enquiry (${referenceId})`,
    "Note: This is an enquiry, NOT a confirmed reservation.",
    "",
    `Category: ${categoryLabel}`,
    `Name: ${enquiry.name}`,
    `Email: ${enquiry.email}`,
    `Phone: ${enquiry.phone}`,
    `Requested dates: ${stayDates}`,
    `Guests: ${enquiry.guests} (entire private residence, max ${PROPERTY.maximumGuests})`,
    `Submitted: ${submittedAtIso}`,
    "",
    "Message:",
    enquiry.message || "(No additional message provided)",
  ].join("\n");

  const esc = escapeHtml;
  const html = `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:24px;background:#f7f1e7;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;color:#2c1f1b;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background:#fffbf6;border:1px solid #d9cab7;">
      <tr>
        <td style="padding:24px 28px;border-bottom:1px solid #e6dacb;">
          <p style="margin:0;font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:#924326;font-weight:600;">New Website Enquiry · Not a Reservation</p>
          <h1 style="margin:8px 0 0;font-size:24px;font-weight:400;color:#2c1f1b;">${esc(PROPERTY.name)}</h1>
          <p style="margin:6px 0 0;font-size:12px;color:#6c5c50;">Reference: <strong>${esc(referenceId)}</strong> · ${esc(submittedAtIso)}</p>
        </td>
      </tr>
      <tr>
        <td style="padding:22px 28px;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="6" style="font-size:14px;border-collapse:collapse;">
            <tr><td style="color:#6c5c50;width:140px;">Category</td><td><strong>${esc(categoryLabel)}</strong></td></tr>
            <tr><td style="color:#6c5c50;">Guest name</td><td>${esc(enquiry.name)}</td></tr>
            <tr><td style="color:#6c5c50;">Email</td><td><a href="mailto:${esc(enquiry.email)}" style="color:#924326;">${esc(enquiry.email)}</a></td></tr>
            <tr><td style="color:#6c5c50;">Phone</td><td>${esc(enquiry.phone)}</td></tr>
            <tr><td style="color:#6c5c50;">Dates</td><td>${esc(stayDates)}</td></tr>
            <tr><td style="color:#6c5c50;">Guests</td><td>${esc(String(enquiry.guests))} (entire ground-floor stay)</td></tr>
          </table>
          <div style="margin-top:18px;padding:14px 16px;background:#f7f1e7;border-left:2px solid #924326;">
            <p style="margin:0 0 6px;font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:#924326;font-weight:600;">Guest message</p>
            <p style="margin:0;font-size:14px;line-height:1.55;white-space:pre-wrap;">${esc(enquiry.message || "(No additional message provided)")}</p>
          </div>
          <p style="margin:18px 0 0;font-size:12px;color:#6c5c50;">Reply directly to this email to respond to ${esc(enquiry.name)}. Bookings, live availability and payments remain on Airbnb.</p>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  return { subject, text, html };
}

export function buildGuestAckEmail(
  enquiry: ValidatedEnquiry,
  referenceId: string,
): { subject: string; text: string; html: string } {
  const stayDates =
    enquiry.checkIn && enquiry.checkOut
      ? `${enquiry.checkIn} to ${enquiry.checkOut}`
      : "Flexible / not specified";

  const subject = `We received your enquiry · ${PROPERTY.name} (${referenceId})`;
  const text = [
    `Hello ${enquiry.name},`,
    "",
    `Your website enquiry (${referenceId}) has been accepted by our delivery system for forwarding to the host.`,
    "Important: This is not a confirmed reservation, and dates are not held.",
    "",
    `Requested dates: ${stayDates}`,
    `Guests: ${enquiry.guests}`,
    "",
    `For live availability, rates and confirmed bookings, visit Airbnb: ${AIRBNB_URL}`,
    "",
    `— ${PROPERTY.name}, ${PROPERTY.neighborhood}`,
  ].join("\n");

  const esc = escapeHtml;
  const html = `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:24px;background:#f7f1e7;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;color:#2c1f1b;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px;margin:0 auto;background:#fffbf6;border:1px solid #d9cab7;">
      <tr>
        <td style="padding:24px 28px;">
          <p style="margin:0;font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:#924326;font-weight:600;">Enquiry Received · Not a Reservation</p>
          <h1 style="margin:8px 0 12px;font-size:24px;font-weight:400;">Thank you, ${esc(enquiry.name)}.</h1>
          <p style="margin:0 0 12px;font-size:14px;line-height:1.6;">Your enquiry (<strong>${esc(referenceId)}</strong>) has been accepted for delivery to the host. Please note that submitting an enquiry does not hold dates or confirm a booking.</p>
          <p style="margin:0 0 14px;font-size:13.5px;color:#52443a;"><strong>Dates:</strong> ${esc(stayDates)} · <strong>Guests:</strong> ${esc(String(enquiry.guests))}</p>
          <p style="margin:0;"><a href="${esc(AIRBNB_URL)}" style="color:#924326;font-weight:600;">View live availability on Airbnb ↗</a></p>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  return { subject, text, html };
}
