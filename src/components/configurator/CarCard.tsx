/* Link to the page of a car, with the car drawn in its example set. */
import Link from 'next/link';
import { CarPicture } from '@/components/car/CarPicture';
import { productsForCar, starterBuild, type CarModel } from '@/lib/configurator';
import type { Dictionary } from '@/i18n';
import { localePath, type Locale } from '@/i18n/config';

export function CarCard({
  car,
  locale,
  dict,
  headingLevel = 3,
}: {
  car: CarModel;
  locale: Locale;
  dict: Dictionary;
  headingLevel?: 2 | 3;
}) {
  const Heading = `h${headingLevel}` as 'h2' | 'h3';
  return (
    <article className="sheet group relative h-full overflow-hidden transition-shadow hover:shadow-md">
      <div className="stage px-3 pb-3 pt-7 sm:px-4 sm:pt-9">
        <CarPicture drawing={starterBuild(car)} />
      </div>
      <div className="px-3 py-3 sm:px-4">
        <Heading className="text-[0.9375rem] leading-snug sm:text-[1.0625rem]">
          <Link
            href={localePath(locale, `/cars/${car.slug}`)}
            className="after:absolute after:inset-0 after:content-[''] group-hover:text-text-brand"
          >
            <span className="block text-sm font-normal text-text-muted">{car.make}</span>{' '}
            {car.model[locale]}
          </Link>
        </Heading>
        <p className="mt-0.5 text-sm text-text-muted">
          {dict.cars.partCount(productsForCar(car).length)}
        </p>
      </div>
    </article>
  );
}
