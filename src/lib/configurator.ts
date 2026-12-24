/*
 * Rules of the car configurator: which cars can be drawn, which catalogue parts can
 * be seen on them, what fits what, the price of a build and its address.
 *
 * Everything here is plain data and pure functions, so the page, the ready sets, the
 * car pages and the tests share one source and a build can never hold a part that
 * the catalogue does not list for that car.
 */
import type { Locale } from '@/i18n/config';
import { getProduct, products } from './products';
import type { CartLine, Finish, Localized, Product, ProductVariant } from './types';

export type BodyShape = 'coupe' | 'sedan' | 'hatch';

export type CarModel = {
  slug: string;
  make: string;
  model: Localized;
  /** Text looked for in the model column of a product's fitment list. */
  fitmentName: string;
  years: string;
  shape: BodyShape;
};

export const cars: CarModel[] = [
  {
    slug: 'toyota-gr86',
    make: 'Toyota',
    model: { en: 'GR86', pl: 'GR86' },
    fitmentName: 'GR86',
    years: '2021+',
    shape: 'coupe',
  },
  {
    slug: 'subaru-brz-zd8',
    make: 'Subaru',
    model: { en: 'BRZ ZD8', pl: 'BRZ ZD8' },
    fitmentName: 'BRZ ZD8',
    years: '2021+',
    shape: 'coupe',
  },
  {
    slug: 'bmw-3-series-g20',
    make: 'BMW',
    model: { en: '3 Series G20', pl: 'Seria 3 G20' },
    fitmentName: '3 Series G20',
    years: '2018+',
    shape: 'sedan',
  },
  {
    slug: 'bmw-4-series-g22',
    make: 'BMW',
    model: { en: '4 Series G22', pl: 'Seria 4 G22' },
    fitmentName: '4 Series G22',
    years: '2020+',
    shape: 'coupe',
  },
  {
    slug: 'audi-a4-b9',
    make: 'Audi',
    model: { en: 'A4 B9', pl: 'A4 B9' },
    fitmentName: 'A4 B9',
    years: '2016-2023',
    shape: 'sedan',
  },
  {
    slug: 'audi-a3-8v-8y',
    make: 'Audi',
    model: { en: 'A3 8V/8Y', pl: 'A3 8V/8Y' },
    fitmentName: 'A3 8V/8Y',
    years: '2013+',
    shape: 'hatch',
  },
  {
    slug: 'volkswagen-golf-7-8',
    make: 'Volkswagen',
    model: { en: 'Golf VII/VIII', pl: 'Golf VII/VIII' },
    fitmentName: 'Golf VII/VIII',
    years: '2013+',
    shape: 'hatch',
  },
  {
    slug: 'mercedes-c-class-w205',
    make: 'Mercedes',
    model: { en: 'C-Class W205', pl: 'Klasa C W205' },
    fitmentName: 'C-Class W205',
    years: '2014-2021',
    shape: 'sedan',
  },
];

export const defaultCar = cars[0]!;

export function carName(car: CarModel, locale: Locale): string {
  return `${car.make} ${car.model[locale]}`;
}

export function getCar(slug: string | null | undefined): CarModel | undefined {
  return cars.find((car) => car.slug === slug);
}

/** Places on the car that take one part each. The order is the order in the panel. */
export const slots = [
  'front',
  'canards',
  'side',
  'arches',
  'rear',
  'diffuser',
  'exhaust',
  'wheels',
  'ride',
  'mirrors',
] as const;

export type Slot = (typeof slots)[number];

/** Panel tabs. Each slot belongs to exactly one of them. */
export const slotGroups = [
  { id: 'front', slots: ['front', 'canards'] },
  { id: 'side', slots: ['side', 'arches', 'mirrors'] },
  { id: 'rear', slots: ['rear', 'diffuser', 'exhaust'] },
  { id: 'wheels', slots: ['wheels', 'ride'] },
] as const satisfies readonly { id: string; slots: readonly Slot[] }[];

export type SlotGroup = (typeof slotGroups)[number]['id'];

const slotOfProduct: Record<string, Slot> = {
  'street-gt-front-splitter': 'front',
  'track-lip-aero-splitter': 'front',
  'aero-fin-canards': 'canards',
  'street-line-side-skirts': 'side',
  'widebody-flare-kit': 'arches',
  'ducktail-classic-spoiler': 'rear',
  'slim-spoiler-overlay': 'rear',
  'gt-wing-1400': 'rear',
  'race-fin-rear-diffuser': 'diffuser',
  'vortex-carbon-diffuser': 'diffuser',
  'sport-304-catback-exhaust': 'exhaust',
  'carbon-101-exhaust-tips': 'exhaust',
  'rs01-forged-wheels-19': 'wheels',
  'street-comfort-coilovers': 'ride',
  'sport-lowering-springs-35': 'ride',
  'carbon-mirror-caps': 'mirrors',
};

/** Slot of a product that can be drawn, or undefined for parts nobody sees from outside. */
export function getSlot(productSlug: string): Slot | undefined {
  return slotOfProduct[productSlug];
}

/**
 * Whether the catalogue lists a product for a car.
 * Wheels are listed by bolt pattern, so for them the make decides.
 */
export function fitsCar(product: Product, car: CarModel): boolean {
  /* The wing stands on a boot lid, which a hatchback does not have. */
  if (product.slug === 'gt-wing-1400' && car.shape === 'hatch') return false;
  return product.fitment.some(
    (fit) =>
      fit.make === 'Universal' ||
      (fit.make === car.make &&
        (fit.model.startsWith('PCD') || fit.model.includes(car.fitmentName))),
  );
}

/** Every catalogue product for a car, parts that cannot be drawn included. */
export function productsForCar(car: CarModel): Product[] {
  return products.filter((product) => fitsCar(product, car));
}

/** The parts a slot offers for a car. */
export function optionsFor(car: CarModel, slot: Slot): Product[] {
  return products.filter(
    (product) => slotOfProduct[product.slug] === slot && fitsCar(product, car),
  );
}

export const paints = [
  { id: 'red', hex: '#c4122f', name: { en: 'Racing red', pl: 'Czerwień wyścigowa' } },
  { id: 'white', hex: '#e9ecef', name: { en: 'Primer white', pl: 'Biel' } },
  { id: 'silver', hex: '#a3abb5', name: { en: 'Silver', pl: 'Srebrny' } },
  { id: 'graphite', hex: '#454c56', name: { en: 'Graphite', pl: 'Grafitowy' } },
  { id: 'black', hex: '#1b1f26', name: { en: 'Black', pl: 'Czarny' } },
  { id: 'blue', hex: '#1f5fae', name: { en: 'Livery blue', pl: 'Niebieski' } },
  { id: 'green', hex: '#2f5d46', name: { en: 'Racing green', pl: 'Zieleń wyścigowa' } },
  { id: 'yellow', hex: '#f0b400', name: { en: 'Signal yellow', pl: 'Żółty' } },
] as const satisfies readonly { id: string; hex: string; name: Localized }[];

export type PaintId = (typeof paints)[number]['id'];

export function getPaint(id: string | null | undefined) {
  return paints.find((paint) => paint.id === id) ?? paints[0];
}

/** Slot to variant id. A slot that is missing stays as the car left the factory. */
export type Parts = Partial<Record<Slot, string>>;

export type Build = { car: string; paint: PaintId; parts: Parts };

const variantIndex = new Map<string, { product: Product; variant: ProductVariant }>(
  products.flatMap((product) =>
    product.variants.map((variant) => [variant.id, { product, variant }] as const),
  ),
);

export function findVariant(variantId: string | undefined) {
  return variantId ? variantIndex.get(variantId) : undefined;
}

/** First variant that can be ordered, the one a click on a part puts on the car. */
export function firstVariant(product: Product): ProductVariant {
  return product.variants.find((variant) => variant.inStock) ?? product.variants[0]!;
}

/** Drops unknown, sold out and unfitting parts, so any stored or shared build is safe to draw. */
export function cleanParts(car: CarModel, parts: Parts): Parts {
  const clean: Parts = {};
  for (const slot of slots) {
    const found = findVariant(parts[slot]);
    if (!found || !found.variant.inStock) continue;
    if (slotOfProduct[found.product.slug] !== slot || !fitsCar(found.product, car)) continue;
    clean[slot] = found.variant.id;
  }
  return clean;
}

/**
 * Moves a build to another car. A part that does not fit is replaced by one from the
 * same slot that does, so the visitor keeps the idea of the build, not an empty car.
 */
export function moveToCar(car: CarModel, parts: Parts): Parts {
  const kept = cleanParts(car, parts);
  for (const slot of slots) {
    if (!parts[slot] || kept[slot]) continue;
    const replacement = optionsFor(car, slot)[0];
    if (replacement) kept[slot] = firstVariant(replacement).id;
  }
  return cleanParts(car, kept);
}

export type BuildLine = {
  slot: Slot;
  product: Product;
  variant: ProductVariant;
  /** Grosz, the variant surcharge included. */
  price: number;
};

export function buildLines(parts: Parts): BuildLine[] {
  return slots.flatMap((slot) => {
    const found = findVariant(parts[slot]);
    if (!found) return [];
    return [{ slot, ...found, price: found.product.price + found.variant.priceDelta }];
  });
}

export function buildTotal(parts: Parts): number {
  return buildLines(parts).reduce((sum, line) => sum + line.price, 0);
}

export function buildToCart(parts: Parts): CartLine[] {
  return buildLines(parts).map((line) => ({
    productSlug: line.product.slug,
    variantId: line.variant.id,
    quantity: 1,
  }));
}

/** How far a suspension part lowers the car, in millimetres, as its specification says. */
export const rideDrop: Record<string, number> = {
  'sport-lowering-springs-35': 35,
  'street-comfort-coilovers': 50,
};

/** What the drawing needs to know about each fitted part. */
export type DrawnParts = Partial<Record<Slot, { slug: string; finish: Finish }>>;

export function drawnParts(parts: Parts): DrawnParts {
  return Object.fromEntries(
    buildLines(parts).map((line) => [
      line.slot,
      { slug: line.product.slug, finish: line.variant.finish },
    ]),
  );
}

/** Address of a build: ?car=toyota-gr86&paint=red&parts=tla-v2.gtw-v1 */
export function buildToQuery(build: Build): string {
  const query = new URLSearchParams({ car: build.car, paint: build.paint });
  const ids = slots.flatMap((slot) => build.parts[slot] ?? []);
  if (ids.length > 0) query.set('parts', ids.join('.'));
  return query.toString();
}

/** Reads a build from an address. Returns null when the address does not name a car. */
export function buildFromQuery(search: string): Build | null {
  const query = new URLSearchParams(search);
  const car = getCar(query.get('car'));
  if (!car) return null;
  const parts: Parts = {};
  for (const id of (query.get('parts') ?? '').split('.').slice(0, slots.length)) {
    const found = findVariant(id);
    const slot = found && slotOfProduct[found.product.slug];
    if (slot) parts[slot] = id;
  }
  return { car: car.slug, paint: getPaint(query.get('paint')).id, parts: cleanParts(car, parts) };
}

/** Ready sets sold on /packages. The drawing, the contents and the price all come from here. */
export const readySets: (Build & { slug: string })[] = [
  {
    slug: 'street-line',
    car: 'volkswagen-golf-7-8',
    paint: 'white',
    parts: variantsOf({
      front: ['street-gt-front-splitter', 'gloss-black'],
      side: ['street-line-side-skirts', 'gloss-black'],
      rear: ['ducktail-classic-spoiler', 'gloss-black'],
      diffuser: ['race-fin-rear-diffuser', 'gloss-black'],
    }),
  },
  {
    slug: 'carbon-touch',
    car: 'bmw-4-series-g22',
    paint: 'blue',
    parts: variantsOf({
      front: ['street-gt-front-splitter', 'carbon-gloss'],
      mirrors: ['carbon-mirror-caps', 'carbon-gloss'],
      diffuser: ['vortex-carbon-diffuser', 'carbon-gloss'],
      exhaust: ['carbon-101-exhaust-tips', 'carbon-gloss'],
    }),
  },
  {
    slug: 'track-day',
    car: 'toyota-gr86',
    paint: 'red',
    parts: variantsOf({
      front: ['track-lip-aero-splitter', 'gloss-black'],
      canards: ['aero-fin-canards', 'gloss-black'],
      arches: ['widebody-flare-kit', 'gloss-black'],
      rear: ['gt-wing-1400', 'gloss-black'],
      wheels: ['rs01-forged-wheels-19', 'matte-black'],
    }),
  },
];

/** Turns readable "product, finish" pairs into variant ids. A typo fails the build at once. */
export function variantsOf(choice: Partial<Record<Slot, [slug: string, finish: Finish]>>): Parts {
  return Object.fromEntries(
    Object.entries(choice).map(([slot, [slug, finish]]) => {
      const variant = getProduct(slug)?.variants.find((item) => item.finish === finish);
      if (!variant) throw new Error(`Ready set: ${slug} has no ${finish} variant`);
      return [slot, variant.id];
    }),
  );
}

/** A good-looking starting build for a car: its ready set, or a part from the main slots. */
export function starterBuild(car: CarModel): Build {
  const set = readySets.find((item) => item.car === car.slug);
  if (set) return { car: set.car, paint: set.paint, parts: set.parts };
  const parts: Parts = {};
  for (const slot of ['front', 'side', 'arches', 'rear', 'diffuser', 'wheels', 'ride'] as const) {
    const option = optionsFor(car, slot)[0];
    if (option) parts[slot] = firstVariant(option).id;
  }
  const index = cars.indexOf(car);
  return { car: car.slug, paint: paints[(index * 3 + 1) % paints.length]!.id, parts };
}
