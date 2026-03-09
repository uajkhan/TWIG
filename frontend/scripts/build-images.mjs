// scripts/build-images.mjs
import fg from "fast-glob";
import { dirname, join, parse } from "path";
import { fileURLToPath } from "url";
import fs from "fs/promises";
import sharp from "sharp";

const __dirname = dirname(fileURLToPath(import.meta.url));

const SRC_DIR = join(__dirname, "..", "src", "assets");
const OUT_DIR = join(__dirname, "..", "public", "optimized");
const MANIFEST_PATH = join(__dirname, "..", "src", "utils", "imageManifest.json");

// Photo-ish targets; partner logos get smaller sizes automatically.
const PHOTO_SIZES = [320, 480, 640, 800, 1200, 1600];
const LOGO_SIZES  = [80, 160, 320]; // Plenty for 160x48 etc.

const WEBP_QUALITY = 68;
const JPEG_QUALITY = 72;
const PNG_COMPRESSION = 9;

const isLogo = (relPath) =>
  /partners\//i.test(relPath) || /logo\.(png|jpe?g)$/i.test(relPath);

const ensureDir = async (p) => fs.mkdir(p, { recursive: true });

const toPublicPath = (p) =>
  "/optimized/" + p.replace(OUT_DIR + "/", "").replace(/\\/g, "/");

(async function run() {
  const files = await fg(["**/*.{jpg,jpeg,png}"], { cwd: SRC_DIR, dot: false });
  const manifest = {};

  await ensureDir(OUT_DIR);

  for (const rel of files) {
    const absIn = join(SRC_DIR, rel);
    const { name } = parse(absIn);
    const outFolder = join(OUT_DIR, rel).replace(/\.(png|jpe?g)$/i, "");
    await ensureDir(outFolder);

    const sizes = isLogo(rel) ? LOGO_SIZES : PHOTO_SIZES;
    const resultEntry = { sizes, base: toPublicPath(join(outFolder, name)) };

    // Generate AVIF & WebP
    await Promise.all(
      sizes.flatMap((w) => [
        sharp(absIn).resize({ width: w, withoutEnlargement: true })
          .avif({ quality: WEBP_QUALITY, effort: 4 })
          .toFile(join(outFolder, `${name}-${w}.avif`)),
        sharp(absIn).resize({ width: w, withoutEnlargement: true })
          .webp({ quality: WEBP_QUALITY })
          .toFile(join(outFolder, `${name}-${w}.webp`)),
      ])
    );

    // Fallback (jpeg or png depending on source)
    const isPng = /\.png$/i.test(rel);
    await Promise.all(
      sizes.map((w) =>
        (isPng
          ? sharp(absIn).resize({ width: w, withoutEnlargement: true })
              .png({ compressionLevel: PNG_COMPRESSION })
              .toFile(join(outFolder, `${name}-${w}.png`))
          : sharp(absIn).resize({ width: w, withoutEnlargement: true })
              .jpeg({ quality: JPEG_QUALITY, mozjpeg: true })
              .toFile(join(outFolder, `${name}-${w}.jpg`))
        )
      )
    );

    manifest[`src/assets/${rel}`] = resultEntry;
  }

  await ensureDir(dirname(MANIFEST_PATH));
  await fs.writeFile(MANIFEST_PATH, JSON.stringify(manifest, null, 2));
  console.log(`✓ Optimized ${files.length} images → ${OUT_DIR}`);
})();
