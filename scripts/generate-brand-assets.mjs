/**
 * Generates the raster brand assets from a single SVG source:
 *   - favicon-96.png, apple-touch-icon.png, icon-192/512.png (PWA)
 *
 * Run with: node scripts/generate-brand-assets.mjs
 */
import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import sharp from 'sharp';

const root = path.dirname(fileURLToPath(new URL('.', import.meta.url)));
const publicDir = path.join(root, 'public');

const MARK_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40">
  <rect width="40" height="40" fill="#0a1a33"/>
  <path d="M10 4h29l-7.5 32H2.5Z" fill="#c8102e"/>
  <g transform="translate(4.2 -1.5) skewX(-12)" fill="#ffffff">
    <path d="M9.5 12.5h6.2c2.2 0 3.6 1.1 3.6 2.9 0 1.2-.6 2.1-1.7 2.5 1.4.4 2.2 1.4 2.2 2.9 0 2.1-1.6 3.4-4.1 3.4H9.5V12.5Zm5.6 4.6c.9 0 1.5-.5 1.5-1.3s-.6-1.2-1.5-1.2h-2.9v2.5h2.9Zm.3 5c1 0 1.7-.5 1.7-1.4s-.7-1.4-1.7-1.4h-3.2v2.8h3.2Z"/>
    <path d="M22.2 12.5h2.7v4.8l4.2-4.8h3.2l-4.6 5.2 4.8 6.5h-3.3l-3.4-4.7-.9 1v3.7h-2.7V12.5Z"/>
  </g>
</svg>`;

const PNG_TARGETS = [
  { name: 'favicon-96.png', size: 96 },
  { name: 'apple-touch-icon.png', size: 180 },
  { name: 'icon-192.png', size: 192 },
  { name: 'icon-512.png', size: 512 },
];

async function main() {
  await mkdir(publicDir, { recursive: true });

  const markBuffer = Buffer.from(MARK_SVG);
  for (const { name, size } of PNG_TARGETS) {
    await sharp(markBuffer, { density: 384 })
      .resize(size, size, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .png({ compressionLevel: 9 })
      .toFile(path.join(publicDir, name));
    console.log(`  ${name} (${size}x${size})`);
  }

  // favicon.ico is emitted as a 32x32 PNG container - accepted by every
  // modern browser and it avoids pulling in a dependency for the ICO format.
  const ico32 = await sharp(markBuffer, { density: 384 }).resize(32, 32).png().toBuffer();
  await writeFile(path.join(publicDir, 'favicon.ico'), ico32);
  console.log('  favicon.ico (32x32)');
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
