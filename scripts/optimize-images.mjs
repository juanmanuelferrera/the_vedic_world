#!/usr/bin/env node
// Recompresses the site's JPEG images in place (mozjpeg, quality 78, at most
// 1600 px wide), keeping a file only when the result is smaller.
// CI runs it after the book build and before the site build, so the repo keeps
// the originals and the book is made from them.
// Usage: node scripts/optimize-images.mjs [dir]   (default: public/images)
import sharp from 'sharp';
import { readdirSync, statSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const dir = process.argv[2] || 'public/images';
const MAX_W = 1600, QUALITY = 78, MIN_BYTES = 120 * 1024;
let before = 0, after = 0, changed = 0;

const walk = d => readdirSync(d).flatMap(n => {
  const p = join(d, n);
  return statSync(p).isDirectory() ? walk(p) : [p];
});

for (const f of walk(dir).filter(p => /\.jpe?g$/i.test(p))) {
  const src = readFileSync(f);
  before += src.length;
  if (src.length < MIN_BYTES) { after += src.length; continue; }
  const out = await sharp(src).rotate()
    .resize({ width: MAX_W, withoutEnlargement: true })
    .jpeg({ quality: QUALITY, mozjpeg: true, progressive: true })
    .toBuffer();
  if (out.length < src.length * 0.95) { writeFileSync(f, out); after += out.length; changed++; }
  else after += src.length;
}
const mb = n => (n / 2 ** 20).toFixed(1);
console.log(`images: ${changed} recompressed, ${mb(before)} MB → ${mb(after)} MB`);
