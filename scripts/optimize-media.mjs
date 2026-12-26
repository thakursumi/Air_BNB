/**
 * Manishree Residency — Phase 10.5 Image Optimization Pipeline
 * Preserves all originals untouched inside public/images/originals/
 * and emits responsive, web-optimized WebP assets, thumbnails, and
 * static 1200x630 Open Graph JPEGs for reliable social previews.
 */
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const ARTIFACT_DIR =
  "/Users/sumitthakur/.gemini/antigravity/brain/7e43e82d-c1ff-4fd9-83d2-8042bd51fb5d";

const ORIG_EDITORIAL = path.join(ROOT, "public/images/originals/editorial");
const THUMBS_DIR = path.join(ROOT, "public/images/thumbs");
const SOCIAL_DIR = path.join(ROOT, "public/images/social");

fs.mkdirSync(ORIG_EDITORIAL, { recursive: true });
fs.mkdirSync(THUMBS_DIR, { recursive: true });
fs.mkdirSync(SOCIAL_DIR, { recursive: true });

// 1. Copy approved Nano Banana masters into public/images/originals/editorial/
const AI_MASTERS = [
  { key: "hero-sanctuary-desktop", src: "hero_sanctuary_desktop_1798256637126.jpg", out: "hero/hero-sanctuary-desktop.webp", maxW: 1344, q: 82, thumbW: 540 },
  { key: "hero-sanctuary-mobile", src: "hero_sanctuary_mobile_1798256633805.jpg", out: "hero/hero-sanctuary-mobile.webp", maxW: 864, q: 82, thumbW: 480 },
  { key: "closing-banner", src: "closing_banner_1798256676100.jpg", out: "hero/closing-banner.webp", maxW: 1344, q: 82, thumbW: 540 },
  { key: "welcome-arrival", src: "welcome_arrival_1798256630727.jpg", out: "home/welcome-arrival.webp", maxW: 864, q: 82, thumbW: 480 },
  { key: "hospitality-details", src: "hospitality_details_1798256633521.jpg", out: "home/hospitality-details.webp", maxW: 1152, q: 82, thumbW: 500 },
  { key: "evening-atmosphere", src: "evening_atmosphere_v2_1798256653317.jpg", out: "home/evening-atmosphere.webp", maxW: 1344, q: 82, thumbW: 540 },
  { key: "business-travel-mood", src: "business_travel_mood_1798256679875.jpg", out: "home/business-travel-mood.webp", maxW: 1152, q: 82, thumbW: 500 },
  { key: "family-stay-mood", src: "family_stay_mood_1798256699447.jpg", out: "home/family-stay-mood.webp", maxW: 1152, q: 82, thumbW: 500 },
  { key: "lounge-concept", src: "evening_atmosphere_1798256631776.jpg", out: "spaces/lounge-concept.webp", maxW: 1344, q: 82, thumbW: 540 },
  { key: "kitchen-morning-table", src: "family_stay_mood_1798256679567.jpg", out: "spaces/kitchen-morning-table.webp", maxW: 1152, q: 82, thumbW: 500 },
  { key: "sun-room-sunrise", src: "sun_room_sunrise_1798256717037.jpg", out: "spaces/sun-room-sunrise.webp", maxW: 1152, q: 82, thumbW: 500 },
  { key: "sun-room-reading-corner", src: "sun_room_reading_corner_1798256721456.jpg", out: "spaces/sun-room-reading-corner.webp", maxW: 864, q: 82, thumbW: 480 },
  { key: "sky-room-wide", src: "sky_room_wide_1798256740894.jpg", out: "spaces/sky-room-wide.webp", maxW: 1344, q: 82, thumbW: 540 },
];

// 2. Existing retained assets — only generate thumbs without touching originals
const EXISTING_THUMBS = [
  { key: "linen-mood", src: "public/images/hero/linen-mood-hero.webp", thumbW: 540 },
  { key: "morning-chai", src: "public/images/hero/morning-chai.webp", thumbW: 480 },
  { key: "warm-light", src: "public/images/lifestyle/warm-light.webp", thumbW: 480 },
  { key: "chikankari-texture", src: "public/images/lifestyle/chikankari-texture.webp", thumbW: 480 },
  { key: "travel-journal", src: "public/images/lifestyle/travel-journal.webp", thumbW: 480 },
  { key: "bara-imambara", src: "public/images/location/bara-imambara.jpg", thumbW: 600 },
];

// 3. Curated licensed Wikimedia Commons Lucknow & craft photos
const WIKIMEDIA_ASSETS = [
  { key: "rumi-darwaza-close", src: "public/images/originals/lucknow-extra/rumi-darwaza-close.jpg", out: "location/rumi-darwaza-close.webp", maxW: 1280, q: 80, thumbW: 520, crop: { w: 1280, h: 860, pos: "attention" } },
  { key: "rumi-darwaza-night", src: "public/images/originals/lucknow-extra/rumi-darwaza-night.jpg", out: "location/rumi-darwaza-night.webp", maxW: 1280, q: 80, thumbW: 520 },
  { key: "rumi-darwaza-golden", src: "public/images/originals/lucknow/rumi-darwaza.jpg", out: "location/rumi-darwaza-golden.webp", maxW: 1400, q: 80, thumbW: 540 },
  { key: "chota-imambara-aerial", src: "public/images/originals/lucknow-extra/chota-imambara-2.jpg", out: "location/chota-imambara-aerial.webp", maxW: 1400, q: 80, thumbW: 540 },
  { key: "chota-imambara-reflection", src: "public/images/originals/lucknow-extra/chota-imambara-1.jpg", out: "location/chota-imambara-reflection.webp", maxW: 1280, q: 80, thumbW: 520 },
  { key: "the-residency", src: "public/images/originals/lucknow/the-residency.jpg", out: "location/the-residency.webp", maxW: 1280, q: 80, thumbW: 520 },
  { key: "ambedkar-park-colonnade", src: "public/images/originals/lucknow/ambedkar-park.jpg", out: "location/ambedkar-park-colonnade.webp", maxW: 1400, q: 80, thumbW: 540 },
  { key: "ambedkar-park-stupa", src: "public/images/originals/lucknow/ambedkar-park-night.jpg", out: "location/ambedkar-park-stupa.webp", maxW: 1280, q: 80, thumbW: 520 },
  { key: "charbagh-station", src: "public/images/originals/lucknow/charbagh-station.jpg", out: "location/charbagh-station.webp", maxW: 1280, q: 80, thumbW: 520 },
  { key: "janeshwar-pavilion", src: "public/images/originals/lucknow-extra/janeshwar-pavilion.jpg", out: "location/janeshwar-pavilion.webp", maxW: 1280, q: 80, thumbW: 520 },
  { key: "plumeria-lucknow", src: "public/images/originals/lucknow-extra/plumeria-lucknow.jpg", out: "location/plumeria-lucknow.webp", maxW: 1200, q: 80, thumbW: 500 },
  { key: "gomti-river-boat", src: "public/images/originals/lucknow-extra/gomti-boat.jpg", out: "location/gomti-river-boat.webp", maxW: 1200, q: 80, thumbW: 500 },
  { key: "chikankari-blockprint", src: "public/images/originals/lucknow-extra/chikankari-blockprint.jpg", out: "lifestyle/chikankari-blockprint.webp", maxW: 1200, q: 82, thumbW: 500, warmMono: true },
  { key: "chikankari-artisan", src: "public/images/originals/lucknow-extra/chikankari-lucknow-real.jpg", out: "lifestyle/chikankari-artisan.webp", maxW: 1200, q: 82, thumbW: 500, warmMono: true },
  { key: "awadhi-gulab-jamun", src: "public/images/originals/lucknow-extra/awadhi-sweet.jpg", out: "lifestyle/awadhi-gulab-jamun.webp", maxW: 1200, q: 80, thumbW: 500 },
];

const sha256File = (p) =>
  crypto.createHash("sha256").update(fs.readFileSync(p)).digest("hex");

async function main() {
  const report = [];

  // Process AI Masters
  for (const item of AI_MASTERS) {
    const srcArtifact = path.join(ARTIFACT_DIR, item.src);
    const archivedOrig = path.join(ORIG_EDITORIAL, `${item.key}.jpg`);
    if (!fs.existsSync(archivedOrig)) {
      fs.copyFileSync(srcArtifact, archivedOrig);
    }
    const outPath = path.join(ROOT, "public/images", item.out);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });

    const origBytes = fs.statSync(archivedOrig).size;
    await sharp(archivedOrig)
      .rotate()
      .resize({ width: item.maxW, withoutEnlargement: true })
      .webp({ quality: item.q, effort: 6, smartSubsample: true })
      .toFile(outPath);

    const optMeta = await sharp(outPath).metadata();
    const optBytes = fs.statSync(outPath).size;

    const thumbPath = path.join(THUMBS_DIR, `${item.key}.webp`);
    await sharp(archivedOrig)
      .rotate()
      .resize({ width: item.thumbW, withoutEnlargement: true })
      .webp({ quality: 72, effort: 5 })
      .toFile(thumbPath);
    const thumbBytes = fs.statSync(thumbPath).size;

    report.push({
      id: item.key,
      group: "ai-editorial-new",
      origPath: `public/images/originals/editorial/${item.key}.jpg`,
      outPath: `public/images/${item.out}`,
      thumbPath: `public/images/thumbs/${item.key}.webp`,
      width: optMeta.width,
      height: optMeta.height,
      origBytes,
      optBytes,
      thumbBytes,
      savingsPct: Number((((origBytes - optBytes) / origBytes) * 100).toFixed(1)),
      sha256Orig: sha256File(archivedOrig).slice(0, 16),
    });
  }

  // Process existing assets (thumbs only — do NOT touch originals or Bara Imambara CC BY 2.5)
  for (const item of EXISTING_THUMBS) {
    const absSrc = path.join(ROOT, item.src);
    const thumbPath = path.join(THUMBS_DIR, `${item.key}.webp`);
    const meta = await sharp(absSrc).metadata();
    const srcBytes = fs.statSync(absSrc).size;
    await sharp(absSrc)
      .resize({ width: item.thumbW, withoutEnlargement: true })
      .webp({ quality: 74, effort: 5 })
      .toFile(thumbPath);
    report.push({
      id: item.key,
      group: "existing-retained",
      origPath: item.src,
      outPath: item.src,
      thumbPath: `public/images/thumbs/${item.key}.webp`,
      width: meta.width,
      height: meta.height,
      origBytes: srcBytes,
      optBytes: srcBytes,
      thumbBytes: fs.statSync(thumbPath).size,
      savingsPct: 0,
      sha256Orig: sha256File(absSrc).slice(0, 16),
    });
  }

  // Process Wikimedia Commons photos
  for (const item of WIKIMEDIA_ASSETS) {
    const absSrc = path.join(ROOT, item.src);
    const outPath = path.join(ROOT, "public/images", item.out);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    const origBytes = fs.statSync(absSrc).size;

    let pipe = sharp(absSrc).rotate();
    if (item.crop) {
      pipe = pipe.resize(item.crop.w, item.crop.h, {
        fit: "cover",
        position: item.crop.pos || "center",
      });
    } else {
      pipe = pipe.resize({ width: item.maxW, withoutEnlargement: true });
    }
    if (item.warmMono) {
      // Gentle warm archival sepia-espresso tint harmonizing documentary B&W with ivory/espresso UI
      pipe = pipe.tint({ r: 235, g: 222, b: 208 }).modulate({ saturation: 0.25 });
    }
    await pipe
      .webp({ quality: item.q, effort: 6, smartSubsample: true })
      .toFile(outPath);

    const optMeta = await sharp(outPath).metadata();
    const optBytes = fs.statSync(outPath).size;

    const thumbPath = path.join(THUMBS_DIR, `${item.key}.webp`);
    let tPipe = sharp(absSrc).rotate();
    if (item.crop) {
      tPipe = tPipe.resize(item.thumbW, Math.round((item.thumbW * item.crop.h) / item.crop.w), {
        fit: "cover",
        position: item.crop.pos || "center",
      });
    } else {
      tPipe = tPipe.resize({ width: item.thumbW, withoutEnlargement: true });
    }
    if (item.warmMono) {
      tPipe = tPipe.tint({ r: 235, g: 222, b: 208 }).modulate({ saturation: 0.25 });
    }
    await tPipe.webp({ quality: 72, effort: 5 }).toFile(thumbPath);

    report.push({
      id: item.key,
      group: "wikimedia-licensed",
      origPath: item.src,
      outPath: `public/images/${item.out}`,
      thumbPath: `public/images/thumbs/${item.key}.webp`,
      width: optMeta.width,
      height: optMeta.height,
      origBytes,
      optBytes,
      thumbBytes: fs.statSync(thumbPath).size,
      savingsPct: Number((((origBytes - optBytes) / origBytes) * 100).toFixed(1)),
      sha256Orig: sha256File(absSrc).slice(0, 16),
    });
  }

  // 4. Generate static 1200x630 Open Graph JPEGs (replaces broken social-card.svg!)
  const logoBuf = await sharp(path.join(ROOT, "public/images/brand/manishree-logo.png"))
    .resize(136, 136, { fit: "cover" })
    .composite([
      {
        input: Buffer.from(
          `<svg width="136" height="136"><circle cx="68" cy="68" r="67" fill="white"/></svg>`,
        ),
        blend: "dest-in",
      },
    ])
    .png()
    .toBuffer();

  const ogHomeOverlay = Buffer.from(`
    <svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="scrim" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#1c1310" stop-opacity="0.88"/>
          <stop offset="56%" stop-color="#1c1310" stop-opacity="0.62"/>
          <stop offset="100%" stop-color="#1c1310" stop-opacity="0.18"/>
        </linearGradient>
      </defs>
      <rect width="1200" height="630" fill="url(#scrim)"/>
      <rect x="44" y="44" width="1112" height="542" fill="none" stroke="#fffbf6" stroke-opacity="0.28" stroke-width="1"/>
      <text x="90" y="185" fill="#f2dacb" font-family="Georgia, serif" font-size="18" letter-spacing="4">PATRAKAR PURAM · GOMTI NAGAR · LUCKNOW</text>
      <text x="86" y="292" fill="#fffbf6" font-family="Georgia, serif" font-style="italic" font-size="94">Manishree</text>
      <text x="92" y="346" fill="#e7c6af" font-family="Helvetica, Arial, sans-serif" font-size="22" letter-spacing="11">RESIDENCY</text>
      <line x1="92" y1="382" x2="262" y2="382" stroke="#c87950" stroke-width="2"/>
      <text x="92" y="434" fill="#fffbf6" fill-opacity="0.92" font-family="Georgia, serif" font-size="28">A little luxury. A lot like home.</text>
      <text x="92" y="476" fill="#d9cbc0" font-family="Helvetica, Arial, sans-serif" font-size="17">Private ground-floor bungalow residence · 2 bedrooms · Up to 8 guests</text>
      <circle cx="1038" cy="134" r="73" fill="none" stroke="#fffbf6" stroke-opacity="0.55" stroke-width="1.5"/>
    </svg>
  `);

  const ogHomePath = path.join(SOCIAL_DIR, "og-manishree.jpg");
  await sharp(path.join(ORIG_EDITORIAL, "hero-sanctuary-desktop.jpg"))
    .resize(1200, 630, { fit: "cover", position: "center" })
    .composite([
      { input: ogHomeOverlay, top: 0, left: 0 },
      { input: logoBuf, top: 66, left: 970 },
    ])
    .jpeg({ quality: 86, mozjpeg: true })
    .toFile(ogHomePath);

  const ogLucknowOverlay = Buffer.from(`
    <svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="scrimL" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stop-color="#1c1310" stop-opacity="0.90"/>
          <stop offset="58%" stop-color="#1c1310" stop-opacity="0.50"/>
          <stop offset="100%" stop-color="#1c1310" stop-opacity="0.22"/>
        </linearGradient>
      </defs>
      <rect width="1200" height="630" fill="url(#scrimL)"/>
      <rect x="44" y="44" width="1112" height="542" fill="none" stroke="#fffbf6" stroke-opacity="0.28" stroke-width="1"/>
      <text x="90" y="346" fill="#f2dacb" font-family="Helvetica, Arial, sans-serif" font-size="16" letter-spacing="4">DESTINATION GUIDE · MANISHREE RESIDENCY</text>
      <text x="86" y="438" fill="#fffbf6" font-family="Georgia, serif" font-size="78">Explore <tspan font-style="italic" fill="#e7c6af">Lucknow.</tspan></text>
      <text x="90" y="492" fill="#d9cbc0" font-family="Helvetica, Arial, sans-serif" font-size="19">Heritage landmarks, parks, Awadhi craft &amp; transit from Gomti Nagar</text>
      <text x="90" y="556" fill="#d9cbc0" fill-opacity="0.78" font-family="Helvetica, Arial, sans-serif" font-size="12">Photo: Rumi Darwaza by Mayank Mishra 0 · Wikimedia Commons · CC BY-SA 4.0</text>
      <circle cx="1038" cy="134" r="73" fill="none" stroke="#fffbf6" stroke-opacity="0.55" stroke-width="1.5"/>
    </svg>
  `);

  const ogLucknowPath = path.join(SOCIAL_DIR, "og-lucknow.jpg");
  await sharp(path.join(ROOT, "public/images/originals/lucknow-extra/rumi-darwaza-close.jpg"))
    .resize(1200, 630, { fit: "cover", position: "center" })
    .composite([
      { input: ogLucknowOverlay, top: 0, left: 0 },
      { input: logoBuf, top: 66, left: 970 },
    ])
    .jpeg({ quality: 86, mozjpeg: true })
    .toFile(ogLucknowPath);

  const ogReport = [
    { id: "og-manishree", outPath: "public/images/social/og-manishree.jpg", width: 1200, height: 630, bytes: fs.statSync(ogHomePath).size },
    { id: "og-lucknow", outPath: "public/images/social/og-lucknow.jpg", width: 1200, height: 630, bytes: fs.statSync(ogLucknowPath).size },
  ];

  // Also compute totals
  const totalOrig = report.reduce((s, r) => s + r.origBytes, 0);
  const totalOpt = report.reduce((s, r) => s + r.optBytes, 0);
  const totalThumbs = report.reduce((s, r) => s + r.thumbBytes, 0);

  fs.mkdirSync(path.join(ROOT, "outputs/phase10-5"), { recursive: true });
  fs.writeFileSync(
    path.join(ROOT, "outputs/phase10-5/optimization-metrics.json"),
    JSON.stringify({ summary: { count: report.length, totalOrig, totalOpt, totalThumbs, savingsPct: Number((((totalOrig - totalOpt) / totalOrig) * 100).toFixed(1)) }, assets: report, og: ogReport }, null, 2),
  );

  console.log(`Optimized ${report.length} assets: ${Math.round(totalOrig/1024)}KB -> ${Math.round(totalOpt/1024)}KB (-${(((totalOrig - totalOpt)/totalOrig)*100).toFixed(1)}%), thumbs=${Math.round(totalThumbs/1024)}KB`);
  console.log(`OG cards: og-manishree=${Math.round(ogReport[0].bytes/1024)}KB, og-lucknow=${Math.round(ogReport[1].bytes/1024)}KB`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
