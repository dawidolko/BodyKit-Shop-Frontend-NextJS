/* The configurator: what fits, what a set costs, what survives a change of the car or an address. */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  buildFromQuery,
  buildLines,
  buildToCart,
  buildToQuery,
  buildTotal,
  cars,
  cleanParts,
  firstVariant,
  fitsCar,
  getCar,
  getSlot,
  moveToCar,
  optionsFor,
  productsForCar,
  readySets,
  slotGroups,
  slots,
  starterBuild,
  variantsOf,
} from '@/lib/configurator';
import { getProduct, products } from '@/lib/products';

const car = (slug: string) => getCar(slug)!;

test('every slot belongs to exactly one tab', () => {
  const grouped = slotGroups.flatMap((group) => group.slots as readonly string[]);
  assert.deepEqual([...grouped].sort(), [...slots].sort());
});

test('every car has parts in at least three tabs of the panel', () => {
  for (const item of cars) {
    const filled = slotGroups.filter((group) =>
      group.slots.some((slot) => optionsFor(item, slot).length > 0),
    );
    assert.ok(filled.length >= 3, item.slug);
  }
});

test('a hatchback never gets the wing that stands on a boot lid', () => {
  const wing = getProduct('gt-wing-1400')!;
  assert.equal(fitsCar(wing, car('volkswagen-golf-7-8')), false);
  assert.equal(fitsCar(wing, car('toyota-gr86')), true);
});

test('the total is the sum of the parts with the surcharge of the finish', () => {
  const parts = variantsOf({ front: ['track-lip-aero-splitter', 'gloss-black'] });
  assert.equal(buildTotal(parts), 129900 + 12000);
  assert.equal(buildTotal({}), 0);
});

test('ready sets and starter sets hold only parts that fit and are in stock', () => {
  for (const set of [...readySets, ...cars.map(starterBuild)]) {
    assert.deepEqual(cleanParts(car(set.car), set.parts), set.parts, set.car);
    assert.ok(buildLines(set.parts).length >= 2, set.car);
  }
});

test('unknown, sold out and unfitting parts are dropped', () => {
  const soldOut = getProduct('track-lip-aero-splitter')!.variants.find((item) => !item.inStock)!;
  const golf = car('volkswagen-golf-7-8');
  assert.deepEqual(cleanParts(car('toyota-gr86'), { front: soldOut.id }), {});
  assert.deepEqual(cleanParts(golf, { front: 'no-such-part' }), {});
  assert.deepEqual(cleanParts(golf, variantsOf({ rear: ['gt-wing-1400', 'gloss-black'] })), {});
});

test('a change of the car keeps what fits and replaces the rest', () => {
  const parts = variantsOf({
    front: ['track-lip-aero-splitter', 'gloss-black'],
    wheels: ['rs01-forged-wheels-19', 'matte-black'],
  });
  const moved = moveToCar(car('volkswagen-golf-7-8'), parts);
  assert.equal(moved.wheels, parts.wheels);
  assert.equal(buildLines(moved)[0]!.product.slug, 'street-gt-front-splitter');
});

test('a set survives the trip through its address', () => {
  for (const { car: slug, paint, parts } of readySets) {
    assert.deepEqual(buildFromQuery(buildToQuery({ car: slug, paint, parts })), {
      car: slug,
      paint,
      parts,
    });
  }
});

test('a broken address never breaks the page', () => {
  assert.equal(buildFromQuery(''), null);
  assert.equal(buildFromQuery('car=tank'), null);
  assert.deepEqual(buildFromQuery('car=toyota-gr86&paint=pink&parts=x.y.<script>'), {
    car: 'toyota-gr86',
    paint: 'red',
    parts: {},
  });
});

test('the cart gets one line per part', () => {
  const lines = buildToCart(readySets[0]!.parts);
  assert.equal(lines.length, buildLines(readySets[0]!.parts).length);
  for (const line of lines) {
    const product = getProduct(line.productSlug)!;
    assert.ok(product.variants.some((variant) => variant.id === line.variantId));
    assert.equal(line.quantity, 1);
  }
});

test('every drawable part can be put on at least one car', () => {
  for (const product of products.filter((item) => getSlot(item.slug))) {
    const fitting = cars.filter((item) => productsForCar(item).includes(product));
    assert.ok(fitting.length > 0, product.slug);
    assert.ok(firstVariant(product).inStock, product.slug);
  }
});
