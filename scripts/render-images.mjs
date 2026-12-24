/*
 * Draws the pictures of the site from the finished export: one share picture per indexed
 * page (og) and the screenshots of the README (docs).
 *
 * Usage: npm run build, npm run serve, then
 *   PLAYWRIGHT=/path/to/playwright-core/index.mjs CHROME=/path/to/chrome npm run images:render [og|docs]
 * It needs playwright-core and, for the README, cwebp and img2webp. They are not
 * dependencies of the site.
 */
import { execFileSync } from 'node:child_process';
import { mkdirSync, rmSync } from 'node:fs';

const { chromium } = await import(process.env.PLAYWRIGHT ?? 'playwright-core');
const base = process.env.BASE ?? 'http://localhost:3000';
const wanted = process.argv[2];
const browser = await chromium.launch({ executablePath: process.env.CHROME });
const path = (folder) => new URL(`../${folder}/`, import.meta.url).pathname;

/* The configurator shows another car than the home page, so their pictures differ. */
const SET = '?car=subaru-brz-zd8&paint=blue&parts=';

async function open(address, options) {
  const context = await browser.newContext({
    reducedMotion: 'reduce',
    bypassCSP: true,
    ...options,
  });
  const page = await context.newPage();
  await page.goto(base + address, { waitUntil: 'load' });
  await page.waitForTimeout(500);
  return { page, close: () => context.close() };
}

function webp(png, file, quality = 86) {
  execFileSync('cwebp', ['-quiet', '-q', String(quality), png, '-o', file]);
  rmSync(png);
}

/** Replaces the page with its heading and its first picture, set for a small preview. */
function compose() {
  const main = document.querySelector('main');
  /* A guide shows its whole set beside the text; the close-ups inside it are details. */
  const drawn =
    main.querySelector('.showroom svg.car, aside img[src*="/drawings/"]') ??
    main.querySelector('img[src*="/drawings/"]');
  const photo = main.querySelector('picture img');
  /* The close-up or photo of a product page stands before the cars it is drawn on. */
  const first =
    drawn && photo && photo.compareDocumentPosition(drawn) & Node.DOCUMENT_POSITION_FOLLOWING
      ? photo
      : (drawn ?? photo);
  const wide = first.matches('svg') || /_whole\.svg$/.test(first.src);
  const title = main.querySelector('h1').textContent;
  const logo = document.querySelector('header svg').cloneNode(true);
  const picture = first.cloneNode(true);
  if (first === photo) picture.src = first.currentSrc || first.src;
  picture.removeAttribute('class');
  picture.removeAttribute('loading');
  if (first.matches('svg')) picture.setAttribute('class', 'car');
  document.body.innerHTML = '';
  document.body.className = `share ${wide ? 'share--wide' : 'share--side'}`;
  const heading = Object.assign(document.createElement('h1'), { textContent: title });
  heading.className = 'type-display';
  const text = document.createElement('div');
  text.className = 'share__text';
  text.append(logo, heading);
  const frame = document.createElement('div');
  frame.className = `share__picture ${wide || !picture.src?.includes('/images/') ? 'stage' : ''}`;
  frame.append(picture);
  const stripes = document.createElement('div');
  stripes.className = 'stripes share__stripes';
  document.body.append(frame, text, stripes);
}

const shareStyle = `
  *{transition:none!important}
  body.share{position:relative;width:1200px;height:630px;margin:0;overflow:hidden;background:#e9ebee}
  .share__text svg{height:64px;width:auto;color:#0a1a33}
  .share h1{margin:0;color:#0a1a33;font-size:66px;line-height:1.02;text-wrap:balance}
  .share__stripes{position:absolute;inset:auto 0 0;height:14px}
  .share__picture{position:absolute}
  .share__picture>*{display:block}
  .share--wide .share__picture{inset:0;--horizon:78%}
  .share--wide .share__picture>*{position:absolute;left:120px;bottom:34px;width:960px;height:auto}
  .share--wide .share__text{position:absolute;inset:36px 56px auto;display:flex;flex-direction:column;gap:18px}
  .share--wide h1{font-size:60px}
  .share--side .share__picture{inset:0 0 0 auto;width:620px;--horizon:80%}
  .share--side .share__picture>*{width:100%;height:100%;object-fit:cover}
  .share--side [src*="_nose"]{object-position:22% 50%}
  .share--side [src*="_tail"]{object-position:88% 50%}
  .share--side .share__text{position:absolute;inset:52px auto 60px 56px;width:480px;display:flex;flex-direction:column;justify-content:space-between}
  .share__text svg{flex:none;align-self:flex-start}
`;

if (!wanted || wanted === 'og') {
  const sitemap = await (await fetch(`${base}/sitemap.xml`)).text();
  const addresses = [...sitemap.matchAll(/<loc>https:\/\/[^/]+(\/[^<]*)<\/loc>/g)].map((m) => m[1]);
  for (const locale of ['en', 'pl']) mkdirSync(path(`public/og/${locale}`), { recursive: true });
  for (const address of addresses) {
    const query = address.endsWith('/configurator/') ? `${SET}tla-v2.gtw-v1.rs1-v1` : '';
    const { page, close } = await open(address + query, {
      viewport: { width: 1200, height: 630 },
      colorScheme: 'light',
    });
    const file = await page.evaluate(
      () => new URL(document.querySelector('meta[property="og:image"]').content).pathname,
    );
    await page.evaluate(compose);
    await page.addStyleTag({ content: shareStyle });
    /* A long word or title is set smaller instead of being cut. */
    await page.evaluate(() => {
      const heading = document.querySelector('.share h1');
      const limit = document.body.classList.contains('share--wide') ? 130 : 400;
      let size = parseFloat(getComputedStyle(heading).fontSize);
      while (
        size > 34 &&
        (heading.scrollWidth > heading.clientWidth || heading.offsetHeight > limit)
      ) {
        size -= 2;
        heading.style.fontSize = `${size}px`;
      }
    });
    await page.evaluate(() =>
      Promise.all([document.fonts.ready, ...[...document.images].map((image) => image.decode())]),
    );
    await page.screenshot({ path: path('public') + file.slice(1), type: 'jpeg', quality: 80 });
    await close();
  }
  console.log(`${addresses.length} share pictures`);
}

if (!wanted || wanted === 'docs') {
  const shots = path('docs/screenshots');
  const readme = path('docs/readme');
  mkdirSync(shots, { recursive: true });
  const phone = {
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
  };
  const desktop = { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1.25 };
  const set = `${SET}tla-v2.gtw-v1.rs1-v1`;
  const views = [
    ['home', '/en/', desktop, 'light'],
    ['configurator', `/en/configurator/${set}`, desktop, 'light'],
    [
      'configurator-dark',
      '/en/configurator/?car=bmw-4-series-g22&paint=yellow&parts=',
      desktop,
      'dark',
    ],
    ['sets', '/en/packages/', desktop, 'light'],
    ['car', '/en/cars/bmw-3-series-g20/', desktop, 'light'],
    ['catalogue', '/en/categories/front-splitters/', desktop, 'light'],
    ['guide', '/en/guides/wheel-offset-calculator/', desktop, 'dark'],
    ['phone-home', '/pl/', phone, 'light'],
    ['phone-configurator', '/pl/configurator/', phone, 'light'],
    ['phone-product', '/pl/products/carbon-mirror-caps/', phone, 'dark'],
  ];
  for (const [name, address, options, colorScheme] of views) {
    const { page, close } = await open(address, { ...options, colorScheme });
    await page.screenshot({ path: `${shots}tmp.png` });
    webp(`${shots}tmp.png`, `${shots}${name}.webp`, 84);
    await close();
  }

  const temp = `${readme}tmp.png`;
  for (const [name, options] of [
    ['desktop', { viewport: { width: 1440, height: 900 } }],
    ['mobile', { ...phone, deviceScaleFactor: 520 / 390 }],
  ]) {
    const { page, close } = await open('/en/', { ...options, colorScheme: 'light' });
    await page.screenshot({ path: temp });
    webp(temp, `${readme}${name}.webp`);
    await close();
  }

  {
    const { page, close } = await open('/en/', {
      viewport: { width: 1600, height: 500 },
      colorScheme: 'light',
    });
    await page.evaluate(compose);
    await page.addStyleTag({
      content: `${shareStyle}
        body.share{width:1600px;height:500px}
        .share--wide .share__text{inset:56px auto auto 72px;width:640px;gap:44px}
        .share--wide h1{font-size:62px}
        .share--wide .share__picture>*{left:640px;bottom:30px;width:980px}`,
    });
    await page.waitForTimeout(200);
    await page.screenshot({ path: temp });
    webp(temp, `${readme}banner.webp`, 88);
    await close();
  }

  {
    /* A short loop: the car changes its paint and gets its parts one by one. */
    const { page, close } = await open('/en/configurator/?car=toyota-gr86&paint=silver&parts=', {
      viewport: { width: 1240, height: 760 },
      colorScheme: 'light',
      reducedMotion: 'no-preference',
    });
    const frames = [];
    const shoot = async (hold) => {
      const file = `${readme}frame-${String(frames.length).padStart(3, '0')}.png`;
      await page.screenshot({ path: file });
      frames.push([file, hold]);
    };
    const step = async (action) => {
      await action();
      const start = Date.now();
      while (Date.now() - start < 750) await shoot(80);
      await shoot(1000);
    };
    const tab = (name) =>
      page.getByRole('group', { name: 'Parts' }).getByRole('button', { name }).click();
    const part = (slot, index) =>
      page
        .locator(`[data-slot="${slot}"] label`)
        .nth(index)
        .click({ position: { x: 150, y: 24 } });
    await shoot(1000);
    await step(() => page.getByRole('radio', { name: /red/i }).first().check({ force: true }));
    await step(() => part('front', 1));
    await step(() => tab('Rear'));
    await step(() => part('rear', 1));
    await step(() => tab('Wheels'));
    await step(() => part('wheels', 1));
    execFileSync('img2webp', [
      ...['-loop', '0', '-lossy', '-q', '58', '-m', '4'],
      ...frames.flatMap(([file, hold]) => ['-d', String(hold), file]),
      ...['-o', `${readme}demo.webp`],
    ]);
    for (const [file] of frames) rmSync(file);
    await close();
  }
}
await browser.close();
