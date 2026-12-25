/**
 * One group of parts: what it is for, a photo and the filtered list.
 */
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Breadcrumbs, PageHeader } from '@/components/layout/Breadcrumbs';
import { GroupLinks } from '@/components/product/GroupLinks';
import { ProductFilters } from '@/components/product/ProductFilters';
import { JsonLd } from '@/components/seo/JsonLd';
import { categorySeo } from '@/content/seo';
import { getDictionary } from '@/i18n';
import { isLocale, locales } from '@/i18n/config';
import { categories, getCategory } from '@/lib/categories';
import { getProductsByCategory } from '@/lib/products';
import { seoFor } from '@/lib/seo';
import { absoluteLocaleUrl } from '@/lib/site';
import { t } from '@/lib/utils';

type Params = { locale: string; slug: string };
type PageProps = { params: Promise<Params> };

export function generateStaticParams(): Params[] {
  return locales.flatMap((locale) => categories.map(({ slug }) => ({ locale, slug })));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const text = categorySeo[slug];
  return isLocale(locale) && text ? seoFor(text, locale, `/categories/${slug}`) : {};
}

export default async function CategoryPage({ params }: PageProps) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const category = getCategory(slug);
  if (!category) notFound();

  const products = getProductsByCategory(category.slug);
  const name = t(category.name, locale);
  const description = t(category.description, locale);
  const path = `/categories/${category.slug}`;

  const collection = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name,
    description,
    url: absoluteLocaleUrl(locale, path),
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: products.length,
      itemListElement: products.map((product, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        url: absoluteLocaleUrl(locale, `/products/${product.slug}`),
        name: t(product.name, locale),
      })),
    },
  };

  return (
    <>
      <JsonLd data={collection} />
      <Breadcrumbs
        items={[
          { href: '/categories', label: dict.catalog.title },
          { href: path, label: name },
        ]}
        locale={locale}
        dict={dict}
      />
      <PageHeader title={name} description={description} image={category.image} />
      <GroupLinks locale={locale} dict={dict} current={category.slug} />
      <ProductFilters products={products} locale={locale} />
    </>
  );
}
