/**
 * The two panels that open under the header bar: the groups of parts as photos, and the cars in
 * the catalogue as links that already carry the make and the model.
 */
import Link from 'next/link';
import { ArrowUpRightIcon } from '@/components/ui/Icon';
import { Picture } from '@/components/ui/Picture';
import type { Dictionary } from '@/i18n';
import { localePath, type Locale } from '@/i18n/config';
import { carLabel, carQuery, type CarChoice } from '@/lib/cars';
import { categories } from '@/lib/categories';
import { cars, setMyCar } from '@/lib/my-car';
import { cn, t } from '@/lib/utils';

type PanelProps = { locale: Locale; dict: Dictionary; onNavigate: () => void };

const makes = [...new Set(cars.map((car) => car.make))];

export function PartsPanel({ locale, dict, onNavigate }: PanelProps) {
  return (
    <div className="container-page grid gap-x-10 gap-y-6 py-8 xl:grid-cols-[minmax(0,1fr)_15rem]">
      <ul className="grid grid-cols-4 gap-3">
        {categories.map((category) => (
          <li key={category.slug}>
            <Link
              href={localePath(locale, `/categories/${category.slug}`)}
              onClick={onNavigate}
              className="tile aspect-[16/9] [--band:5rem]"
            >
              <Picture name={category.image} alt="" ratio={0} sizes="19rem" />
              <span className="absolute bottom-3 left-4 right-12 font-semibold leading-tight">
                {t(category.name, locale)}
              </span>
              <ArrowUpRightIcon className="absolute bottom-3 right-3.5 size-5" />
            </Link>
          </li>
        ))}
      </ul>
      <div className="flex flex-col justify-end border-border-subtle xl:border-l xl:pl-10">
        <p className="text-text-secondary">{dict.nav.allPartsText}</p>
        <Link
          href={localePath(locale, '/categories')}
          onClick={onNavigate}
          className="link mt-3 w-fit font-semibold"
        >
          {dict.nav.allParts}
        </Link>
      </div>
    </div>
  );
}

export function CarsPanel({
  locale,
  dict,
  onNavigate,
  car,
}: PanelProps & { car: CarChoice | null }) {
  return (
    <div className="container-page grid gap-x-10 gap-y-8 py-8 xl:grid-cols-[15rem_minmax(0,1fr)]">
      <div className="xl:border-r xl:border-border-subtle xl:pr-10">
        <p className="type-name text-xl">{car ? carLabel(car) : dict.finder.heading}</p>
        <p className="mt-2 text-text-secondary">{dict.nav.byCarText}</p>
        {car && (
          <button
            type="button"
            onClick={() => setMyCar(null)}
            className="link mt-3 min-h-8 font-semibold"
          >
            {dict.finder.clear}
          </button>
        )}
      </div>
      <ul className="columns-3 gap-10 xl:columns-4">
        {makes.map((make) => (
          <li key={make} className="mb-6 break-inside-avoid">
            <p className="text-sm text-text-muted">{make}</p>
            <ul className="mt-1">
              {cars
                .filter((item) => item.make === make)
                .map((item) => {
                  const active = car?.make === make && car.model === item.model;
                  return (
                    <li key={item.model}>
                      <Link
                        href={`${localePath(locale, '/categories')}?${carQuery({ make, model: item.model })}`}
                        onClick={() => {
                          setMyCar({ make, model: item.model });
                          onNavigate();
                        }}
                        aria-current={active ? 'true' : undefined}
                        className={cn(
                          'inline-flex min-h-8 items-center font-semibold decoration-2 underline-offset-4 hover:underline',
                          active && 'text-accent-fg',
                        )}
                      >
                        {item.model}
                      </Link>
                    </li>
                  );
                })}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  );
}
