import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const repoRoot = process.cwd();
const outDir = fs.mkdtempSync(path.join(os.tmpdir(), "mr-trust-test-"));

try {
  execFileSync(
    path.join(repoRoot, "node_modules/.bin/tsc"),
    [
      path.join(repoRoot, "lib/trust.ts"),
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

  const trust = await import(`file://${path.join(outDir, "trust.js")}`);
  const {
    TRUST_RATING,
    TRUST_SUB_RATINGS,
    TRUST_THEMES,
    APPROVED_TESTIMONIALS,
    HOST_PROFILE,
    getAmenitySummaryStats,
    buildLodgingJsonLd,
  } = trust;

  test("TRUST_RATING discloses manual verification date and stays within 0..5", () => {
    assert.equal(TRUST_RATING.syncMode, "manual");
    assert.match(TRUST_RATING.verifiedAt, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(TRUST_RATING.overall > 0 && TRUST_RATING.overall <= TRUST_RATING.scale);
    assert.ok(TRUST_RATING.reviewCount > 0);
    assert.ok(TRUST_RATING.endorsementDisclaimer.includes("not endorsed by Airbnb"));
  });

  test("All 6 sub-ratings and 8 mention counts are finite and in valid bounds", () => {
    assert.equal(TRUST_SUB_RATINGS.length, 6);
    for (const s of TRUST_SUB_RATINGS) {
      assert.ok(s.score >= 0 && s.score <= 5, `Invalid score for ${s.label}`);
    }
    assert.equal(TRUST_THEMES.length, 8);
    for (const t of TRUST_THEMES) {
      assert.ok(Number.isInteger(t.count) && t.count > 0);
    }
  });

  test("No fabricated guest testimonials or unapproved host portraits exist", () => {
    assert.equal(APPROVED_TESTIMONIALS.length, 0);
    assert.equal(HOST_PROFILE.photoApproved, false);
    assert.equal(HOST_PROFILE.photoSrc, undefined);
    assert.equal(HOST_PROFILE.languages, undefined);
  });

  test("getAmenitySummaryStats derives exact counts from STAY_AMENITY_GROUPS", () => {
    const stats = getAmenitySummaryStats();
    assert.equal(stats.groupCount, 11);
    assert.equal(
      stats.availableCount + stats.uponRequestCount + stats.unavailableCount,
      stats.totalItems,
    );
    assert.ok(stats.availableCount > 0);
    assert.ok(stats.uponRequestCount > 0);
    assert.ok(stats.unavailableCount >= 3); // non-veg cooking, meals, CO alarm
  });

  test("buildLodgingJsonLd emits @graph with Organization, WebSite & LodgingBusiness without fake reviews or private street address", () => {
    const graphRoot = buildLodgingJsonLd();
    assert.ok(Array.isArray(graphRoot["@graph"]));
    const org = graphRoot["@graph"].find((n) => n["@type"] === "Organization");
    const site = graphRoot["@graph"].find((n) => n["@type"] === "WebSite");
    const ld = graphRoot["@graph"].find((n) => n["@type"] === "LodgingBusiness");
    assert.ok(org && site && ld);
    assert.equal("aggregateRating" in ld, false);
    assert.equal("review" in ld, false);
    assert.equal("streetAddress" in ld.address, false);
    assert.equal(ld.numberOfRooms, 2);
    assert.equal(ld.petsAllowed, false);
    assert.equal(ld.checkinTime, "14:00");
    assert.equal(ld.checkoutTime, "10:00");
    assert.ok(Array.isArray(ld.amenityFeature) && ld.amenityFeature.length >= 8);
  });
} finally {
  fs.rmSync(outDir, { recursive: true, force: true });
}
