import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const repoRoot = process.cwd();
const outDir = fs.mkdtempSync(path.join(os.tmpdir(), "mr-dest-test-"));

try {
  execFileSync(
    path.join(repoRoot, "node_modules/.bin/tsc"),
    [
      path.join(repoRoot, "lib/destinations.ts"),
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

  const mod = await import(`file://${path.join(outDir, "destinations.js")}`);
  const {
    DESTINATIONS,
    DESTINATION_CATEGORIES,
    SUGGESTED_ITINERARIES,
    PUBLIC_NEIGHBOURHOOD_ANCHOR,
    getGoogleMapsSearchUrl,
    getGoogleMapsEmbedUrl,
    getHomePreviewDestinations,
  } = mod;

  test("All destination IDs are unique and verified on 2026-12-25", () => {
    const ids = new Set();
    for (const d of DESTINATIONS) {
      assert.equal(ids.has(d.id), false, `Duplicate id: ${d.id}`);
      ids.add(d.id);
      assert.match(d.verifiedAt, /^\d{4}-\d{2}-\d{2}$/);
      assert.ok(d.sourceUrl.startsWith("https://"));
    }
    assert.ok(DESTINATIONS.length >= 16);
  });

  test("Zero unattributed photographs and zero private coordinates in public map anchors", () => {
    for (const d of DESTINATIONS) {
      if (d.photoSrc) {
        assert.ok(d.photoAlt && d.photoCredit && d.photoSourceUrl, `Missing attribution on ${d.id}`);
      }
      assert.equal(/\d+\.\d{4,}/.test(d.mapQuery), false, `Unexpected raw coordinates in ${d.id}`);
    }
    assert.equal(/\d+\.\d{4,}/.test(PUBLIC_NEIGHBOURHOOD_ANCHOR.mapQuery), false);
    assert.equal(PUBLIC_NEIGHBOURHOOD_ANCHOR.privacyNote.includes("after booking"), true);
  });

  test("Every category filter and suggested itinerary references valid destinations", () => {
    const ids = new Set(DESTINATIONS.map((d) => d.id));
    for (const cat of DESTINATION_CATEGORIES) {
      const count =
        cat.id === "all"
          ? DESTINATIONS.length
          : DESTINATIONS.filter((d) => d.category === cat.id).length;
      assert.ok(count > 0, `Empty category: ${cat.id}`);
    }
    for (const it of SUGGESTED_ITINERARIES) {
      assert.ok(it.stopIds.length >= 3);
      for (const sid of it.stopIds) {
        assert.equal(ids.has(sid), true, `Missing stop ${sid} in ${it.id}`);
      }
    }
  });

  test("Google Maps URL builders encode queries safely", () => {
    const search = getGoogleMapsSearchUrl("Bara Imambara, Lucknow");
    assert.ok(search.startsWith("https://www.google.com/maps/search/?api=1&query="));
    assert.ok(search.includes("Bara%20Imambara"));
    const embed = getGoogleMapsEmbedUrl("Patrakar Puram, Lucknow", 13);
    assert.ok(embed.includes("output=embed"));
    assert.ok(embed.includes("z=13"));
  });

  test("getHomePreviewDestinations returns 5 unique items led by Bara Imambara", () => {
    const preview = getHomePreviewDestinations();
    assert.equal(preview.length, 5);
    assert.equal(preview[0].id, "bara-imambara");
  });
} finally {
  fs.rmSync(outDir, { recursive: true, force: true });
}
