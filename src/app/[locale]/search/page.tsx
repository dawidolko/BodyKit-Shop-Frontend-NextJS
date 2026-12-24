/**
 * Search. Results differ only by a query, so there is nothing stable to index here.
 */
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Breadcrumbs, PageHeader } from '@/components/layout/Breadcrumbs';
import { SearchClient } from '@/components/search/SearchClient';
import { getDictionary } from '@/i18n';
import { isLocale } from '@/i18n/config';
import { pageMetadata } from '@/lib/seo';

type PageProps = { params: Promise<{ locale: string }> };

const PATH = '/search';

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return pageMetadata({
    locale,
    path: PATH,
    title: dict.search.title,
    description: dict.search.description,
    index: false,
  });
}

export default async function SearchPage({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return (
    <>
      <Breadcrumbs items={[{ href: PATH, label: dict.search.title }]} locale={locale} dict={dict} />
      <PageHeader title={dict.search.title} description={dict.search.description} />
      <SearchClient locale={locale} />
    </>
  );
}
