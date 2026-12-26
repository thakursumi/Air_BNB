/**
 * Manishree Residency — Phase 06 Automated Booking Logic Test Suite
 * Compiles lib/booking.ts + lib/site-data.ts with TypeScript into a temporary
 * directory and executes Node's native test runner against the real functions.
 * Run with: node scripts/test-booking.mjs
 */

import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import test from "node:test";

const rootDir = process.cwd();
const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "mr-booking-test-"));

// Compile real TS source cleanly as CommonJS/ESM pair for Node 20+
execFileSync(
  path.join(rootDir, "node_modules", ".bin", "tsc"),
  [
    path.join(rootDir, "lib", "booking.ts"),
    path.join(rootDir, "lib", "site-data.ts"),
    "--outDir", tmpDir,
    "--module", "commonjs",
    "--target", "ES2020",
    "--moduleResolution", "node",
    "--esModuleInterop", "true",
    "--skipLibCheck", "true",
  ],
  { stdio: "inherit" },
);

// Rewrite `@/lib/site-data` path alias inside compiled booking.js
const bookingJsPath = path.join(tmpDir, "booking.js");
const rawJs = fs.readFileSync(bookingJsPath, "utf8");
fs.writeFileSync(
  bookingJsPath,
  rawJs.replace('require("@/lib/site-data")', 'require("./site-data")'),
);
fs.writeFileSync(path.join(tmpDir, "package.json"), JSON.stringify({ type: "commonjs" }));

const {
  BOOKING_CONFIG,
  buildEnquiryHref,
  buildVerifiedAirbnbHandoff,
  calculateNights,
  clampGuestCount,
  formatLocalDateToIso,
  formatReadableIsoDate,
  getPropertyTodayIso,
  isValidIsoDate,
  parseIsoToLocalDate,
  validateBookingSelection,
} = await import(pathToFileURL(bookingJsPath).href);

test("IST timezone boundary (00:00–05:30 IST advances ahead of UTC)", () => {
  // 2026-12-25T20:00:00Z is 2026-12-26 01:30 IST
  const lateUtc = new Date("2026-12-25T20:00:00.000Z");
  assert.equal(getPropertyTodayIso(lateUtc), "2026-12-26");
  // 2026-12-25T18:29:59Z is 2026-12-25 23:59:59 IST
  const beforeIstMidnight = new Date("2026-12-25T18:29:59.000Z");
  assert.equal(getPropertyTodayIso(beforeIstMidnight), "2026-12-25");
});

test("ISO date validation handles leap years and rejects malformed strings", () => {
  assert.equal(isValidIsoDate("2028-02-29"), true); // leap year
  assert.equal(isValidIsoDate("2027-02-29"), false); // non-leap year
  assert.equal(isValidIsoDate("2026-04-31"), false); // April has 30 days
  assert.equal(isValidIsoDate("2026-13-01"), false);
  assert.equal(isValidIsoDate("not-a-date"), false);
  assert.equal(isValidIsoDate("2026/12/31"), false);
  assert.equal(isValidIsoDate(""), false);
});

test("Local Date round-trip causes zero UTC off-by-one drift", () => {
  const parsed = parseIsoToLocalDate("2027-02-15");
  assert.ok(parsed instanceof Date);
  assert.equal(formatLocalDateToIso(parsed), "2027-02-15");
  assert.equal(formatReadableIsoDate("2027-02-15"), "15 Feb 2027");
});

test("calculateNights handles month rollover, year rollover, leap year, and invalid order", () => {
  assert.equal(calculateNights("2026-12-30", "2027-01-03"), 4);
  assert.equal(calculateNights("2028-02-27", "2028-03-01"), 3); // includes Feb 29
  assert.equal(calculateNights("2027-02-27", "2027-03-01"), 2); // non-leap
  assert.equal(calculateNights("2027-02-15", "2027-02-15"), 0); // same day
  assert.equal(calculateNights("2027-02-20", "2027-02-15"), 0); // reversed
});

test("validateBookingSelection enforces IST today, pairing, ordering, and max capacity", () => {
  const today = "2026-12-25";

  assert.deepEqual(
    validateBookingSelection({ checkIn: "", checkOut: "", guests: 2 }, today),
    { valid: true, nights: 0, hasFullRange: false },
  );
  assert.deepEqual(
    validateBookingSelection({ checkIn: "2027-01-12", checkOut: "2027-01-14", guests: 8 }, today),
    { valid: true, nights: 2, hasFullRange: true },
  );
  assert.equal(
    validateBookingSelection({ checkIn: "2027-01-12", checkOut: "", guests: 2 }, today).field,
    "checkOut",
  );
  assert.equal(
    validateBookingSelection({ checkIn: "", checkOut: "2027-01-14", guests: 2 }, today).field,
    "checkIn",
  );
  assert.equal(
    validateBookingSelection({ checkIn: "2026-12-24", checkOut: "2026-12-26", guests: 2 }, today).error,
    BOOKING_CONFIG.messages.pastDate,
  );
  assert.equal(
    validateBookingSelection({ checkIn: "2027-01-15", checkOut: "2027-01-15", guests: 2 }, today).error,
    BOOKING_CONFIG.messages.invalidOrder,
  );
  assert.equal(
    validateBookingSelection({ checkIn: "2027-01-15", checkOut: "2027-01-12", guests: 2 }, today).error,
    BOOKING_CONFIG.messages.invalidOrder,
  );
  assert.equal(
    validateBookingSelection({ checkIn: "2027-02-29", checkOut: "2027-03-02", guests: 2 }, today).error,
    BOOKING_CONFIG.messages.invalidFormat,
  );
  assert.equal(
    validateBookingSelection({ checkIn: "", checkOut: "", guests: 0 }, today).field,
    "guests",
  );
  assert.equal(
    validateBookingSelection({ checkIn: "", checkOut: "", guests: 9 }, today).field,
    "guests",
  );
  assert.equal(clampGuestCount(0), 1);
  assert.equal(clampGuestCount(99), 8);
});

test("buildVerifiedAirbnbHandoff passes only verified params and falls back safely", () => {
  const today = "2026-12-25";
  const valid = buildVerifiedAirbnbHandoff(
    { checkIn: "2027-02-10", checkOut: "2027-02-12", guests: 4 },
    today,
  );
  assert.equal(valid.passedDates, true);
  assert.equal(valid.passedGuests, true);
  const parsed = new URL(valid.url);
  assert.equal(parsed.origin + parsed.pathname, BOOKING_CONFIG.listingUrl);
  assert.equal(parsed.searchParams.get("check_in"), "2027-02-10");
  assert.equal(parsed.searchParams.get("check_out"), "2027-02-12");
  assert.equal(parsed.searchParams.get("adults"), "4");
  assert.equal(parsed.searchParams.get("children"), null);
  assert.equal(parsed.searchParams.get("pets"), null);

  // Invalid / past dates safely omit date params rather than forwarding garbage
  const fallback = buildVerifiedAirbnbHandoff(
    { checkIn: "2026-01-01", checkOut: "2026-01-03", guests: 99 },
    today,
  );
  assert.equal(fallback.passedDates, false);
  assert.equal(fallback.passedGuests, false);
  assert.equal(fallback.url, BOOKING_CONFIG.listingUrl);
});

test("buildEnquiryHref carries valid dates/guests into /contact#enquiry-form", () => {
  const today = "2026-12-25";
  assert.equal(
    buildEnquiryHref({ checkIn: "2027-03-01", checkOut: "2027-03-04", guests: 5 }, today),
    "/contact?checkIn=2027-03-01&checkOut=2027-03-04&guests=5#enquiry-form",
  );
  assert.equal(
    buildEnquiryHref({ checkIn: "2026-01-01", checkOut: "2026-01-02", guests: 2 }, today),
    "/contact?guests=2#enquiry-form",
  );
});

process.on("exit", () => {
  fs.rmSync(tmpDir, { recursive: true, force: true });
});
