/* The cart, the forms, the search and the wheel calculator. */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { changeCart, MAX_QUANTITY, parseCart } from '@/lib/cart-lines';
import { compareWheels } from '@/lib/offset';
import { normalize, search } from '@/lib/search';
import type { CartLine } from '@/lib/types';
import { discountPercent, formatPrice } from '@/lib/utils';
import { check } from '@/lib/validation';

const line: CartLine = { productSlug: 'gt-wing-1400', variantId: 'gtw-v1', quantity: 1 };

test('adding the same part again raises its quantity, up to the limit', () => {
  const twice = changeCart(changeCart([], { type: 'add', line }), { type: 'add', line });
  assert.deepEqual(twice, [{ ...line, quantity: 2 }]);
  const many = changeCart(twice, { type: 'add', line: { ...line, quantity: 200 } });
  assert.equal(many[0]!.quantity, MAX_QUANTITY);
});

test('a quantity of zero takes the line out', () => {
  assert.deepEqual(changeCart([line], { type: 'setQuantity', ...line, quantity: 0 }), []);
  assert.deepEqual(changeCart([line], { type: 'remove', ...line }), []);
});

test('a damaged stored cart gives back only the good lines', () => {
  assert.deepEqual(parseCart(null), []);
  assert.deepEqual(parseCart('{broken'), []);
  assert.deepEqual(parseCart('{"a":1}'), []);
  const stored = [
    line,
    null,
    { ...line, quantity: -3 },
    { ...line, quantity: 'two' },
    { ...line, variantId: 'gone' },
    { ...line, productSlug: 'gone' },
  ];
  assert.deepEqual(parseCart(JSON.stringify(stored)), [line]);
});

test('form rules accept what people type and refuse what cannot work', () => {
  assert.equal(check('', 'required'), 'required');
  assert.equal(check('', 'phone', false), undefined);
  assert.equal(check('anna@example.com', 'email'), undefined);
  assert.equal(check('anna@example', 'email'), 'email');
  assert.equal(check('+48 600 700 800', 'phone'), undefined);
  assert.equal(check('12345', 'phone'), 'phone');
  assert.equal(check('35-001', 'postalCode'), undefined);
  assert.equal(check('35001', 'postalCode'), 'postalCode');
  assert.equal(check('too short', 'message'), 'message');
});

test('a tax number needs a right checksum, not only ten digits', () => {
  assert.equal(check('123-456-32-18', 'taxId'), undefined);
  assert.equal(check('1234567890', 'taxId'), 'taxId');
});

test('the search ignores Polish accents and puts names first', () => {
  assert.equal(normalize('Sprężyny obniżające, łódź'), 'sprezyny obnizajace, lodz');
  assert.equal(search('sprezyny', 'pl').products[0]!.slug, 'sport-lowering-springs-35');
  assert.equal(search('golf', 'en').cars[0]!.slug, 'volkswagen-golf-7-8');
  assert.equal(search('g', 'en').products.length, 0);
  assert.equal(search('splitter zzzz', 'en').products.length, 0);
});

test('the wheel calculator counts width, offset and spacer', () => {
  const now = { width: 7.5, et: 45, spacer: 0 };
  assert.deepEqual(compareWheels(now, now), { outside: 0, inside: 0 });
  assert.deepEqual(compareWheels(now, { width: 8.5, et: 35, spacer: 0 }), {
    outside: 22.7,
    inside: 2.7,
  });
  /* A 20 mm spacer moves the wheel as far as an offset lower by 20. */
  assert.deepEqual(
    compareWheels(now, { ...now, spacer: 20 }),
    compareWheels(now, { ...now, et: 25 }),
  );
});

test('prices are written the way each language writes them', () => {
  assert.match(formatPrice(129900, 'pl'), /^1\s?299,00\s?zł$/);
  assert.match(formatPrice(129900, 'en'), /1,299\.00/);
  assert.equal(discountPercent(74900, 89900), 16);
  assert.equal(discountPercent(100, undefined), null);
});
