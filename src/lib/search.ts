/*
 * Search over the catalogue, the cars, the categories and the guides.
 * Accents are ignored in both directions, so "sprezyny" finds "Sprężyny".
 */
import type { Locale } from '@/i18n/config';
import { guides } from '@/content/guides';
import { categories, getCategory } from './categories';
import { carName, cars, type CarModel } from './configurator';
import { products } from './products';
import type { Category, Product } from './types';

/**
 * NFD splits letters into a base and a combining mark, and the marks are dropped.
 * The barred l (U+0142) has no decomposition, so it is replaced separately.
 */
export function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ł/g, 'l');
}

/** Points for a text: 0 when a word is missing, more when the words are in the name. */
function score(terms: string[], name: string, rest = ''): number {
  const title = normalize(name);
  const all = `${title} ${normalize(rest)}`;
  let points = 0;
  for (const term of terms) {
    if (!all.includes(term)) return 0;
    points += title.startsWith(term) ? 12 : title.includes(term) ? 10 : 1;
  }
  return points;
}

function rank<T>(items: readonly T[], points: (item: T) => number): T[] {
  return items
    .map((item) => ({ item, points: points(item) }))
    .filter((entry) => entry.points > 0)
    .sort((a, b) => b.points - a.points)
    .map((entry) => entry.item);
}

export type SearchResults = {
  products: Product[];
  cars: CarModel[];
  categories: Category[];
  guides: (typeof guides)[number][];
};

export function search(query: string, locale: Locale): SearchResults {
  const terms = normalize(query.trim()).split(/\s+/).filter(Boolean);
  if (terms.join('').length < 2) return { products: [], cars: [], categories: [], guides: [] };

  return {
    products: rank(products, (product) => {
      const category = getCategory(product.categorySlug);
      return score(
        terms,
        product.name[locale],
        [
          product.shortDescription[locale],
          product.description[locale],
          category?.name[locale] ?? '',
          ...product.fitment.map((fit) => `${fit.make} ${fit.model} ${fit.years}`),
          ...product.specs.map((spec) => `${spec.label[locale]} ${spec.value[locale]}`),
        ].join(' '),
      );
    }),
    cars: rank(cars, (car) => score(terms, carName(car, locale), car.fitmentName)),
    categories: rank(categories, (category) =>
      score(terms, category.name[locale], category.tagline[locale]),
    ),
    guides: rank(guides, (guide) => score(terms, guide.title[locale], guide.lead[locale])),
  };
}
