// Replaces the real client name in AiBi screenshots with a made-up one (NDA).
// Draws the new label as Inter outlines over a patch of the original background.
// Usage: node scripts/swap-client-name.mjs
import sharp from 'sharp';
import opentype from 'opentype.js';
import { readFileSync } from 'node:fs';

const fonts = Object.fromEntries(
  [400, 500].map((w) => [w, opentype.parse(readFileSync(`node_modules/@fontsource/inter/files/inter-latin-${w}-normal.woff`).buffer)]),
);

// One entry per screenshot. Coordinates are in the full-size image's pixels.
const jobs = [
  {
    src: 'src/assets/aibi/hero-browser-original.png',
    out: 'src/assets/aibi/hero-browser.png',
    patch: { x: 1360, y: 322, w: 640, h: 104, fill: 'rgb(243,244,246)' },
    text: { str: 'Acme Corp, Q3’25 Review', x: 1376, baseline: 396, size: 49, fill: '#3b3b3b' },
  },
  {
    src: 'src/assets/aibi/completed-original.png',
    out: 'src/assets/aibi/completed.png',
    patch: { x: 476, y: 22, w: 372, h: 64, fill: 'rgb(243,244,246)' },
    text: { str: 'Acme Corp, Q3’25 Review', x: 484, baseline: 59, size: 27.6, fill: '#3b3b3b' },
    // The audit firm on the letter is swapped too.
    more: [
      { patch: { x: 540, y: 1640, w: 170, h: 31, fill: '#ffffff' }, text: { str: 'Sample CPA', x: 544, baseline: 1666, size: 28.8, fill: '#333333', weight: 400 } },
    ],
  },
  {
    src: 'src/assets/aibi/declare-independent-original.png',
    out: 'src/assets/aibi/declare-independent.png',
    patch: { x: 34, y: 156, w: 360, h: 40, fill: '#ffffff' },
    text: { str: 'Acme Corp, Q3’25 Review', x: 40, baseline: 184, size: 27.5, fill: '#333333', weight: 400 },
  },
  // App screenshots share the same top bar, at the same pixel positions.
  {
    src: 'src/assets/aibi/v1-tracker-original.png',
    out: 'src/assets/aibi/v1-tracker.png',
    patch: { x: 476, y: 22, w: 372, h: 64, fill: 'rgb(243,244,246)' },
    text: { str: 'Acme Corp, Q3’25 Review', x: 484, baseline: 59, size: 27.6, fill: '#3b3b3b' },
  },
  {
    src: 'src/assets/aibi/statuses-original.png',
    out: 'src/assets/aibi/statuses.png',
    patch: { x: 476, y: 22, w: 372, h: 64, fill: 'rgb(243,244,246)' },
    text: { str: 'Acme Corp, Q3’25 Review', x: 484, baseline: 59, size: 27.6, fill: '#3b3b3b' },
  },
  {
    src: 'src/assets/aibi/admin-zero-state-original.png',
    out: 'src/assets/aibi/admin-zero-state.png',
    patch: { x: 476, y: 22, w: 372, h: 64, fill: 'rgb(243,244,246)' },
    text: { str: 'Acme Corp, Q3’25 Review', x: 484, baseline: 59, size: 27.6, fill: '#3b3b3b' },
  },
  {
    src: 'src/assets/aibi/tracking-zero-original.png',
    out: 'src/assets/aibi/tracking-zero.png',
    patch: { x: 476, y: 22, w: 372, h: 64, fill: 'rgb(243,244,246)' },
    text: { str: 'Acme Corp, Q3’25 Review', x: 484, baseline: 59, size: 27.6, fill: '#3b3b3b' },
  },
  {
    src: 'src/assets/aibi/letter-builder-original.png',
    out: 'src/assets/aibi/letter-builder.png',
    patch: { x: 476, y: 22, w: 372, h: 64, fill: 'rgb(243,244,246)' },
    text: { str: 'Acme Corp, Q3’25 Review', x: 484, baseline: 59, size: 27.6, fill: '#3b3b3b' },
    // The audit firm on the letter is swapped too.
    more: [
      { patch: { x: 540, y: 1176, w: 170, h: 31, fill: 'rgb(237,237,238)' }, text: { str: 'Sample CPA', x: 544, baseline: 1202, size: 28.8, fill: 'rgb(160,160,160)', weight: 400 } },
      { patch: { x: 1934, y: 988, w: 170, h: 31, fill: '#ffffff' }, text: { str: 'Sample CPA', x: 1938, baseline: 1014, size: 28.8, fill: '#333333', weight: 400 } },
      { patch: { x: 1934, y: 2326, w: 170, h: 31, fill: '#ffffff' }, text: { str: 'Sample CPA', x: 1938, baseline: 2352, size: 28.8, fill: '#4f4f4f', weight: 400 } },
    ],
  },
  {
    src: 'src/assets/aibi/tracker-full-original.png',
    out: 'src/assets/aibi/tracker-full.png',
    patch: { x: 714, y: 33, w: 558, h: 96, fill: 'rgb(243,244,246)' },
    text: { str: 'Acme Corp, Q3’25 Review', x: 726, baseline: 88.5, size: 41.4, fill: '#3b3b3b' },
  },
  {
    src: 'src/assets/aibi/declare-conflict-original.png',
    out: 'src/assets/aibi/declare-conflict.png',
    patch: { x: 34, y: 158, w: 360, h: 40, fill: '#ffffff' },
    text: { str: 'Acme Corp, Q3’25 Review', x: 40, baseline: 186, size: 27.5, fill: '#333333', weight: 400 },
  },
  // The flow, Answer step: the full declaration screen. Two names to swap (top bar and the
  // card), so it runs in two passes through an intermediate file.
  {
    src: 'src/assets/aibi/declare-screen-original.png',
    out: 'src/assets/aibi/declare-screen-pass1.png',
    patch: { x: 330, y: 20, w: 255, h: 30, fill: 'rgb(243,245,247)' },
    text: { str: 'Acme Corp, Q3’25 Review', x: 337, baseline: 40.9, size: 19.1, fill: '#333333', weight: 500 },
  },
  {
    src: 'src/assets/aibi/declare-screen-pass1.png',
    out: 'src/assets/aibi/declare-screen.png',
    patch: { x: 738, y: 476, w: 262, h: 30, fill: '#ffffff' },
    text: { str: 'Acme Corp, Q3’25 Review', x: 744, baseline: 496.9, size: 19.1, fill: '#333333', weight: 400 },
  },
  // First tries, V1: the tracker without the side nav, cut just below the cards.
  {
    src: 'src/assets/aibi/v1-tracker-original.png',
    out: 'src/assets/aibi/v1-crop.png',
    patch: { x: 476, y: 22, w: 372, h: 64, fill: 'rgb(243,244,246)' },
    text: { str: 'Acme Corp, Q3’25 Review', x: 484, baseline: 59, size: 27.6, fill: '#3b3b3b' },
    crop: { left: 455, top: 0, width: 2425, height: 1310 },
  },
  // First tries, V2: cut from the old annotated board, so it is lower resolution.
  // The extra patches cover the tips of the old hand-drawn arrows.
  {
    src: 'src/assets/aibi/v2-activity-original.png',
    out: 'src/assets/aibi/v2-activity.png',
    patch: { x: 4, y: 4, w: 156, h: 26, fill: 'rgb(243,245,246)' },
    text: { str: 'Acme Corp, Q3’25 Review', x: 8.5, baseline: 20.2, size: 12, fill: '#3b3b3b' },
    extra: [
      { x: 1000, y: 200, w: 32, h: 80, fill: '#ffffff' },
      { x: 0, y: 712, w: 7, h: 42, fill: 'rgb(243,245,247)' },
    ],
    copy: { from: { left: 1032, top: 400, width: 14, height: 80 }, to: { left: 1032, top: 200 } },
  },
];

const outline = (t) => `<path d="${fonts[t.weight ?? 500].getPath(t.str, t.x, t.baseline, t.size).toPathData(2)}" fill="${t.fill}"/>`;
// Pass part of a file name to redo only those images: node scripts/swap-client-name.mjs letter-builder
for (const j of jobs.filter((x) => !process.argv[2] || x.out.includes(process.argv[2]))) {
  const meta = await sharp(j.src).metadata();
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${meta.width}" height="${meta.height}">
    <rect x="${j.patch.x}" y="${j.patch.y}" width="${j.patch.w}" height="${j.patch.h}" fill="${j.patch.fill}"/>
    ${(j.extra ?? []).map((r) => `<rect x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" fill="${r.fill}"/>`).join('')}
    ${outline(j.text)}
    ${(j.more ?? []).map(({ patch: r, text }) => `<rect x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" fill="${r.fill}"/>${outline(text)}`).join('')}</svg>`;
  const layers = [{ input: Buffer.from(svg) }];
  if (j.copy) layers.push({ input: await sharp(j.src).extract(j.copy.from).toBuffer(), ...j.copy.to });
  let img = sharp(await sharp(j.src).composite(layers).png().toBuffer());
  if (j.crop) img = img.extract(j.crop);
  await img.png().toFile(j.out);
  console.log('wrote', j.out);
}
