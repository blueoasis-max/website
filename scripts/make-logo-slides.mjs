// Builds the Work page slider images from the client logo files (founders, 1 December 2026: the slider
// shows only the logos). Each slide is the logo on a white plate, centred on Deep Navy, sized for the
// full-width slider. The plate sits centre-top so it stays in view when phones crop the sides, and clear
// of the slide title at the bottom.
//
// Run after changing a logo:  node scripts/make-logo-slides.mjs
// Reads every client in src/content/clients.json that has a `logo`; writes public/clients/slides/<id>.jpg.

import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(import.meta.dirname, "..");
const OUT = path.join(ROOT, "public/clients/slides");
const W = 1920;
const H = 1080;
const PLATE = { w: 560, h: 320, r: 28 };
const PLATE_TOP = 230;
const PAD = 56;

const clients = JSON.parse(fs.readFileSync(path.join(ROOT, "src/content/clients.json"), "utf8"));
fs.mkdirSync(OUT, { recursive: true });

const background = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs>
    <radialGradient id="glow" cx="50%" cy="36%" r="60%">
      <stop offset="0" stop-color="#1b4f8f"/>
      <stop offset="1" stop-color="#071226"/>
    </radialGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#glow)"/>
  <rect x="${(W - PLATE.w) / 2}" y="${PLATE_TOP}" width="${PLATE.w}" height="${PLATE.h}" rx="${PLATE.r}" fill="#ffffff"/>
</svg>`);

for (const c of clients.filter((x) => x.logo)) {
  const logoPath = path.join(ROOT, "public", c.logo);
  const logo = await sharp(logoPath)
    .resize(PLATE.w - PAD * 2, PLATE.h - PAD * 2, { fit: "inside", background: "#ffffff" })
    .flatten({ background: "#ffffff" })
    .toBuffer({ resolveWithObject: true });
  const left = Math.round((W - logo.info.width) / 2);
  const top = Math.round(PLATE_TOP + (PLATE.h - logo.info.height) / 2);
  const file = path.join(OUT, `${c.id}.jpg`);
  await sharp(background)
    .composite([{ input: logo.data, left, top }])
    .jpeg({ quality: 86, mozjpeg: true })
    .toFile(file);
  console.log(`${c.id}.jpg  (logo ${logo.info.width}x${logo.info.height})`);
}
