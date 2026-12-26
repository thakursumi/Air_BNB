import { NextRequest, NextResponse } from "next/server";
import { getPropertyTodayIso } from "@/lib/booking";
import {
  ENQUIRY_MAX_BODY_BYTES,
  buildGuestAckEmail,
  buildHostEnquiryEmail,
  computeSubmissionSignature,
  generateEnquiryRef,
  validateEnquiryPayload,
} from "@/lib/enquiry";

export const runtime = "edge";

type RateRecord = { count: number; resetAt: number };
const requestCounts = new Map<string, RateRecord>();
const recentSignatures = new Map<string, number>();

const WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS = 5;
const DUPLICATE_TTL_MS = 2 * 60 * 1000;

function jsonResponse(
  payload: Record<string, unknown>,
  status: number,
) {
  return NextResponse.json(payload, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

function pruneMap<T>(map: Map<string, T>, shouldDelete: (value: T) => boolean, limit = 5000) {
  if (map.size <= limit) return;
  for (const [key, value] of map) {
    if (shouldDelete(value)) map.delete(key);
  }
}

export async function POST(request: NextRequest) {
  // Same-origin / forwarded-origin integrity check (CSRF hardening)
  const origin = request.headers.get("origin");
  const requestOrigin = new URL(request.url).origin;
  const forwardedHost = request.headers.get("x-forwarded-host")?.split(",")[0]?.trim();
  const forwardedProto =
    request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim() || "https";
  const expectedForwardedOrigin = forwardedHost
    ? `${forwardedProto}://${forwardedHost}`
    : null;
  if (origin && origin !== requestOrigin && origin !== expectedForwardedOrigin) {
    return jsonResponse(
      { ok: false, code: "forbidden_origin", message: "This request could not be accepted." },
      403,
    );
  }

  let body: unknown;
  try {
    const rawBody = await request.text();
    if (rawBody.length > ENQUIRY_MAX_BODY_BYTES) {
      return jsonResponse(
        { ok: false, code: "payload_too_large", message: "Your message is too long." },
        413,
      );
    }
    body = JSON.parse(rawBody);
  } catch {
    return jsonResponse(
      { ok: false, code: "invalid_json", message: "Please send a valid enquiry." },
      400,
    );
  }

  const todayIso = getPropertyTodayIso();
  const outcome = validateEnquiryPayload(body, todayIso);
  if (!outcome.ok || !outcome.data) {
    return jsonResponse(
      {
        ok: false,
        code: "validation_error",
        message: outcome.error ?? "Please review the required fields and try again.",
        fieldErrors: outcome.fieldErrors,
      },
      400,
    );
  }
  const enquiry = outcome.data;

  // Filled honeypot is accepted silently so automated spam does not learn the filter.
  if (enquiry.website) {
    return jsonResponse({ ok: true, code: "accepted" }, 202);
  }

  const now = Date.now();

  // Best-effort per-isolate rate limiting (note: non-distributed on serverless isolates)
  const forwarded =
    request.headers.get("cf-connecting-ip") ||
    request.headers.get("x-forwarded-for") ||
    "unknown";
  const ipKey = forwarded.split(",")[0].trim().slice(0, 64);
  pruneMap(requestCounts, (rec) => now > rec.resetAt);
  const existingRate = requestCounts.get(ipKey);
  if (existingRate && now > existingRate.resetAt) {
    requestCounts.delete(ipKey);
  }
  const activeRate = requestCounts.get(ipKey);
  if (activeRate && activeRate.count >= MAX_REQUESTS) {
    return jsonResponse(
      {
        ok: false,
        code: "rate_limited",
        message: "Please wait a few minutes before sending another enquiry.",
      },
      429,
    );
  }

  // Best-effort duplicate-submission guard (2-minute TTL within isolate)
  pruneMap(recentSignatures, (expiresAt) => now > expiresAt);
  const signature = computeSubmissionSignature(enquiry);
  const sigExpiry = recentSignatures.get(signature);
  if (sigExpiry && now < sigExpiry) {
    return jsonResponse(
      {
        ok: false,
        code: "duplicate_submission",
        message:
          "This enquiry was just received. Please wait a couple of minutes before resubmitting.",
      },
      409,
    );
  }

  // Check server-only email provider configuration BEFORE claiming acceptance
  const apiKey = process.env.RESEND_API_KEY;
  const recipient = process.env.ENQUIRY_TO_EMAIL;
  const sender = process.env.ENQUIRY_FROM_EMAIL;
  if (!apiKey || !recipient || !sender) {
    console.info("[enquiries] provider_unconfigured", { status: 503 });
    return jsonResponse(
      {
        ok: false,
        code: "provider_unconfigured",
        message:
          "Enquiry email delivery is not configured yet. Please book or message the host directly on Airbnb.",
      },
      503,
    );
  }

  // Count attempt against rate limit only when proceeding to provider delivery
  requestCounts.set(
    ipKey,
    activeRate
      ? { count: activeRate.count + 1, resetAt: activeRate.resetAt }
      : { count: 1, resetAt: now + WINDOW_MS },
  );

  const referenceId = generateEnquiryRef(new Date(now));
  const hostEmail = buildHostEnquiryEmail(enquiry, referenceId, new Date(now).toISOString());

  try {
    const providerRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: sender,
        to: [recipient],
        reply_to: enquiry.email,
        subject: hostEmail.subject,
        text: hostEmail.text,
        html: hostEmail.html,
      }),
      signal: AbortSignal.timeout(10000),
    });

    if (!providerRes.ok) {
      console.error("[enquiries] provider_rejected", {
        ref: referenceId,
        providerStatus: providerRes.status,
      });
      return jsonResponse(
        {
          ok: false,
          code: "provider_error",
          message:
            "We could not hand your enquiry to the email service just now. Please try again shortly or message the host on Airbnb.",
        },
        502,
      );
    }

    recentSignatures.set(signature, now + DUPLICATE_TTL_MS);

    // Optional guest acknowledgement ONLY when explicitly enabled AND host mail accepted
    let ackAccepted = false;
    if (process.env.ENQUIRY_SEND_ACK === "true") {
      try {
        const ackEmail = buildGuestAckEmail(enquiry, referenceId);
        const ackRes = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${apiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: sender,
            to: [enquiry.email],
            subject: ackEmail.subject,
            text: ackEmail.text,
            html: ackEmail.html,
          }),
          signal: AbortSignal.timeout(8000),
        });
        ackAccepted = ackRes.ok;
      } catch {
        ackAccepted = false;
      }
    }

    console.info("[enquiries] accepted_by_provider", {
      ref: referenceId,
      ackAccepted,
    });

    return jsonResponse(
      {
        ok: true,
        code: "accepted",
        referenceId,
        ackAccepted,
        message:
          "Your enquiry has been accepted by the email delivery service for forwarding to the host. It is not a confirmed reservation.",
      },
      200,
    );
  } catch {
    console.error("[enquiries] network_or_timeout", { ref: referenceId });
    return jsonResponse(
      {
        ok: false,
        code: "provider_timeout",
        message:
          "The email service did not respond in time. Please retry or message the host on Airbnb.",
      },
      502,
    );
  }
}
