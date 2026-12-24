/* Breadcrumb trail with its structured data, and the title block of inner pages. */
import Link from 'next/link';
import type { ReactNode } from 'react';
import { ChevronRightIcon } from '@/components/ui/Icon';
import { JsonLd } from '@/components/seo/JsonLd';
import { absoluteLocaleUrl } from '@/lib/site';
import { cn } from '@/lib/utils';
import type { Dictionary } from '@/i18n';
import { localePath, type Locale } from '@/i18n/config';

export type Crumb = { href: string; label: string };

/**
 * Breadcrumb trail with BreadcrumbList structured data.
 * The last entry is the current page: not a link, and marked aria-current.
 */
export function Breadcrumbs({
  items,
  locale,
  dict,
}: {
  items: Crumb[];
  locale: Locale;
  dict: Dictionary;
}) {
  const all: Crumb[] = [{ href: '/', label: dict.nav.homeLabel }, ...items];

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: all.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.label,
      item: absoluteLocaleUrl(locale, crumb.href),
    })),
  };

  return (
    <>
      <JsonLd data={schema} />
      <nav
        aria-label={dict.nav.breadcrumb}
        className="container-page pt-3 sm:pt-5 pointer-coarse:pt-1.5"
      >
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-text-muted">
          {all.map((crumb, index) => {
            const isLast = index === all.length - 1;
            return (
              <li
                key={crumb.href + crumb.label}
                className={cn('flex items-center gap-2', isLast && 'max-sm:sr-only')}
              >
                {isLast ? (
                  <span aria-current="page" className="font-medium text-text-secondary">
                    {crumb.label}
                  </span>
                ) : (
                  <>
                    <Link
                      href={localePath(locale, crumb.href)}
                      className="inline-flex min-h-8 items-center pointer-coarse:min-h-11 transition-colors hover:text-text-brand hover:underline"
                    >
                      {crumb.label}
                    </Link>
                    <ChevronRightIcon
                      className={cn(
                        'size-3.5 text-text-muted',
                        index === all.length - 2 && 'max-sm:hidden',
                      )}
                    />
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}

/** Title and lead of an inner page. Children sit on the right on wide screens. */
export function PageHeader({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children?: ReactNode;
}) {
  return (
    <header className="container-page flex flex-wrap items-end justify-between gap-x-10 gap-y-5 pt-3 sm:pt-4">
      <div className="max-w-5xl">
        <h1 className="type-display-lg">{title}</h1>
        {description && (
          <p className="mt-3 max-w-3xl text-[1.0625rem] leading-relaxed text-text-secondary sm:text-lg sm:leading-relaxed">
            {description}
          </p>
        )}
      </div>
      {children}
    </header>
  );
}
