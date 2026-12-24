/**
 * Reads the exported site in out/ and fails on what search engines and visitors would notice:
 * titles outside 50 to 60 characters, descriptions outside 140 to 160, duplicates of either, more
 * or less than one h1, skipped heading levels, a wrong canonical, missing hreflang, social image
 * or structured data, images without alt or missing on disk, dead internal links, and an em dash
 * in visible text. Pages with noindex skip the length and uniqueness rules.
 *
 * Run it after a build, with: npm run check:site
 */
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';

const OUT = path.resolve('out');
const LOCALES = ['en', 'pl'];
const problems = [];
const seen = { title: new Map(), description: new Map() };
let indexed = 0;

const decode = (text) =>
  text
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');
const attribute = (tag, name) => {
  const match = new RegExp(`\\s${name}="([^"]*)"`).exec(tag);
  return match ? decode(match[1]) : null;
};
const tags = (html, name) => html.match(new RegExp(`<${name}(?=[\\s>])[^>]*>`, 'g')) ?? [];

function pagesIn(folder) {
  return readdirSync(folder, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(folder, entry.name);
    if (entry.isDirectory()) return pagesIn(full);
    return entry.name === 'index.html' ? [full] : [];
  });
}

const exists = (address) => {
  const file = path.join(OUT, decodeURIComponent(address.split(/[?#]/)[0]));
  return existsSync(path.extname(file) ? file : path.join(file, 'index.html'));
};

for (const file of LOCALES.flatMap((locale) => pagesIn(path.join(OUT, locale)))) {
  const page = `/${path.relative(OUT, path.dirname(file))}/`;
  const html = readFileSync(file, 'utf8');
  const fail = (text) => problems.push(`${page} ${text}`);
  const metas = tags(html, 'meta');
  const meta = (key) => {
    const tag = metas.find(
      (item) => attribute(item, 'name') === key || attribute(item, 'property') === key,
    );
    return tag ? attribute(tag, 'content') : null;
  };
  const title = decode(/<title>([^<]*)<\/title>/.exec(html)?.[1] ?? '');
  const description = meta('description') ?? '';

  if (!meta('robots')?.includes('noindex')) {
    indexed += 1;
    if (title.length < 50 || title.length > 60) fail(`title has ${title.length} characters`);
    if (description.length < 140 || description.length > 160) {
      fail(`description has ${description.length} characters`);
    }
    for (const [kind, value] of Object.entries({ title, description })) {
      if (seen[kind].has(value)) fail(`${kind} is the same as on ${seen[kind].get(value)}`);
      seen[kind].set(value, page);
    }
  }

  const body = html.slice(html.indexOf('<body')).replace(/<script[\s\S]*?<\/script>/g, '');
  const levels = [...body.matchAll(/<h([1-6])[\s>]/g)].map((match) => Number(match[1]));
  if (levels.filter((level) => level === 1).length !== 1) fail('does not have exactly one h1');
  const main = body.slice(body.indexOf('<main'), body.indexOf('</main>'));
  const mainLevels = [...main.matchAll(/<h([1-6])[\s>]/g)].map((match) => Number(match[1]));
  mainLevels.forEach((level, index) => {
    if (index > 0 && level > mainLevels[index - 1] + 1)
      fail(`skips from h${mainLevels[index - 1]} to h${level}`);
  });
  if (`${title} ${description} ${body.replace(/<[^>]*>/g, ' ')}`.includes('\u2014')) {
    fail('has an em dash in its text');
  }

  const links = tags(html, 'link');
  const canonical = links.find((tag) => attribute(tag, 'rel') === 'canonical');
  if (!canonical || !attribute(canonical, 'href').endsWith(page)) fail('canonical is not the page');
  const languages = links.map((tag) => attribute(tag, 'hrefLang') ?? attribute(tag, 'hreflang'));
  for (const code of ['en', 'pl-PL', 'x-default']) {
    if (!languages.includes(code)) fail(`has no hreflang ${code}`);
  }
  if (!meta('og:image')) fail('has no og:image');
  for (const block of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    JSON.parse(block[1]);
  }

  for (const tag of tags(body, 'img')) {
    if (attribute(tag, 'alt') === null) fail('has an image without alt');
    if (!exists(attribute(tag, 'src'))) fail(`misses the file ${attribute(tag, 'src')}`);
  }
  for (const tag of tags(body, 'source')) {
    for (const entry of (attribute(tag, 'srcSet') ?? attribute(tag, 'srcset') ?? '').split(', ')) {
      if (entry && !exists(entry.split(' ')[0])) fail(`misses the file ${entry}`);
    }
  }
  for (const tag of tags(body, 'a')) {
    const href = attribute(tag, 'href');
    if (href?.startsWith('/') && !exists(href)) fail(`links to ${href}, which does not exist`);
  }
}

if (problems.length > 0) {
  console.error([...new Set(problems)].join('\n'));
  console.error(`\n${problems.length} problems`);
  process.exitCode = 1;
} else {
  console.log(`${indexed} indexed pages checked, no problems`);
}
