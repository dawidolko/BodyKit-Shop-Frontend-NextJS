/* Texts and lists: both languages complete, nothing points at a thing that is gone. */
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { test } from 'node:test';
import { categoryNotes } from '@/content/category-notes';
import { guideTexts } from '@/content/guide-texts';
import { guides } from '@/content/guides';
import { helpGroups } from '@/content/help';
import { en } from '@/i18n/dictionaries/en';
import { pl } from '@/i18n/dictionaries/pl';
import { categories } from '@/lib/categories';
import { cars, cleanParts, getCar } from '@/lib/configurator';
import { coverDrawing, DRAWN, drawingName } from '@/lib/covers';
import { allDrawings } from '@/lib/drawings';
import { getProduct, products } from '@/lib/products';
import { routes } from '@/lib/routes';
import { shortDescription, withShopName } from '@/lib/seo';

/** Paths of every text in an object, so both languages can be laid side by side. */
function shape(value: unknown, path = ''): string[] {
  if (Array.isArray(value)) return value.flatMap((item, index) => shape(item, `${path}[${index}]`));
  if (value && typeof value === 'object')
    return Object.entries(value).flatMap(([key, item]) => shape(item, `${path}.${key}`));
  return [`${path}: ${typeof value}`];
}

test('the Polish dictionary has the shape of the English one', () => {
  assert.deepEqual(shape(pl).sort(), shape(en).sort());
});

test('guides, notes and help say the same things in both languages', () => {
  for (const [slug, text] of Object.entries(guideTexts)) {
    assert.deepEqual(
      text.pl.sections.map((section) => section.blocks.length),
      text.en.sections.map((section) => section.blocks.length),
      slug,
    );
    assert.equal(text.pl.faq.length, text.en.faq.length, slug);
  }
  for (const [slug, note] of Object.entries(categoryNotes))
    assert.equal(note.pl.length, note.en.length, slug);
  assert.deepEqual(shape(helpGroups.pl), shape(helpGroups.en));
});

test('titles and descriptions fit a search result', () => {
  for (const item of [...guides, ...categories]) {
    for (const locale of ['en', 'pl'] as const) {
      assert.ok(item.metaTitle[locale].length < 60, item.metaTitle[locale]);
      assert.ok(item.metaDescription[locale].length < 155, item.metaDescription[locale]);
    }
  }
  assert.equal(withShopName('A'.repeat(58)), 'A'.repeat(58));
  assert.equal(withShopName('Short'), 'Short | BodyKit');
  assert.equal(shortDescription('One sentence.', 'B'.repeat(200)), 'One sentence.');
});

test('every guide has a text and shows parts that exist and fit its car', () => {
  assert.deepEqual(Object.keys(guideTexts).sort(), guides.map((guide) => guide.slug).sort());
  for (const guide of guides) {
    for (const slug of guide.products) assert.ok(getProduct(slug), `${guide.slug}: ${slug}`);
    const car = getCar(guide.build.car)!;
    assert.deepEqual(cleanParts(car, guide.build.parts), guide.build.parts, guide.slug);
  }
});

test('every category has a guide, notes and at least two parts', () => {
  for (const category of categories) {
    assert.ok(
      guides.some((guide) => guide.slug === category.guide),
      category.slug,
    );
    assert.ok(categoryNotes[category.slug], category.slug);
    const parts = products.filter((product) => product.categorySlug === category.slug);
    assert.ok(parts.length >= 2, category.slug);
  }
});

test('every picture of a product is a file or a drawing the build writes', () => {
  const drawings = allDrawings();
  for (const product of products) {
    for (const image of product.images) {
      if (image === DRAWN) {
        const cover = coverDrawing(product);
        assert.ok(cover && drawings.has(drawingName(cover)), product.slug);
      } else {
        const file = new URL(`../public/images/${image}-blur.txt`, import.meta.url);
        assert.ok(existsSync(file), `${product.slug}: ${image}`);
      }
    }
  }
});

test('the list of indexed pages has no doubles and covers the catalogue', () => {
  const paths = routes.map((route) => route.path);
  assert.equal(new Set(paths).size, paths.length);
  assert.equal(paths.length, 8 + cars.length + categories.length + products.length + guides.length);
});
