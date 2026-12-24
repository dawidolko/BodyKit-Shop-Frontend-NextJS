/*
 * Indexed pages with the date their content last changed. One list for the sitemap, the
 * social pictures and the check of the built site.
 */
import { guides } from '@/content/guides';
import { categories } from './categories';
import { cars } from './configurator';
import { products } from './products';

const RELEASE = '2026-12-24';

export const routes: { path: string; updated: string }[] = [
  ...['/', '/configurator', '/packages', '/cars', '/guides', '/categories', '/help', '/about'],
  ...cars.map((car) => `/cars/${car.slug}`),
  ...categories.map((category) => `/categories/${category.slug}`),
  ...products.map((product) => `/products/${product.slug}`),
]
  .map((path) => ({ path, updated: RELEASE }))
  .concat(guides.map((guide) => ({ path: `/guides/${guide.slug}`, updated: guide.updated })));
