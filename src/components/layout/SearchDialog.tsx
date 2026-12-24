'use client';

/* Search from any page: results while typing, Enter opens the full result page. */
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useMemo, useState } from 'react';
import { Dialog } from '@/components/ui/Dialog';
import { SearchIcon } from '@/components/ui/Icon';
import { ProductPicture } from '@/components/product/ProductPicture';
import { carName, productsForCar } from '@/lib/configurator';
import { search } from '@/lib/search';
import { getMinPriceLabel, t } from '@/lib/utils';
import { getDictionary } from '@/i18n';
import { localePath, type Locale } from '@/i18n/config';

const row =
  'flex min-h-12 items-center gap-3 rounded-md px-3 py-2 text-text-primary hover:bg-bg-subtle focus-visible:-outline-offset-2';

export function SearchDialog({
  locale,
  open,
  onClose,
}: {
  locale: Locale;
  open: boolean;
  onClose: () => void;
}) {
  const dict = getDictionary(locale);
  const router = useRouter();
  const [query, setQuery] = useState('');
  const results = useMemo(() => search(query, locale), [query, locale]);
  const total =
    results.products.length +
    results.cars.length +
    results.categories.length +
    results.guides.length;
  const href = (path: string) => localePath(locale, path);
  const heading = 'px-3 pb-1 pt-4 text-sm font-semibold text-text-muted';

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={dict.search.label}
      closeLabel={dict.search.close}
      kind="top"
    >
      <form
        role="search"
        onSubmit={(event) => {
          event.preventDefault();
          if (query.trim().length < 2) return;
          onClose();
          router.push(`${href('/search')}?q=${encodeURIComponent(query.trim())}`);
        }}
        className="sticky top-0 z-10 bg-surface p-4 sm:px-5"
      >
        <label htmlFor="quick-search" className="sr-only">
          {dict.search.label}
        </label>
        <div className="relative">
          <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 size-5 -translate-y-1/2 text-text-muted" />
          <input
            id="quick-search"
            type="search"
            data-autofocus=""
            autoComplete="off"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={dict.search.placeholder}
            className="control h-12 pl-11 pr-3"
          />
        </div>
      </form>

      <div className="px-2 pb-4 sm:px-3">
        <p role="status" className="sr-only">
          {query.trim().length >= 2 ? dict.search.results(total, query.trim()) : ''}
        </p>
        {query.trim().length < 2 && (
          <div className="px-3 pb-2">
            <p className="text-sm text-text-muted">{dict.search.examples}</p>
            <ul className="mt-2 flex flex-wrap gap-2">
              {dict.search.exampleTerms.map((term) => (
                <li key={term}>
                  <button type="button" className="chip" onClick={() => setQuery(term)}>
                    {term}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
        {query.trim().length >= 2 && total === 0 && (
          <p className="px-3 py-4 text-text-secondary">{dict.search.noResults(query.trim())}</p>
        )}

        {results.cars.length > 0 && (
          <>
            <p className={heading}>{dict.nav.cars}</p>
            <ul>
              {results.cars.slice(0, 3).map((car) => (
                <li key={car.slug}>
                  <Link href={href(`/cars/${car.slug}`)} className={row}>
                    <span className="flex-1 font-semibold">{carName(car, locale)}</span>
                    <span className="text-sm text-text-muted">
                      {dict.cars.partCount(productsForCar(car).length)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </>
        )}
        {(results.products.length > 0 || results.categories.length > 0) && (
          <>
            <p className={heading}>{dict.nav.catalog}</p>
            <ul>
              {results.categories.slice(0, 2).map((category) => (
                <li key={category.slug}>
                  <Link href={href(`/categories/${category.slug}`)} className={row}>
                    <span className="flex-1 font-semibold">{t(category.name, locale)}</span>
                    <span className="text-sm text-text-muted">{dict.search.categoryHint}</span>
                  </Link>
                </li>
              ))}
              {results.products.slice(0, 6).map((product) => (
                <li key={product.slug}>
                  <Link href={href(`/products/${product.slug}`)} className={row}>
                    <ProductPicture
                      product={product}
                      sizes="3.5rem"
                      className="w-14 shrink-0 rounded-sm bg-bg-muted"
                    />
                    <span className="min-w-0 flex-1 font-medium leading-snug">
                      {t(product.name, locale)}
                    </span>
                    <span className="shrink-0 text-sm text-text-muted">
                      {getMinPriceLabel(product, locale, dict)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </>
        )}
        {results.guides.length > 0 && (
          <>
            <p className={heading}>{dict.nav.guides}</p>
            <ul>
              {results.guides.slice(0, 3).map((guide) => (
                <li key={guide.slug}>
                  <Link href={href(`/guides/${guide.slug}`)} className={row}>
                    {t(guide.title, locale)}
                  </Link>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </Dialog>
  );
}
