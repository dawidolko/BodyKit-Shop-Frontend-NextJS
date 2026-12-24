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
      <header className="container-page grid items-end gap-x-16 gap-y-5 pb-10 pt-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:pb-14 lg:pt-12">
        <h1 className="type-word max-w-[18ch]">{title}</h1>
        <div className="lg:pb-1.5">
          {text}
          {children}
        </div>
      </header>
    );
  }

  return (
    <header className="container-page grid items-stretch gap-x-16 gap-y-8 pb-12 pt-6 lg:grid-cols-2 lg:pb-16">
      <div className="flex flex-col justify-end gap-6 lg:pb-2 lg:pt-10">
        <h1 className="type-word max-w-[14ch]">{title}</h1>
        {text}
        {children}
      </div>
      <Picture
        name={image}
        alt={imageAlt}
        ratio={1.6}
        sizes="(min-width: 1024px) 45vw, 92vw"
        priority
        preloaded
        className="w-full rounded-md"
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
    <div className="mb-8 grid items-end gap-x-16 gap-y-4 border-b border-border-strong pb-6 lg:mb-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
      <h2 id={id} className="type-title max-w-[20ch]">
        {title}
      </h2>
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
        {text && <p className="max-w-[44ch] flex-1 basis-64 text-text-secondary">{text}</p>}
        {children}
      </div>
    </div>
  );
}
