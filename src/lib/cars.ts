/**
 * Cars named by the fitment lists, and the one question the shop is built around: does this part
 * fit that car?
 *
 * The catalogue writes fitment for people ("3 Series G20 320i/330i", "2018-2022", "2020+"), so
 * this file turns it into cars with year ranges. Engine codes are dropped, because they narrow a
 * part and do not name another car. Wheels are listed by bolt pattern under a make: they count as
 * "check", like universal parts, since the buyer still has to measure something.
 *
 * It imports types only, so node can run the tests against it without a build.
 */
import type { Fitment, Product } from './types';

export type Car = { make: string; model: string; from: number; to: number | null };
export type CarChoice = { make: string; model?: string; year?: number };
export type Fit = 'listed' | 'check' | 'no';

export const UNIVERSAL = 'Universal';

const ENGINE_CODES = /\s+\d{3}[a-z](\/\d{3}[a-z])*$/;
const isPattern = (fit: Fitment) => fit.model.startsWith('PCD');

export const modelName = (fit: Fitment): string => fit.model.replace(ENGINE_CODES, '');

export function parseYears(years: string): { from: number; to: number | null } | null {
  const match = /^(\d{4})(?:-(\d{4})|\+)?$/.exec(years.trim());
  if (!match) return null;
  const from = Number(match[1]);
  if (match[2]) return { from, to: Number(match[2]) };
  return { from, to: years.includes('+') ? null : from };
}

export function listCars(products: readonly Pick<Product, 'fitment'>[]): Car[] {
  const cars = new Map<string, Car>();
  for (const fit of products.flatMap((product) => product.fitment)) {
    const years = parseYears(fit.years);
    if (fit.make === UNIVERSAL || isPattern(fit) || !years) continue;
    const model = modelName(fit);
    const known = cars.get(`${fit.make} ${model}`);
    cars.set(`${fit.make} ${model}`, {
      make: fit.make,
      model,
      from: Math.min(known?.from ?? years.from, years.from),
      to: known?.to === null || years.to === null ? null : Math.max(known?.to ?? 0, years.to),
    });
  }
  return [...cars.values()].sort(
    (a, b) => a.make.localeCompare(b.make) || a.model.localeCompare(b.model),
  );
}

export function yearsOf(car: Car, currentYear: number): number[] {
  const last = car.to ?? currentYear;
  return Array.from({ length: last - car.from + 1 }, (_, index) => last - index);
}

export function fitsCar(product: Pick<Product, 'fitment'>, choice: CarChoice): Fit {
  let result: Fit = 'no';
  for (const fit of product.fitment) {
    if (fit.make === UNIVERSAL) {
      result = 'check';
      continue;
    }
    if (fit.make !== choice.make) continue;
    if (isPattern(fit)) {
      result = 'check';
      continue;
    }
    if (choice.model && modelName(fit) !== choice.model) continue;
    const years = parseYears(fit.years);
    if (choice.year && years) {
      const last = years.to ?? Number.POSITIVE_INFINITY;
      if (choice.year < years.from || choice.year > last) continue;
    }
    return 'listed';
  }
  return result;
}

export function carLabel(choice: CarChoice): string {
  return [choice.make, choice.model, choice.year].filter(Boolean).join(' ');
}

export function carQuery(choice: CarChoice): string {
  const query = new URLSearchParams({ make: choice.make });
  if (choice.model) query.set('model', choice.model);
  if (choice.year) query.set('year', String(choice.year));
  return query.toString();
}

export function carFromQuery(query: URLSearchParams, cars: readonly Car[]): CarChoice | null {
  const make = query.get('make') ?? '';
  if (!cars.some((car) => car.make === make)) return null;
  const known = cars.find((car) => car.make === make && car.model === query.get('model'));
  if (!known) return { make };
  const year = Number(query.get('year'));
  const inRange = year >= known.from && year <= (known.to ?? 9999);
  return inRange ? { make, model: known.model, year } : { make, model: known.model };
}
