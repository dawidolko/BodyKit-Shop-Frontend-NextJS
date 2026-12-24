/**
 * The three sets. Each is a list of parts that share a car, so the price is the sum of its parts
 * and the content always matches the catalogue. Names and texts are in dict.packages.items, in the
 * same order.
 */
import { pickProducts } from './products';
import type { Product, ProductVariant } from './types';

export const packages = [
  {
    slug: 'street-line',
    parts: ['ducktail-classic-spoiler', 'street-line-side-skirts', 'street-comfort-coilovers'],
  },
  {
    slug: 'carbon-touch',
    parts: ['carbon-mirror-caps', 'carbon-101-exhaust-tips', 'carbon-led-door-sills'],
  },
  { slug: 'track-day', parts: ['track-lip-aero-splitter', 'gt-wing-1400', 'aero-fin-canards'] },
];

export const defaultVariant = (product: Product): ProductVariant =>
  product.variants.find((variant) => variant.inStock) ?? product.variants[0]!;

export function packageParts(slugs: string[]) {
  return pickProducts(slugs).map((product) => {
    const variant = defaultVariant(product);
    return { product, variant, price: product.price + variant.priceDelta };
  });
}

export const packageTotal = (slugs: string[]): number =>
  packageParts(slugs).reduce((sum, part) => sum + part.price, 0);
