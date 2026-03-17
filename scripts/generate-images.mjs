#!/usr/bin/env node

/**
 * Image pipeline: reads from assets/originals/, outputs WebP to public/artworks/.
 * If no originals exist, creates minimal placeholder WebPs so the site builds.
 */

import { mkdir, readdir } from "fs/promises";
import { join, extname } from "path";
import { fileURLToPath } from "url";

const __dirname = fileURLToPath(new URL(".", import.meta.url));
const ROOT = join(__dirname, "..");
const ORIGINALS = join(ROOT, "assets", "originals");
const OUT = join(ROOT, "public", "artworks");
const WIDTHS = [800, 1400];

async function main() {
  await mkdir(OUT, { recursive: true });

  let sharp;
  try {
    sharp = (await import("sharp")).default;
  } catch {
    console.warn("[generate-images] sharp not installed; creating dir only.");
    return;
  }

  let names = [];
  try {
    names = await readdir(ORIGINALS);
  } catch {
    // no originals folder
  }

  const imageNames = names.filter(
    (n) => [".png", ".jpg", ".jpeg", ".webp"].includes(extname(n).toLowerCase())
  );

  if (imageNames.length === 0) {
    const buf = await sharp({
      create: {
        width: 400,
        height: 500,
        channels: 3,
        background: { r: 40, g: 40, b: 40 },
      },
    })
      .webp({ quality: 80 })
      .toBuffer();

    for (let i = 1; i <= 3; i++) {
      const outPath = join(OUT, `placeholder-${i}.webp`);
      await import("fs/promises").then((fs) => fs.writeFile(outPath, buf));
    }
    console.log("[generate-images] Created 3 placeholder WebPs in public/artworks/");
    return;
  }

  // Output placeholder-1.webp, placeholder-2.webp, ... so artworks.ts needs no change
  const toProcess = imageNames.slice(0, 3);
  for (let i = 0; i < toProcess.length; i++) {
    const name = toProcess[i];
    const outBase = `placeholder-${i + 1}`;
    const inputPath = join(ORIGINALS, name);
    const img = sharp(inputPath);

    for (const w of WIDTHS) {
      await img
        .clone()
        .resize(w, null, { withoutEnlargement: true })
        .webp({ quality: 85 })
        .toFile(join(OUT, `${outBase}-${w}.webp`));
    }
    await img
      .clone()
      .resize(WIDTHS[0], null, { withoutEnlargement: true })
      .webp({ quality: 85 })
      .toFile(join(OUT, `${outBase}.webp`));
  }

  console.log("[generate-images] Generated WebPs from assets/originals/");
}

main().catch((err) => {
  console.error("[generate-images]", err);
  process.exit(1);
});
