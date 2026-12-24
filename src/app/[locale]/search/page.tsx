/* Search results. Not indexed: the pages differ only by the phrase in the address. */
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Breadcrumbs, PageHeader } from '@/components/layout/Breadcrumbs';
import { SearchClient } from '@/components/search/SearchClient';
import { pageMeta, withShopName } from '@/lib/seo';
import { getDictionary } from '@/i18n';
import { isLocale } from '@/i18n/config';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const text = getDictionary(locale).search;
  return pageMeta({
    locale,
    path: '/search',
    title: withShopName(text.title),
    description: text.description,
    index: false,
  });
}

export default async function SearchPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return (
    <>
      <Breadcrumbs
        items={[{ href: '/search', label: dict.search.title }]}
        locale={locale}
        dict={dict}
      />
      <PageHeader title={dict.search.title} description={dict.search.description} />
      <SearchClient locale={locale} />
    </>
  );
}
