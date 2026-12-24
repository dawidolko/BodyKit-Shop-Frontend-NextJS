/**
 * Cuts the product photos and the hero car out of the photos in public/images/.
 *
 * The shop owns a small set of licensed photos, so a part gets a close crop of the place where it
 * sits on a car: the lip under a bumper, a mirror, an exhaust tip. Every crop is listed below as
 * [source, left, top, width, height] in pixels of the largest variant of that source.
 *
 * It writes <name>-<width>.avif and .webp and merges the entries into src/lib/image-manifest.json,
 * which the Picture component reads. The twill swatch is drawn here, because no photo in the set
 * shows a carbon door sill and a swatch at least shows the real weave of the material: each tow
 * passes over two and under two, one step on in every row.
 *
 * The hero car comes from a mask made once with macOS Vision and kept in scripts/hero-car-mask.png.
 *
 * Run it after images:optimize, with: npm run images:crop
 */
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const DIR = path.resolve('public/images');
const MANIFEST = path.resolve('src/lib/image-manifest.json');

const CROPS = {
  'part-street-gt-splitter': ['shot-detail-6', 190, 300, 710, 532],
  'part-track-lip-splitter': ['cat-splittery', 215, 285, 420, 315],
  'part-canards': ['cat-karbon', 40, 160, 480, 360],
  'part-ducktail': ['business-fleet', 520, 290, 680, 510],
  'part-ducktail-side': ['shot-detail-1', 440, 290, 460, 345],
  'part-gt-wing': ['shot-detail-2', 0, 60, 900, 675],
  'part-slim-lip': ['cat-wydechy', 0, 180, 560, 420],
  'part-race-fin': ['cat-dyfuzory', 0, 0, 800, 600],
  'part-vortex': ['shot-detail-3', 0, 510, 520, 390],
  'part-side-skirts': ['shot-detail-1', 330, 420, 570, 428],
  'part-widebody': ['hero-main', 1000, 223, 800, 600],
  'part-widebody-rivets': ['hero-garage', 330, 200, 800, 600],
  'part-forged-wheel': ['shot-wheel-1', 0, 110, 900, 675],
  'part-wheel-spacer': ['shot-wheel-2', 150, 225, 740, 555],
  'part-catback': ['shot-detail-3', 60, 170, 620, 465],
  'part-exhaust-tips': ['shot-detail-5', 370, 510, 480, 360],
  'part-coilovers': ['cat-karbon', 400, 210, 400, 300],
  'part-springs': ['cat-progi', 0, 190, 500, 375],
  'part-mirror-caps': ['about-workshop', 720, 330, 480, 360],
  'head-business': ['business-fleet', 240, 200, 960, 600],
  'part-bonnet': ['cat-splittery', 80, 140, 460, 345],
};

const largest = (manifest, name) => manifest[name].widths.at(-1);

async function save(image, name, sizes, ratio, manifest) {
  for (const width of sizes) {
    const frame = image.clone().resize(width, Math.round(width / ratio));
    await frame.clone().avif({ quality: 60, effort: 6 }).toFile(`${DIR}/${name}-${width}.avif`);
    await frame.clone().webp({ quality: 80, effort: 5 }).toFile(`${DIR}/${name}-${width}.webp`);
  }
  const tiny = await image
    .clone()
    .resize(20, Math.round(20 / ratio))
    .blur(1.2)
    .webp({ quality: 30 })
    .toBuffer();
  manifest[name] = {
    blur: `data:image/webp;base64,${tiny.toString('base64')}`,
    widths: sizes,
    ratio,
  };
}

function twillSwatch(width, height, cell) {
  const rects = [];
  for (let row = 0; row * cell < height; row += 1) {
    for (let column = 0; column * cell < width; column += 1) {
      const over = (column + row) % 4 < 2;
      rects.push(
        `<rect x="${column * cell}" y="${row * cell}" width="${cell}" height="${cell}" fill="url(#${over ? 'warp' : 'weft'})"/>`,
      );
    }
  }
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
    <defs>
      <linearGradient id="warp" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#1b1c1e"/><stop offset=".5" stop-color="#4b4e53"/><stop offset="1" stop-color="#1b1c1e"/></linearGradient>
      <linearGradient id="weft" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#0c0d0e"/><stop offset=".5" stop-color="#232528"/><stop offset="1" stop-color="#0c0d0e"/></linearGradient>
      <linearGradient id="sheen" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></linearGradient>
    </defs>
    ${rects.join('')}
    <rect width="${width}" height="${height}" fill="url(#sheen)"/>
  </svg>`);
}

async function heroCar(manifest) {
  const source = `${DIR}/hero-main-${largest(manifest, 'hero-main')}.webp`;
  const mask = await sharp('scripts/hero-car-mask.png').extractChannel(0).toBuffer();
  const alpha = await sharp(mask).raw().toBuffer();
  const rgba = await sharp(source).ensureAlpha().raw().toBuffer();
  const pixels = rgba.length / 4;
  const step = alpha.length / pixels;
  for (let pixel = 0; pixel < pixels; pixel += 1) rgba[pixel * 4 + 3] = alpha[pixel * step];
  const car = await sharp(rgba, { raw: { width: 1920, height: 823, channels: 4 } })
    .png()
    .toBuffer();
  const { info } = await sharp(mask)
    .threshold(40)
    .trim({ background: '#000000' })
    .toBuffer({ resolveWithObject: true });
  const top = Math.abs(info.trimOffsetTop ?? 0);
  const width = Math.abs(info.trimOffsetLeft ?? 0) + info.width;
  const height = 823 - top;
  const cut = await sharp(car).extract({ left: 0, top, width, height }).png().toBuffer();
  for (const size of [800, 1200, width]) {
    const frame = sharp(cut).resize(size);
    await frame.clone().avif({ quality: 62, effort: 6 }).toFile(`${DIR}/hero-car-${size}.avif`);
    await frame
      .clone()
      .webp({ quality: 82, alphaQuality: 90 })
      .toFile(`${DIR}/hero-car-${size}.webp`);
  }
  console.log(`  hero-car ${width}x${height}`);
}

async function main() {
  const manifest = JSON.parse(await readFile(MANIFEST, 'utf8'));
  for (const [name, [source, left, top, width, height]] of Object.entries(CROPS)) {
    const file = `${DIR}/${source}-${largest(manifest, source)}.webp`;
    const image = sharp(await sharp(file).extract({ left, top, width, height }).png().toBuffer());
    await save(
      image,
      name,
      [...new Set([400, width])].sort((a, b) => a - b),
      width / height,
      manifest,
    );
    console.log(`  ${name} <- ${source}`);
  }
  await save(sharp(twillSwatch(800, 600, 20)), 'swatch-twill', [400, 800], 4 / 3, manifest);
  await heroCar(manifest);
  await writeFile(MANIFEST, `${JSON.stringify(manifest, null, 2)}\n`, 'utf8');
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
