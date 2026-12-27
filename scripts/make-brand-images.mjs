// Makes the logo pictures from lib/brand/logo.ts. Run it again when the logo changes:
//
//   node scripts/make-brand-images.mjs
//
// public/og-image.png (1200 x 630, shown when someone shares a link) is not made here,
// because its heading needs the web font.
import { createRequire } from "node:module";
import { writeFile } from "node:fs/promises";
import { LOGO_BLUE, MARK_ARM, MARK_T, MARK_TAIL, MARK_VIEWBOX, WORD_FAMZ, WORD_TECH } from "../lib/brand/logo.ts";

// sharp comes with Next.js
const sharp = createRequire(createRequire(import.meta.url).resolve("next"))("sharp");

const mark = `<path d="${MARK_T}" fill="#fff"/><path d="${MARK_ARM}${MARK_TAIL}" fill="${LOGO_BLUE}"/>`;

/** The mark in the middle of a black square. `part` is how much of the width it takes. */
const square = (part) => {
  const [x, y, w, h] = MARK_VIEWBOX.split(" ").map(Number);
  const side = w / part;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x - (side - w) / 2} ${y - (side - h) / 2} ${side} ${side}"><rect x="-999" y="-999" width="9999" height="9999" fill="#000"/>${mark}</svg>`;
};

const png = (svg, width, options = { palette: true }) =>
  sharp(Buffer.from(svg), { density: 600 }).resize(width).ensureAlpha().png({ compressionLevel: 9, ...options }).toBuffer();

/** An .ico file is a small list of pictures: a header, one row for each picture, then the PNG files. */
function ico(pictures) {
  const header = Buffer.alloc(6 + pictures.length * 16);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(pictures.length, 4);
  let offset = header.length;
  pictures.forEach(({ size, data }, i) => {
    const row = 6 + i * 16;
    header.writeUInt8(size, row);
    header.writeUInt8(size, row + 1);
    header.writeUInt16LE(1, row + 4);
    header.writeUInt16LE(32, row + 6);
    header.writeUInt32LE(data.length, row + 8);
    header.writeUInt32LE(offset, row + 12);
    offset += data.length;
  });
  return Buffer.concat([header, ...pictures.map((p) => p.data)]);
}

const lettering = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 412 80"><rect width="412" height="80" fill="#000"/><svg x="0" y="0" width="100" height="80" viewBox="${MARK_VIEWBOX}">${mark}</svg><svg x="124" y="21" width="286" height="38" viewBox="0 0 481 64"><path d="${WORD_TECH}" fill="#fff" fill-rule="evenodd"/><path d="${WORD_FAMZ}" fill="#3d82ff" fill-rule="evenodd"/></svg></svg>`;

// Next.js only reads .ico files whose pictures have all their colours and transparency
const icons = await Promise.all([16, 32, 48].map(async (size) => ({ size, data: await png(square(0.84), size, { palette: false }) })));
await Promise.all([
  writeFile("app/favicon.ico", ico(icons)),
  png(square(0.66), 512).then((data) => writeFile("public/logo.png", data)),
  png(square(0.7), 180).then((data) => writeFile("public/apple-touch-icon.png", data)),
  png(lettering, 412).then((data) => writeFile("public/email-logo.png", data)),
]);
console.log("made favicon.ico, logo.png, apple-touch-icon.png, email-logo.png");
