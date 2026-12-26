import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";

const repoRoot = process.cwd();
const outDir = fs.mkdtempSync(path.join(repoRoot, ".tmp-enquiry-test-"));

try {
  execFileSync(
    path.join(repoRoot, "node_modules/.bin/tsc"),
    [
      path.join(repoRoot, "lib/enquiry.ts"),
      "--outDir",
      outDir,
      "--module",
      "commonjs",
      "--target",
      "ES2020",
      "--moduleResolution",
      "node",
      "--esModuleInterop",
      "--skipLibCheck",
    ],
    { stdio: "inherit" },
  );

  fs.writeFileSync(path.join(outDir, "package.json"), JSON.stringify({ type: "commonjs" }));
  const mod = await import(`file://${path.join(outDir, "enquiry.js")}`);
  const {
    validateEnquiryPayload,
    escapeHtml,
    generateEnquiryRef,
    computeSubmissionSignature,
    buildHostEnquiryEmail,
    buildGuestAckEmail,
  } = mod;

  const baseValid = {
    name: "Synthetic Guest",
    email: "guest@example.com",
    phone: "+91 98765 43210",
    category: "availability",
    checkIn: "2027-02-15",
    checkOut: "2027-02-18",
    guests: 4,
    message: "Asking about ground-floor step-free access.",
    consent: true,
    website: "",
  };

  test("Accepts valid synthetic enquiry with future dates and guest count <= 8", () => {
    const res = validateEnquiryPayload(baseValid, "2026-12-25");
    assert.equal(res.ok, true);
    assert.equal(res.data.guests, 4);
    assert.equal(res.data.category, "availability");
  });

  test("Rejects missing required fields, malformed email, bad guests, missing consent, and unexpected keys", () => {
    assert.equal(validateEnquiryPayload({ ...baseValid, name: "A" }, "2026-12-25").ok, false);
    assert.equal(validateEnquiryPayload({ ...baseValid, email: "not-an-email" }, "2026-12-25").ok, false);
    assert.equal(validateEnquiryPayload({ ...baseValid, guests: 9 }, "2026-12-25").ok, false);
    assert.equal(validateEnquiryPayload({ ...baseValid, consent: false }, "2026-12-25").ok, false);
    assert.equal(validateEnquiryPayload({ ...baseValid, extraEvilKey: "1" }, "2026-12-25").ok, false);
  });

  test("Rejects oversized message, past dates, partial date pairs, and invalid ranges", () => {
    assert.equal(
      validateEnquiryPayload({ ...baseValid, message: "x".repeat(1201) }, "2026-12-25").ok,
      false,
    );
    assert.equal(
      validateEnquiryPayload({ ...baseValid, checkIn: "2026-12-24", checkOut: "2026-12-26" }, "2026-12-25").ok,
      false,
    );
    assert.equal(
      validateEnquiryPayload({ ...baseValid, checkIn: "2027-02-15", checkOut: "" }, "2026-12-25").ok,
      false,
    );
    assert.equal(
      validateEnquiryPayload({ ...baseValid, checkIn: "2027-02-18", checkOut: "2027-02-15" }, "2026-12-25").ok,
      false,
    );
    assert.equal(
      validateEnquiryPayload({ ...baseValid, checkIn: "2027-02-15", checkOut: "2027-02-15" }, "2026-12-25").ok,
      false,
    );
  });

  test("Blocks header injection (CRLF) and escapes XSS inside HTML email templates", () => {
    const crlf = validateEnquiryPayload({ ...baseValid, name: "Evil\r\nBcc: spam@example.com" }, "2026-12-25");
    assert.equal(crlf.ok, false);

    assert.equal(escapeHtml("<script>alert('x')</script>"), "&lt;script&gt;alert(&#39;x&#39;)&lt;/script&gt;");

    const xssPayload = validateEnquiryPayload(
      { ...baseValid, message: "<img src=x onerror=alert(1)>" },
      "2026-12-25",
    );
    assert.equal(xssPayload.ok, true);
    const ref = generateEnquiryRef(new Date("2026-12-25T10:00:00Z"));
    assert.match(ref, /^MR-261225-[A-Z0-9]{6}$/);

    const hostMail = buildHostEnquiryEmail(xssPayload.data, ref, "2026-12-25T10:00:00Z");
    assert.ok(hostMail.html.includes("&lt;img src=x onerror=alert(1)&gt;"));
    assert.equal(hostMail.html.includes("<img src=x"), false);
    assert.ok(hostMail.text.includes("NOT a confirmed reservation"));

    const ackMail = buildGuestAckEmail(xssPayload.data, ref);
    assert.ok(ackMail.text.includes("not a confirmed reservation"));
    assert.ok(ackMail.html.includes(ref));
  });

  test("Duplicate submission signature matches identical payloads and differs when dates change", () => {
    const a = validateEnquiryPayload(baseValid, "2026-12-25").data;
    const b = validateEnquiryPayload({ ...baseValid, email: "GUEST@example.com" }, "2026-12-25").data;
    const c = validateEnquiryPayload({ ...baseValid, checkOut: "2027-02-19" }, "2026-12-25").data;
    assert.equal(computeSubmissionSignature(a), computeSubmissionSignature(b));
    assert.notEqual(computeSubmissionSignature(a), computeSubmissionSignature(c));
  });
} finally {
  fs.rmSync(outDir, { recursive: true, force: true });
}
