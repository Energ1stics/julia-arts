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
    const W = 800;
    const H = 1000;
    const placeholders = [
      {
        bg: "#1a1a2e",
        svg: `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="g1" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#e94560"/>
              <stop offset="100%" stop-color="#0f3460"/>
            </linearGradient>
          </defs>
          <rect x="60" y="120" width="520" height="360" rx="6" fill="url(#g1)" opacity="0.85"/>
          <circle cx="620" cy="700" r="200" fill="#e94560" opacity="0.25"/>
          <circle cx="180" cy="800" r="120" fill="#0f3460" opacity="0.4"/>
          <rect x="400" y="600" width="300" height="8" rx="4" fill="#e94560" opacity="0.5"/>
          <rect x="400" y="630" width="200" height="8" rx="4" fill="#e94560" opacity="0.3"/>
        </svg>`,
      },
      {
        bg: "#0a0a0a",
        svg: `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="g2" cx="0.3" cy="0.4" r="0.7">
              <stop offset="0%" stop-color="#fca311"/>
              <stop offset="100%" stop-color="#14213d"/>
            </radialGradient>
          </defs>
          <rect width="${W}" height="${H}" fill="url(#g2)" opacity="0.6"/>
          <ellipse cx="400" cy="350" rx="300" ry="200" fill="#e5e5e5" opacity="0.08"/>
          <line x1="100" y1="600" x2="700" y2="580" stroke="#fca311" stroke-width="3" opacity="0.7"/>
          <line x1="100" y1="640" x2="500" y2="630" stroke="#fca311" stroke-width="2" opacity="0.4"/>
          <rect x="500" y="700" width="180" height="180" rx="90" fill="#fca311" opacity="0.15"/>
          <rect x="80" y="150" width="4" height="400" fill="#e5e5e5" opacity="0.12"/>
        </svg>`,
      },
      {
        bg: "#1b1b2f",
        svg: `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="g3" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stop-color="#162447"/>
              <stop offset="50%" stop-color="#1f4068"/>
              <stop offset="100%" stop-color="#1b1b2f"/>
            </linearGradient>
          </defs>
          <rect width="${W}" height="${H}" fill="url(#g3)"/>
          <polygon points="400,80 700,500 100,500" fill="#e43f5a" opacity="0.35"/>
          <polygon points="300,400 600,900 0,900" fill="#162447" opacity="0.6"/>
          <circle cx="600" cy="200" r="80" fill="#e43f5a" opacity="0.2"/>
          <circle cx="620" cy="220" r="40" fill="#e43f5a" opacity="0.3"/>
          <rect x="60" y="800" width="680" height="3" fill="#e43f5a" opacity="0.4"/>
          <rect x="60" y="820" width="400" height="3" fill="#e43f5a" opacity="0.2"/>
        </svg>`,
      },
    ];

    const { writeFile } = await import("fs/promises");
    for (let i = 0; i < placeholders.length; i++) {
      const { bg, svg } = placeholders[i];
      const [r, g, b] = [bg.slice(1, 3), bg.slice(3, 5), bg.slice(5, 7)].map(
        (h) => parseInt(h, 16)
      );
      const buf = await sharp({
        create: { width: W, height: H, channels: 3, background: { r, g, b } },
      })
        .composite([{ input: Buffer.from(svg), top: 0, left: 0 }])
        .webp({ quality: 85 })
        .toBuffer();

      await writeFile(join(OUT, `placeholder-${i + 1}.webp`), buf);
    }
    console.log("[generate-images] Created 3 abstract placeholder WebPs in public/artworks/");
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
