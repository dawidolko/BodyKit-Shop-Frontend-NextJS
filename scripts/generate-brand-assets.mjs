/**
 * Draws the brand files from the outlines in src/components/brand/wordmark.ts: favicon.svg and
 * .ico, the PNG icons of the installed app.
 *
 * The picture of shared links (public/og-default.png) is not drawn here: standard/share in
 * github.com/dawidolko/dawidolko photographs the site and adds the band.
 *
 * Run it after images:crop, with: npm run brand:assets
 */
import { writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import { monogram } from '../src/components/brand/wordmark.ts';

const out = (file) => path.resolve('public', file);

const mark = (scale) => `<g transform="translate(200 200) scale(${scale}) translate(-200 -200)">
  <path transform="translate(50 134) scale(1.3)" d="${monogram.b}" fill="#ffffff"/>
  <path d="M199 134h18l-34 130h-18z" fill="#ff3b22"/>
  <path transform="translate(222 134) scale(1.3)" d="${monogram.k}" fill="#ffffff"/>
</g>`;

const icon = (scale, radius = 0) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="400" height="400">
<rect width="400" height="400" rx="${radius}" fill="#0f1011"/>
${mark(scale)}
</svg>
`;

const png = (svg, size) =>
  sharp(Buffer.from(svg), { density: 300 }).resize(size, size).png({ compressionLevel: 9 });

async function ico(sizes) {
  const images = await Promise.all(sizes.map((size) => png(icon(1.12), size).toBuffer()));
  const header = Buffer.alloc(6 + 16 * sizes.length);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(sizes.length, 4);
  let offset = header.length;
  images.forEach((image, index) => {
    const entry = 6 + 16 * index;
    header.writeUInt8(sizes[index], entry);
    header.writeUInt8(sizes[index], entry + 1);
    header.writeUInt16LE(1, entry + 4);
    header.writeUInt16LE(32, entry + 6);
    header.writeUInt32LE(image.length, entry + 8);
    header.writeUInt32LE(offset, entry + 12);
    offset += image.length;
  });
  return Buffer.concat([header, ...images]);
}

await writeFile(out('favicon.svg'), icon(1.12, 48));
await writeFile(out('favicon.ico'), await ico([16, 32, 48]));
await png(icon(1.12), 96).toFile(out('favicon-96.png'));
await png(icon(1), 180).toFile(out('apple-touch-icon.png'));
await png(icon(1), 192).toFile(out('icon-192.png'));
await png(icon(1), 512).toFile(out('icon-512.png'));
await png(icon(0.78), 512).toFile(out('icon-maskable-512.png'));
