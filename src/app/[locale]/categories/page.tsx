/**
 * All parts in one list, with the eight groups as links above it.
 */
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Breadcrumbs, PageHeader } from '@/components/layout/Breadcrumbs';
import { GroupLinks } from '@/components/product/GroupLinks';
import { ProductFilters } from '@/components/product/ProductFilters';
import { JsonLd } from '@/components/seo/JsonLd';
import { pageSeo } from '@/content/seo';
import { getDictionary } from '@/i18n';
import { isLocale } from '@/i18n/config';
import { products } from '@/lib/products';
import { seoFor } from '@/lib/seo';
import { absoluteLocaleUrl } from '@/lib/site';
import { t } from '@/lib/utils';

type PageProps = { params: Promise<{ locale: string }> };

const PATH = '/categories';

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  return isLocale(locale) ? seoFor(pageSeo.categories, locale, PATH) : {};
}

export default async function CategoriesPage({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  const itemList = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: dict.catalog.title,
    numberOfItems: products.length,
    itemListElement: products.map((product, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      url: absoluteLocaleUrl(locale, `/products/${product.slug}`),
      name: t(product.name, locale),
    })),
  };

  return (
    <>
      <JsonLd data={itemList} />
      <Breadcrumbs
        items={[{ href: PATH, label: dict.catalog.title }]}
        locale={locale}
        dict={dict}
      />
      <PageHeader title={dict.catalog.title} description={dict.catalog.description} />
      <GroupLinks locale={locale} dict={dict} />
      <ProductFilters products={products} locale={locale} />
    </>
  );
}
