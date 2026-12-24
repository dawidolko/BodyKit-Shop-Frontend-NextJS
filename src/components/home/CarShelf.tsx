/**
 * "Drive one of these?": a row of makes and four parts for the chosen one. Parts that name a car of
 * that make come first, and universal ones fill the row. A make needs two parts of its own to be
 * offered here. The first list is rendered on the server, so it is complete without JavaScript.
 */
'use client';

import Link from 'next/link';
import { useState } from 'react';
import { SectionHead } from '@/components/layout/Breadcrumbs';
import { ProductCard } from '@/components/product/ProductCard';
import { getDictionary } from '@/i18n';
import { localePath, type Locale } from '@/i18n/config';
import { carQuery, fitsCar, type Fit } from '@/lib/cars';
import { cars } from '@/lib/my-car';
import { products } from '@/lib/products';

const makes = [...new Set(cars.map((car) => car.make))];
const pick = (make: string, fit: Fit) =>
  products.filter((product) => fitsCar(product, { make }) === fit);
const shown = makes.filter((make) => pick(make, 'listed').length >= 2);
const shelf = (make: string) =>
  [
    ...pick(make, 'listed').map((product) => ({ product, fit: 'listed' as Fit })),
    ...pick(make, 'check').map((product) => ({ product, fit: 'check' as Fit })),
  ].slice(0, 4);

export function CarShelf({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const [make, setMake] = useState(shown.includes('BMW') ? 'BMW' : shown[0]!);

  return (
    <section aria-labelledby="shelf-heading" className="section bg-surface">
      <div className="container-page">
        <SectionHead id="shelf-heading" title={dict.home.shelfHeading} text={dict.home.shelfLead} />
        <div className="mb-8 flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
          <div role="group" aria-label={dict.finder.make} className="flex flex-wrap gap-2">
            {shown.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setMake(item)}
                aria-pressed={item === make}
                className="chip"
              >
                {item}
              </button>
            ))}
          </div>
          <Link
            href={`${localePath(locale, '/categories')}?${carQuery({ make })}`}
            className="link font-semibold"
          >
            {dict.home.shelfLink(make)}
          </Link>
        </div>
        <ul className="grid gap-x-4 gap-y-10 xs:grid-cols-2 lg:grid-cols-4 lg:gap-x-6">
          {shelf(make).map(({ product, fit }) => (
            <li key={product.slug}>
              <ProductCard product={product} locale={locale} dict={dict} fit={fit} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
