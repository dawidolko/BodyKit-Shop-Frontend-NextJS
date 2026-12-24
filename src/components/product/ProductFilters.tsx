/**
 * The parts list with its filters, used by the page of all parts and by every category.
 *
 * The car comes first. With one chosen, the list splits into parts that name the car and universal
 * parts the buyer still has to measure for; everything else is left out. Material, stock and order
 * work on top of that. The catalogue is small and static, so all of it happens in memory, and the
 * count is announced through aria-live. A car in the address (from the finder or a shared link) is
 * taken over once, when the list appears.
 */
'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { CarFinder } from '@/components/car/CarFinder';
import { Button } from '@/components/ui/Button';
import { ArrowUpRightIcon, CarIcon, ChevronDownIcon, FilterIcon } from '@/components/ui/Icon';
import { Picture } from '@/components/ui/Picture';
import { getDictionary } from '@/i18n';
import { localePath, localeTags, type Locale } from '@/i18n/config';
import { carFromQuery, carLabel, fitsCar } from '@/lib/cars';
import { fitmentLine } from '@/lib/fitment-text';
import { cars, setMyCar, useMyCar } from '@/lib/my-car';
import type { Material, Product } from '@/lib/types';
import { cn, getMinPriceLabel, t } from '@/lib/utils';
import { ProductCard } from './ProductCard';

const sortKeys = ['featured', 'priceAsc', 'priceDesc', 'name'] as const;
type SortKey = (typeof sortKeys)[number];
type View = 'wall' | 'list';

export function ProductFilters({ products, locale }: { products: Product[]; locale: Locale }) {
  const dict = getDictionary(locale);
  const car = useMyCar();
  const [changingCar, setChangingCar] = useState(false);
  const [sort, setSort] = useState<SortKey>('featured');
  const [materials, setMaterials] = useState<Material[]>([]);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [panelOpen, setPanelOpen] = useState(false);
  const [view, setView] = useState<View>('wall');

  useEffect(() => {
    const fromAddress = carFromQuery(new URLSearchParams(window.location.search), cars);
    if (fromAddress) setMyCar(fromAddress);
  }, []);

  const availableMaterials = useMemo(
    () =>
      [
        ...new Set(products.flatMap((product) => product.variants.map((item) => item.material))),
      ].sort(),
    [products],
  );

  const filtered = useMemo(() => {
    const result = products.filter(
      (product) =>
        (materials.length === 0 ||
          product.variants.some((variant) => materials.includes(variant.material))) &&
        (!inStockOnly || product.variants.some((variant) => variant.inStock)),
    );
    if (sort === 'priceAsc') result.sort((a, b) => a.price - b.price);
    if (sort === 'priceDesc') result.sort((a, b) => b.price - a.price);
    if (sort === 'name') {
      result.sort((a, b) => t(a.name, locale).localeCompare(t(b.name, locale), localeTags[locale]));
    }
    return result;
  }, [products, materials, inStockOnly, sort, locale]);

  const groups = car
    ? [
        {
          title: dict.finder.exact,
          items: filtered.filter((product) => fitsCar(product, car) === 'listed'),
        },
        {
          title: dict.finder.universalGroup,
          items: filtered.filter((product) => fitsCar(product, car) === 'check'),
        },
      ].filter((group) => group.items.length > 0)
    : [{ title: '', items: filtered }];
  const count = groups.reduce((sum, group) => sum + group.items.length, 0);
  const activeCount = materials.length + (inStockOnly ? 1 : 0);

  function toggleMaterial(material: Material) {
    setMaterials((current) =>
      current.includes(material)
        ? current.filter((item) => item !== material)
        : [...current, material],
    );
  }

  function reset() {
    setMaterials([]);
    setInStockOnly(false);
  }

  const wallClass = cn(
    'grid gap-x-4 gap-y-10 xs:grid-cols-2 lg:gap-x-6 lg:gap-y-14',
    products.length > 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3',
  );

  return (
    <div className="container-page pb-(--section)">
      <div className="rounded-md bg-bg-muted p-4 sm:p-6">
        {car && !changingCar ? (
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <p className="type-name flex items-center gap-3 text-xl">
              <CarIcon className="size-7 shrink-0 text-accent-fg" />
              {dict.finder.showing(carLabel(car))}
            </p>
            <div className="flex gap-5">
              <button
                type="button"
                onClick={() => setChangingCar(true)}
                className="link min-h-11 font-semibold"
              >
                {dict.finder.change}
              </button>
              <button type="button" onClick={() => setMyCar(null)} className="link min-h-11">
                {dict.finder.clear}
              </button>
            </div>
          </div>
        ) : (
          <div onSubmit={() => setChangingCar(false)}>
            <CarFinder locale={locale} id="list-car" />
          </div>
        )}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-b border-border-strong pb-5">
        <p aria-live="polite" className="font-semibold">
          {dict.catalog.productCount(count)}
        </p>
        <button
          type="button"
          onClick={() => setPanelOpen((open) => !open)}
          aria-expanded={panelOpen}
          aria-controls="filter-panel"
          className="chip lg:hidden"
        >
          <FilterIcon className="size-5" />
          {dict.catalog.filters}
          {activeCount > 0 && ` (${activeCount})`}
        </button>

        <div
          id="filter-panel"
          className={cn(
            'w-full flex-wrap items-center gap-x-8 gap-y-4 lg:flex lg:w-auto',
            panelOpen ? 'flex' : 'hidden',
          )}
        >
          <fieldset className="flex flex-wrap items-center gap-2">
            <legend className="sr-only">{dict.catalog.material}</legend>
            {availableMaterials.map((material) => (
              <label key={material} className="chip">
                <input
                  type="checkbox"
                  className="sr-only"
                  checked={materials.includes(material)}
                  onChange={() => toggleMaterial(material)}
                />
                {dict.materials[material]}
              </label>
            ))}
            <label className="chip">
              <input
                type="checkbox"
                className="sr-only"
                checked={inStockOnly}
                onChange={(event) => setInStockOnly(event.target.checked)}
              />
              {dict.catalog.inStockOnly}
            </label>
            {activeCount > 0 && (
              <button type="button" onClick={reset} className="link min-h-11 px-2">
                {dict.catalog.clearFilters}
              </button>
            )}
          </fieldset>

          <div role="group" aria-label={dict.catalog.viewLabel} className="flex gap-4">
            {(
              [
                ['wall', dict.catalog.viewWall],
                ['list', dict.catalog.viewList],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                aria-pressed={view === key}
                onClick={() => setView(key)}
                className={cn(
                  'min-h-11 underline-offset-8',
                  view === key
                    ? 'font-semibold underline decoration-2'
                    : 'text-text-secondary hover:text-text-primary',
                )}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="sort" className="text-text-secondary">
              {dict.catalog.sortBy}
            </label>
            <span className="relative">
              <select
                id="sort"
                value={sort}
                onChange={(event) => setSort(event.target.value as SortKey)}
                className="h-11 appearance-none rounded-md border border-border-default bg-surface pl-3.5 pr-10 hover:border-border-strong"
              >
                {sortKeys.map((key) => (
                  <option key={key} value={key}>
                    {dict.catalog.sortOptions[key]}
                  </option>
                ))}
              </select>
              <ChevronDownIcon className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-text-muted" />
            </span>
          </div>
        </div>
      </div>

      {count === 0 && (
        <div className="py-14">
          <h2 className="type-title max-w-[24ch]">
            {car && filtered.length > 0 ? dict.finder.noFit(carLabel(car)) : dict.catalog.noResults}
          </h2>
          <p className="mt-3 max-w-prose text-text-secondary">{dict.catalog.noResultsHint}</p>
          <Button
            variant="secondary"
            onClick={() => (car && filtered.length > 0 ? setMyCar(null) : reset())}
            className="mt-6"
          >
            {car && filtered.length > 0 ? dict.finder.clear : dict.catalog.clearFilters}
          </Button>
        </div>
      )}

      {groups.map((group) => (
        <section key={group.title} aria-label={group.title || undefined} className="pt-8">
          {group.title && <h2 className="type-name mb-6 text-2xl">{group.title}</h2>}
          {view === 'wall' ? (
            <ul className={wallClass}>
              {group.items.map((product, index) => (
                <li key={product.slug}>
                  <ProductCard
                    product={product}
                    locale={locale}
                    dict={dict}
                    priority={index < 2}
                    headingLevel={group.title ? 'h3' : 'h2'}
                  />
                </li>
              ))}
            </ul>
          ) : (
            <ul>
              {group.items.map((product) => (
                <li key={product.slug} className="border-b border-border-subtle">
                  <Link
                    href={localePath(locale, `/products/${product.slug}`)}
                    className="row-link grid grid-cols-[5.5rem_minmax(0,1fr)] items-center gap-x-5 gap-y-1 py-4 md:grid-cols-[7rem_minmax(0,1.1fr)_minmax(0,1.4fr)_11rem_auto]"
                  >
                    <Picture
                      name={product.images[0]!}
                      alt=""
                      sizes="7rem"
                      className="row-span-3 rounded-md md:row-span-1"
                    />
                    <span className="type-name text-lg">{t(product.name, locale)}</span>
                    <span className="type-data text-text-secondary">
                      {fitmentLine(product, locale)}
                    </span>
                    <span className="font-semibold tabular-nums md:text-right">
                      {getMinPriceLabel(product, locale, dict)}
                    </span>
                    <span className="arrow-circle hidden md:inline-flex">
                      <ArrowUpRightIcon />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </div>
  );
}
