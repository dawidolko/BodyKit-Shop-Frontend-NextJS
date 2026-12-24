/**
 * Search by name, description, group, data sheet and car.
 *
 * Both sides are compared without Polish accents, so "kola" finds "koła": NFD splits a letter from
 * its accent, and the barred l has no such form, so it is replaced on its own. The first phrase
 * comes from ?q= in the address, which a static export only knows in the browser. A hit in the
 * name counts more than one elsewhere.
 */
'use client';

import { useMemo, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { ProductCard } from '@/components/product/ProductCard';
import { SearchIcon } from '@/components/ui/Icon';
import { Button } from '@/components/ui/Button';
import { Picture } from '@/components/ui/Picture';
import { categories } from '@/lib/categories';
import { products } from '@/lib/products';
import { t } from '@/lib/utils';
import { getDictionary } from '@/i18n';
import { localePath, type Locale } from '@/i18n/config';

function normalize(text: string): string {
  return text.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ł/g, 'l');
}

function getQueryFromLocation(): string {
  return new URLSearchParams(window.location.search).get('q') ?? '';
}

function subscribeToLocation(onChange: () => void): () => void {
  window.addEventListener('popstate', onChange);
  return () => window.removeEventListener('popstate', onChange);
}

export function SearchClient({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const initialQuery = useSyncExternalStore(subscribeToLocation, getQueryFromLocation, () => '');
  const [typed, setTyped] = useState<string | null>(null);
  const query = typed ?? initialQuery;

  const results = useMemo(() => {
    const needle = normalize(query.trim());
    if (needle.length < 2) return [];

    const terms = needle.split(/\s+/);

    return products
      .map((product) => {
        const category = categories.find((item) => item.slug === product.categorySlug);
        const haystack = normalize(
          [
            t(product.name, locale),
            t(product.shortDescription, locale),
            t(product.description, locale),
            category ? t(category.name, locale) : '',
            ...product.fitment.map((fit) => `${fit.make} ${fit.model} ${fit.years}`),
            ...product.specs.map((spec) => `${t(spec.label, locale)} ${t(spec.value, locale)}`),
          ].join(' '),
        );
        const nameHaystack = normalize(t(product.name, locale));
        let score = 0;
        for (const term of terms) {
          if (!haystack.includes(term)) return null;
          score += nameHaystack.includes(term) ? 10 : 1;
        }
        return { product, score };
      })
      .filter(
        (entry): entry is { product: (typeof products)[number]; score: number } => entry !== null,
      )
      .sort((a, b) => b.score - a.score)
      .map((entry) => entry.product);
  }, [query, locale]);

  const hasQuery = query.trim().length >= 2;

  return (
    <div className="container-page pb-(--section)">
      <form
        role="search"
        aria-label={dict.search.label}
        onSubmit={(event) => event.preventDefault()}
        className="max-w-3xl"
      >
        <label htmlFor="search-input" className="sr-only">
          {dict.search.label}
        </label>
        <div className="relative">
          <SearchIcon className="pointer-events-none absolute left-4 top-1/2 size-6 -translate-y-1/2 text-text-muted" />
          <input
            id="search-input"
            type="search"
            value={query}
            onChange={(event) => setTyped(event.target.value)}
            placeholder={dict.search.placeholder}
            autoComplete="off"
            className="h-14 w-full rounded-md border border-border-strong bg-surface pl-13 pr-4 text-lg placeholder:text-text-muted"
          />
        </div>
        <p className="mt-3 flex flex-wrap items-center gap-x-4 text-text-secondary">
          {dict.search.examples}
          {dict.search.exampleTerms.map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => setTyped(term)}
              className="link min-h-8 text-text-primary"
            >
              {term}
            </button>
          ))}
        </p>
      </form>

      {hasQuery ? (
        <div className="mt-10">
          <p aria-live="polite" className="border-b border-border-strong pb-4 font-semibold">
            {dict.search.results(results.length, query.trim())}
          </p>
          {results.length > 0 ? (
            <ul className="mt-8 grid gap-x-4 gap-y-10 xs:grid-cols-2 lg:grid-cols-4 lg:gap-x-6">
              {results.map((product, index) => (
                <li key={product.slug}>
                  <ProductCard
                    product={product}
                    locale={locale}
                    dict={dict}
                    priority={index < 2}
                    headingLevel="h2"
                  />
                </li>
              ))}
            </ul>
          ) : (
            <div className="py-10">
              <h2 className="type-title">{dict.search.noResults(query.trim())}</h2>
              <p className="mt-3 text-text-secondary">{dict.search.noResultsHint}</p>
              <Button variant="secondary" onClick={() => setTyped('')} className="mt-6">
                {dict.search.clear}
              </Button>
            </div>
          )}
        </div>
      ) : (
        <section aria-labelledby="browse-heading" className="mt-14">
          <h2 id="browse-heading" className="type-title mb-6">
            {dict.search.browseByCategory}
          </h2>
          <ul className="grid grid-cols-2 gap-2 md:gap-3 lg:grid-cols-4">
            {categories.map((category) => (
              <li key={category.slug}>
                <Link
                  href={localePath(locale, `/categories/${category.slug}`)}
                  className="tile aspect-[16/10] [--band:5.5rem]"
                >
                  <Picture
                    name={category.image}
                    alt=""
                    ratio={0}
                    sizes="(min-width: 1024px) 24vw, 46vw"
                  />
                  <span className="type-name absolute inset-x-4 bottom-3.5 text-lg leading-tight">
                    {t(category.name, locale)}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
