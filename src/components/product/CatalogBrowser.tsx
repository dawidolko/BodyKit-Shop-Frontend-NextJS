'use client';

/*
 * The whole catalogue with filters by car, type, material and stock, as tiles or as a list.
 *
 * Filtering happens in memory: the catalogue is small and already part of the page. The
 * number of results is announced, so the change is also heard.
 */
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Dialog } from '@/components/ui/Dialog';
import { FilterIcon } from '@/components/ui/Icon';
import { Segmented } from '@/components/ui/Segmented';
import { Select } from '@/components/ui/Select';
import { Switch } from '@/components/ui/Switch';
import { categories } from '@/lib/categories';
import { carName, cars, fitsCar, getCar } from '@/lib/configurator';
import { getPartNumber, products } from '@/lib/products';
import type { Material } from '@/lib/types';
import { getMinPriceLabel, t } from '@/lib/utils';
import { getDictionary } from '@/i18n';
import { localePath, localeTags, type Locale } from '@/i18n/config';
import { ProductCard } from './ProductCard';

const sortKeys = ['featured', 'priceAsc', 'priceDesc', 'name'] as const;
type SortKey = (typeof sortKeys)[number];

const materials = [
  ...new Set(products.flatMap((product) => product.variants.map((variant) => variant.material))),
].sort();

export function CatalogBrowser({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const text = dict.catalog;
  const [carSlug, setCarSlug] = useState('');
  const [type, setType] = useState('');
  const [chosenMaterials, setChosenMaterials] = useState<Material[]>([]);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sort, setSort] = useState<SortKey>('featured');
  const [view, setView] = useState<'tiles' | 'list'>('tiles');
  const [sheetOpen, setSheetOpen] = useState(false);

  const shown = useMemo(() => {
    const car = getCar(carSlug);
    const result = products.filter(
      (product) =>
        (!car || fitsCar(product, car)) &&
        (!type || product.categorySlug === type) &&
        (chosenMaterials.length === 0 ||
          product.variants.some((variant) => chosenMaterials.includes(variant.material))) &&
        (!inStockOnly || product.variants.some((variant) => variant.inStock)),
    );
    switch (sort) {
      case 'priceAsc':
        return result.sort((a, b) => a.price - b.price);
      case 'priceDesc':
        return result.sort((a, b) => b.price - a.price);
      case 'name':
        return result.sort((a, b) =>
          t(a.name, locale).localeCompare(t(b.name, locale), localeTags[locale]),
        );
      default:
        return result;
    }
  }, [carSlug, type, chosenMaterials, inStockOnly, sort, locale]);

  const activeCount =
    (carSlug ? 1 : 0) + (type ? 1 : 0) + chosenMaterials.length + (inStockOnly ? 1 : 0);

  function reset() {
    setCarSlug('');
    setType('');
    setChosenMaterials([]);
    setInStockOnly(false);
  }

  const label = 'mb-1.5 block text-sm font-semibold text-text-primary';
  const filters = (place: string) => (
    <>
      <div>
        <span id={`${place}-car`} className={label}>
          {text.car}
        </span>
        <Select
          labelledBy={`${place}-car`}
          value={carSlug}
          onChange={setCarSlug}
          options={[
            { value: '', label: text.anyCar },
            ...cars.map((car) => ({ value: car.slug, label: carName(car, locale) })),
          ]}
        />
      </div>
      <div>
        <span id={`${place}-type`} className={label}>
          {text.type}
        </span>
        <Select
          labelledBy={`${place}-type`}
          value={type}
          onChange={setType}
          options={[
            { value: '', label: text.allTypes },
            ...categories.map((category) => ({
              value: category.slug,
              label: t(category.name, locale),
            })),
          ]}
        />
      </div>
      <fieldset>
        <legend className={label}>{text.material}</legend>
        <div className="flex flex-wrap gap-1.5">
          {materials.map((material) => (
            <label key={material} className="chip">
              <input
                type="checkbox"
                className="sr-only"
                checked={chosenMaterials.includes(material)}
                onChange={(event) =>
                  setChosenMaterials(
                    event.target.checked
                      ? [...chosenMaterials, material]
                      : chosenMaterials.filter((item) => item !== material),
                  )
                }
              />
              {dict.materials[material]}
            </label>
          ))}
        </div>
      </fieldset>
      <Switch
        id={`${place}-stock`}
        label={text.inStockOnly}
        checked={inStockOnly}
        onChange={setInStockOnly}
      />
      {activeCount > 0 && (
        <Button variant="secondary" onClick={reset}>
          {text.clearFilters}
        </Button>
      )}
    </>
  );

  return (
    <div className="grid items-start gap-x-8 gap-y-4 lg:grid-cols-[17rem_minmax(0,1fr)]">
      <aside
        aria-label={text.filters}
        className="sheet hidden flex-col gap-5 p-5 lg:sticky lg:top-24 lg:flex"
      >
        {filters('side')}
      </aside>

      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="secondary" onClick={() => setSheetOpen(true)} className="lg:hidden">
            <FilterIcon className="size-4" />
            {text.filters}
            {activeCount > 0 && ` (${activeCount})`}
          </Button>
          <p aria-live="polite" className="mr-auto font-semibold text-text-primary">
            {text.productCount(shown.length)}
          </p>
          <Select
            ariaLabel={text.sortBy}
            value={sort}
            onChange={(value) => setSort(value as SortKey)}
            options={sortKeys.map((key) => ({ value: key, label: text.sortOptions[key] }))}
            className="w-full min-[30rem]:w-56"
          />
          <Segmented
            label={text.viewLabel}
            value={view}
            onChange={setView}
            options={[
              { value: 'tiles', label: text.viewWall },
              { value: 'list', label: text.viewList },
            ]}
            className="max-[30rem]:w-full"
          />
        </div>

        {shown.length === 0 && (
          <div className="sheet mt-4 px-5 py-12 text-center">
            <p className="text-lg font-semibold">{text.noResults}</p>
            <p className="mt-1.5 text-text-secondary">{text.noResultsHint}</p>
            <Button variant="secondary" onClick={reset} className="mt-5">
              {text.clearFilters}
            </Button>
          </div>
        )}

        {shown.length > 0 && view === 'tiles' && (
          <ul className="mt-4 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3">
            {shown.map((product) => (
              <li key={product.slug}>
                <ProductCard product={product} locale={locale} dict={dict} />
              </li>
            ))}
          </ul>
        )}

        {shown.length > 0 && view === 'list' && (
          <div
            className="sheet mt-4 overflow-x-auto"
            tabIndex={0}
            role="region"
            aria-label={text.viewList}
          >
            <table className="data-table min-w-[42rem]">
              <thead>
                <tr>
                  <th scope="col">{text.columnPart}</th>
                  <th scope="col">{dict.product.fitsLabel}</th>
                  <th scope="col">{dict.product.partNumber}</th>
                  <th scope="col" className="!text-right">
                    {text.columnPrice}
                  </th>
                </tr>
              </thead>
              <tbody>
                {shown.map((product) => (
                  <tr key={product.slug}>
                    <th scope="row">
                      <Link
                        href={localePath(locale, `/products/${product.slug}`)}
                        className="hover:text-text-brand hover:underline"
                      >
                        {t(product.name, locale)}
                      </Link>
                    </th>
                    <td className="text-text-secondary">
                      {product.fitment[0]?.make === 'Universal'
                        ? dict.product.universal
                        : product.fitment.map((fit) => `${fit.make} ${fit.model}`).join(', ')}
                    </td>
                    <td className="type-data whitespace-nowrap text-text-muted">
                      {getPartNumber(product)}
                    </td>
                    <td className="type-data whitespace-nowrap !text-right">
                      {getMinPriceLabel(product, locale, dict)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <Dialog
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        title={text.filters}
        closeLabel={dict.common.close}
        footer={
          <Button size="lg" className="w-full" onClick={() => setSheetOpen(false)}>
            {text.showResults(shown.length)}
          </Button>
        }
      >
        <div className="flex flex-col gap-5 p-4 pb-8 sm:p-5">{filters('sheet')}</div>
      </Dialog>
    </div>
  );
}
