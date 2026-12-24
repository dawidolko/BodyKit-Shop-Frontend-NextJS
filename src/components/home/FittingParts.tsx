'use client';

/* Catalogue parts for the car chosen in the configurator above. Follows it live. */
import Link from 'next/link';
import { ProductCard } from '@/components/product/ProductCard';
import { ArrowRightIcon } from '@/components/ui/Icon';
import { carName, productsForCar } from '@/lib/configurator';
import { useBuild } from '@/lib/useBuild';
import { getDictionary } from '@/i18n';
import { localePath, type Locale } from '@/i18n/config';

export function FittingParts({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const { car } = useBuild();
  const fitting = productsForCar(car);
  /* Parts made for this model come before the universal ones. */
  const shown = [
    ...fitting.filter((product) => product.fitment[0]?.make !== 'Universal'),
    ...fitting.filter((product) => product.fitment[0]?.make === 'Universal'),
  ].slice(0, 4);

  return (
    <section className="container-page mt-14 sm:mt-20">
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-1">
        <h2 className="type-display-md">{dict.home.fitsHeading(carName(car, locale))}</h2>
        <Link
          href={localePath(locale, `/cars/${car.slug}`)}
          className="link inline-flex min-h-11 items-center gap-1.5 text-[0.9375rem]"
        >
          {dict.home.fitsLink(fitting.length)}
          <ArrowRightIcon className="size-4" />
        </Link>
      </div>
      <ul className="mt-5 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        {shown.map((product) => (
          <li key={product.slug}>
            <ProductCard product={product} locale={locale} dict={dict} />
          </li>
        ))}
      </ul>
    </section>
  );
}
