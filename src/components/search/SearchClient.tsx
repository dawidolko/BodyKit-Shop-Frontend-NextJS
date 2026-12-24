'use client';

/* Full search page: parts as tiles, then the cars and guides that match. */
import Link from 'next/link';
import { useMemo, useState, useSyncExternalStore } from 'react';
import { ProductCard } from '@/components/product/ProductCard';
import { Button } from '@/components/ui/Button';
import { SearchIcon } from '@/components/ui/Icon';
import { categories } from '@/lib/categories';
import { carName } from '@/lib/configurator';
import { search } from '@/lib/search';
import { t } from '@/lib/utils';
import { getDictionary } from '@/i18n';
import { localePath, type Locale } from '@/i18n/config';

function subscribe(onChange: () => void) {
  window.addEventListener('popstate', onChange);
  return () => window.removeEventListener('popstate', onChange);
}

export function SearchClient({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const text = dict.search;
  /* The phrase of the address is unknown when the page is built, so it is read afterwards. */
  const fromAddress = useSyncExternalStore(
    subscribe,
    () => new URLSearchParams(window.location.search).get('q') ?? '',
    () => '',
  );
  const [typed, setTyped] = useState<string | null>(null);
  const query = typed ?? fromAddress;
  const phrase = query.trim();
  const results = useMemo(() => search(query, locale), [query, locale]);
  const links = [
    ...results.cars.map((car) => ({ href: `/cars/${car.slug}`, label: carName(car, locale) })),
    ...results.categories.map((item) => ({
      href: `/categories/${item.slug}`,
      label: t(item.name, locale),
    })),
    ...results.guides.map((guide) => ({
      href: `/guides/${guide.slug}`,
      label: t(guide.title, locale),
    })),
  ];
  const total = results.products.length + links.length;

  function change(value: string) {
    setTyped(value);
    const query = value.trim() ? `?q=${encodeURIComponent(value.trim())}` : '';
    window.history.replaceState(window.history.state, '', window.location.pathname + query);
  }

  const chips = (items: { href: string; label: string }[]) => (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item.href}>
          <Link href={localePath(locale, item.href)} className="chip pointer-coarse:min-h-11">
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  );

  return (
    <div className="container-page mt-6">
      <form role="search" onSubmit={(event) => event.preventDefault()} className="max-w-2xl">
        <label htmlFor="search-input" className="sr-only">
          {text.label}
        </label>
        <div className="relative">
          <SearchIcon className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-text-muted" />
          <input
            id="search-input"
            type="search"
            value={query}
            onChange={(event) => change(event.target.value)}
            placeholder={text.placeholder}
            autoComplete="off"
            className="control h-12 pl-12 pr-4"
          />
        </div>
      </form>

      {phrase.length < 2 ? (
        <>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="text-sm text-text-muted">{text.examples}</span>
            {text.exampleTerms.map((term) => (
              <button
                key={term}
                type="button"
                className="chip pointer-coarse:min-h-11"
                onClick={() => change(term)}
              >
                {term}
              </button>
            ))}
          </div>
          <h2 className="mb-4 mt-12 text-xl">{text.browseByCategory}</h2>
          {chips(
            categories.map((item) => ({
              href: `/categories/${item.slug}`,
              label: t(item.name, locale),
            })),
          )}
        </>
      ) : (
        <>
          <p role="status" className="mt-6 text-lg font-semibold">
            {total > 0 ? text.results(total, phrase) : text.noResults(phrase)}
          </p>
          {links.length > 0 && <div className="mt-4">{chips(links)}</div>}
          {results.products.length > 0 && (
            <ul className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
              {results.products.map((product) => (
                <li key={product.slug}>
                  <ProductCard product={product} locale={locale} dict={dict} headingLevel={2} />
                </li>
              ))}
            </ul>
          )}
          {total === 0 && (
            <>
              <p className="mt-1.5 text-text-secondary">{text.noResultsHint}</p>
              <Button variant="secondary" onClick={() => change('')} className="mt-4">
                {text.clear}
              </Button>
            </>
          )}
        </>
      )}
    </div>
  );
}
