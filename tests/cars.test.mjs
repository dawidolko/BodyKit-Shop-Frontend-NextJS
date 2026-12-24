/**
 * Tests of the fitment rules, run by node straight on the TypeScript source: npm test.
 */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  carFromQuery,
  carLabel,
  carQuery,
  fitsCar,
  listCars,
  parseYears,
  yearsOf,
} from '../src/lib/cars.ts';

const splitter = {
  fitment: [
    { make: 'BMW', model: '3 Series G20', years: '2018-2022' },
    { make: 'Audi', model: 'A4 B9', years: '2019-2023' },
  ],
};
const exhaust = { fitment: [{ make: 'BMW', model: '3 Series G20 320i/330i', years: '2018+' }] };
const wheels = { fitment: [{ make: 'BMW', model: 'PCD 5x120', years: 'all' }] };
const wing = { fitment: [{ make: 'Universal', model: 'Flat boot lid', years: 'all' }] };
const cars = listCars([splitter, exhaust, wheels, wing]);

test('years are read as ranges, open ranges and words', () => {
  assert.deepEqual(parseYears('2018-2022'), { from: 2018, to: 2022 });
  assert.deepEqual(parseYears('2020+'), { from: 2020, to: null });
  assert.equal(parseYears('all'), null);
});

test('a car is listed once, without engine codes, bolt patterns or universal rows', () => {
  assert.deepEqual(cars, [
    { make: 'Audi', model: 'A4 B9', from: 2019, to: 2023 },
    { make: 'BMW', model: '3 Series G20', from: 2018, to: null },
  ]);
  assert.deepEqual(yearsOf(cars[0], 2026), [2023, 2022, 2021, 2020, 2019]);
  assert.equal(yearsOf(cars[1], 2026)[0], 2026);
});

test('a part fits only the model and the years on its list', () => {
  assert.equal(fitsCar(splitter, { make: 'BMW', model: '3 Series G20', year: 2021 }), 'listed');
  assert.equal(fitsCar(splitter, { make: 'BMW', model: '3 Series G20', year: 2024 }), 'no');
  assert.equal(fitsCar(splitter, { make: 'BMW', model: '4 Series G22' }), 'no');
  assert.equal(fitsCar(splitter, { make: 'BMW' }), 'listed');
  assert.equal(fitsCar(exhaust, { make: 'BMW', model: '3 Series G20', year: 2025 }), 'listed');
});

test('universal parts and bolt patterns ask for a check', () => {
  assert.equal(fitsCar(wing, { make: 'Audi', model: 'A4 B9' }), 'check');
  assert.equal(fitsCar(wheels, { make: 'BMW', model: '3 Series G20' }), 'check');
  assert.equal(fitsCar(wheels, { make: 'Audi' }), 'no');
});

test('a car survives the trip through an address, and unknown ones are ignored', () => {
  const choice = { make: 'BMW', model: '3 Series G20', year: 2021 };
  assert.deepEqual(carFromQuery(new URLSearchParams(carQuery(choice)), cars), choice);
  assert.deepEqual(carFromQuery(new URLSearchParams('make=BMW&model=X&year=1'), cars), {
    make: 'BMW',
  });
  assert.equal(carFromQuery(new URLSearchParams('make=Lada'), cars), null);
  assert.equal(carLabel(choice), 'BMW 3 Series G20 2021');
});
