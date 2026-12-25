/**
 * Breadcrumb trail with BreadcrumbList data for search engines, and the title block that opens
 * every inner page. The last crumb is the page itself: plain text with aria-current.
 */
import Link from 'next/link';
import { JsonLd } from '@/components/seo/JsonLd';
import { ChevronRightIcon } from '@/components/ui/Icon';
import { Picture } from '@/components/ui/Picture';
import type { Dictionary } from '@/i18n';
import { localePath, type Locale } from '@/i18n/config';
import { absoluteLocaleUrl } from '@/lib/site';

export type Crumb = { href: string; label: string };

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
      <nav aria-label={dict.nav.breadcrumb} className="container-page pt-5">
        <ol className="flex flex-wrap items-center gap-x-1.5 text-sm text-text-muted">
          {all.map((crumb, index) =>
            index === all.length - 1 ? (
              <li key={crumb.href} aria-current="page" className="py-1 text-text-primary">
                {crumb.label}
              </li>
            ) : (
              <li key={crumb.href} className="flex items-center gap-1.5">
                <Link
                  href={localePath(locale, crumb.href)}
                  className="py-1 underline-offset-4 hover:text-text-primary hover:underline"
                >
                  {crumb.label}
                </Link>
                <ChevronRightIcon className="size-3.5" />
              </li>
            ),
          )}
        </ol>
      </nav>
    </>
  );
}

export function PageHeader({
  title,
  description,
  image,
  imageAlt = '',
  children,
}: {
  title: string;
  description?: string;
  image?: string;
  imageAlt?: string;
  children?: React.ReactNode;
}) {
  const text = description && (
    <p className="max-w-[58ch] text-(length:--text-lead) text-text-secondary">{description}</p>
  );

  if (!image) {
    return (
      <header className="container-page pb-7 pt-5 lg:pb-9 lg:pt-7">
        <h1 className="type-word max-w-[24ch]">{title}</h1>
        <div className="mt-3">
          {text}
          {children}
        </div>
      </header>
    );
  }

  return (
    <header className="container-page grid items-stretch gap-x-12 gap-y-6 pb-8 pt-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:pb-10">
      <div className="flex flex-col justify-center gap-4">
        <h1 className="type-word max-w-[18ch]">{title}</h1>
        {text}
        {children}
      </div>
      <Picture
        name={image}
        alt={imageAlt}
        ratio={2.1}
        sizes="(min-width: 1024px) 45vw, 92vw"
        priority
        preloaded
        className="w-full rounded-lg"
      />
    </header>
  );
}

export function SectionHead({
  id,
  title,
  text,
  children,
}: {
  id: string;
  title: string;
  text?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-x-10 gap-y-3 lg:mb-7">
      <div>
        <h2 id={id} className="type-title">
          {title}
        </h2>
        {text && <p className="mt-1.5 max-w-[76ch] text-text-secondary">{text}</p>}
      </div>
      {children}
    </div>
  );
}
