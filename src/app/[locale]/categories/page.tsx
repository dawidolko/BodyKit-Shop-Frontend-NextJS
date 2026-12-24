/* The catalogue: part types first, then every part with filters. */
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CategoryGrid } from '@/components/home/CategoryGrid';
import { Breadcrumbs, PageHeader } from '@/components/layout/Breadcrumbs';
import { CatalogBrowser } from '@/components/product/CatalogBrowser';
import { Section } from '@/components/ui/Section';
import { pageMeta } from '@/lib/seo';
import { getDictionary } from '@/i18n';
import { isLocale } from '@/i18n/config';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const text = getDictionary(locale).catalog;
  return pageMeta({
    locale,
    path: '/categories',
    title: text.metaTitle,
    description: text.metaDescription,
  });
}

export default async function CategoriesPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return (
    <>
      <Breadcrumbs
        items={[{ href: '/categories', label: dict.nav.catalog }]}
        locale={locale}
        dict={dict}
      />
      <PageHeader title={dict.catalog.title} description={dict.catalog.description} />
      <div className="container-page mt-8">
        <CategoryGrid locale={locale} dict={dict} headingLevel={2} detailed />
      </div>
      <Section title={dict.catalog.partsHeading} id="all">
        <CatalogBrowser locale={locale} />
      </Section>
    </>
  );
}
