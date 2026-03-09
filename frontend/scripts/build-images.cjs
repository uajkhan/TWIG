/* eslint-disable */
const fg = require("fast-glob");
const path = require("path");
const fs = require("fs/promises");
const fsSync = require("fs");
const sharp = require("sharp");

const SRC_DIR = path.join(__dirname, "..", "src", "assets");
const OUT_DIR = path.join(__dirname, "..", "public", "optimized");
const MANIFEST_PATH = path.join(__dirname, "..", "src", "utils", "imageManifest.json");
const CACHE_PATH = path.join(__dirname, ".image-cache.json");

// Fast mode flags (optional)
const FAST = !!process.env.IMAGES_FAST;
const ONLY = process.env.IMAGES_ONLY
  ? process.env.IMAGES_ONLY.split(",").map(s => s.trim()).filter(Boolean)
  : null;
const CONCURRENCY = Math.max(1, parseInt(process.env.IMAGES_CONCURRENCY || (FAST ? 2 : 4), 10));
sharp.concurrency(CONCURRENCY);

const PHOTO_SIZES = FAST ? [800, 1200] : [320, 480, 640, 800, 1200, 1600];
const LOGO_SIZES  = FAST ? [160] : [80, 160, 320];
const WEBP_QUALITY = FAST ? 60 : 68;
const JPEG_QUALITY = FAST ? 68 : 72;
const PNG_COMPRESSION = FAST ? 8 : 9;

// Skip these files completely
const IGNORE = new Set([
  "arts.jpg" // corrupt on your machine
]);

const ensureDir = async (p) => fs.mkdir(p, { recursive: true });

const isLogo = (relPath) =>
  /(^|\/)partners\//i.test(relPath) || /(^|\/)logo\.(png|jpe?g)$/i.test(relPath);

// Slugify each path segment for output (no spaces/special chars)
const slug = (s) =>
  s
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$|^\.+/g, "")
    .toLowerCase();

const toPublicPath = (absPath) =>
  "/optimized/" + absPath.replace(OUT_DIR + path.sep, "").replace(/\\/g, "/");

const shouldProcess = (rel) => {
  if (IGNORE.has(rel)) return false;
  if (!ONLY) return true;
  return ONLY.some((p) => (p.endsWith("/") ? rel.startsWith(p) : rel.includes(p)));
};

const readCache = () => {
  try { return JSON.parse(fsSync.readFileSync(CACHE_PATH, "utf-8")); }
  catch { return {}; }
};

const writeCache = async (cache) => {
  await fs.writeFile(CACHE_PATH, JSON.stringify(cache, null, 2));
};

const fileSig = (stat) => `${stat.size}-${Math.floor(stat.mtimeMs)}`;

const outputsExist = (baseAbs, sizes, wantAvif, wantWebp, fallbackExt) => {
  try {
    const largest = sizes[sizes.length - 1];
    const checks = [];
    if (wantAvif) checks.push(`${baseAbs}-${largest}.avif`);
    if (wantWebp) checks.push(`${baseAbs}-${largest}.webp`);
    if (fallbackExt) checks.push(`${baseAbs}-${largest}.${fallbackExt}`);
    return checks.every((p) => fsSync.existsSync(p));
  } catch { return false; }
};

(async function run() {
  await ensureDir(OUT_DIR);

  const cache = readCache();
  const manifest = {};
  let okCount = 0;
  let skipCount = 0;

  const files = await fg(["**/*.{jpg,jpeg,png}"], { cwd: SRC_DIR, dot: false });

  for (const rel of files) {
    if (!shouldProcess(rel)) {
      if (IGNORE.has(rel)) console.warn(`[images] Ignoring "${rel}" by rule.`);
      continue;
    }

    const absIn = path.join(SRC_DIR, rel);
    const parsed = path.parse(absIn);
    const sizes = isLogo(rel) ? LOGO_SIZES : PHOTO_SIZES;

    // Probe readability first
    try { await sharp(absIn).metadata(); }
    catch (e) { console.warn(`[images] Skipping "${rel}": ${e?.message || e}`); skipCount++; continue; }

    // Build a slugified output path (no spaces)
    const relNoExt = rel.replace(/\.(png|jpe?g)$/i, "");
    const segs = relNoExt.split(/[\\/]/).map(slug);
    const slugDir = path.join(OUT_DIR, ...segs.slice(0, -1), segs[segs.length - 1]);
    const slugBase = slug(parsed.name);
    await ensureDir(slugDir);

    const baseAbs = path.join(slugDir, slugBase);            // e.g., /public/optimized/members/general-meeting-background/general-meeting-background
    const basePublic = toPublicPath(baseAbs);                 // e.g., /optimized/members/general-meeting-background/general-meeting-background
    const manifestKey = `src/assets/${rel}`;

    // Skip if cached and outputs exist
    const stat = fsSync.statSync(absIn);
    const sig = fileSig(stat);
    const cached = cache[manifestKey];

    const wantAvif = !FAST;
    const wantWebp = true;
    const fallbackExt = /\.png$/i.test(rel) ? "png" : "jpg";

    if (cached && cached.sig === sig && outputsExist(baseAbs, sizes, wantAvif, wantWebp, fallbackExt)) {
      manifest[manifestKey] = { sizes, base: basePublic };
      okCount++;
      continue;
    }

    let producedAny = false;

    for (const w of sizes) {
      if (wantAvif) {
        try {
          await sharp(absIn).resize({ width: w, withoutEnlargement: true })
            .avif({ quality: WEBP_QUALITY, effort: 3 })
            .toFile(`${baseAbs}-${w}.avif`);
          producedAny = true;
        } catch (e) {
          console.warn(`[images] AVIF fail ${rel} @${w}px: ${e?.message || e}`);
        }
      }

      try {
        await sharp(absIn).resize({ width: w, withoutEnlargement: true })
          .webp({ quality: WEBP_QUALITY })
          .toFile(`${baseAbs}-${w}.webp`);
        producedAny = true;
      } catch (e) {
        console.warn(`[images] WebP fail ${rel} @${w}px: ${e?.message || e}`);
      }

      try {
        if (FAST) {
          if (w === sizes[sizes.length - 1]) {
            await fs.copyFile(absIn, `${baseAbs}-${w}.${fallbackExt}`);
          }
        } else {
          const inst = sharp(absIn).resize({ width: w, withoutEnlargement: true });
          if (fallbackExt === "png") {
            await inst.png({ compressionLevel: PNG_COMPRESSION }).toFile(`${baseAbs}-${w}.png`);
          } else {
            await inst.jpeg({ quality: JPEG_QUALITY, mozjpeg: true }).toFile(`${baseAbs}-${w}.jpg`);
          }
        }
        producedAny = true;
      } catch (e) {
        console.warn(`[images] Fallback fail ${rel} @${w}px: ${e?.message || e}`);
      }
    }

    if (producedAny) {
      manifest[manifestKey] = { sizes, base: basePublic };
      cache[manifestKey] = { sig, sizes, base: basePublic };
      okCount++;
    } else {
      console.warn(`[images] No outputs produced for "${rel}". Skipping manifest entry.`);
      skipCount++;
    }
  }

  await ensureDir(path.dirname(MANIFEST_PATH));
  await fs.writeFile(MANIFEST_PATH, JSON.stringify(manifest, null, 2));
  await writeCache(cache);

  console.log(`✓ Images optimized. Success: ${okCount}, Skipped: ${skipCount} ${FAST ? "(FAST MODE)" : ""}`);
})();
