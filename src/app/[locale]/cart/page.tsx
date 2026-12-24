/**
 * The cart. Kept out of search results, because it only exists in one browser.
 */
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CartClient } from '@/components/cart/CartClient';
import { Breadcrumbs, PageHeader } from '@/components/layout/Breadcrumbs';
import { getDictionary } from '@/i18n';
import { isLocale } from '@/i18n/config';
import { pageMetadata } from '@/lib/seo';

type PageProps = { params: Promise<{ locale: string }> };

const PATH = '/cart';

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return pageMetadata({
    locale,
    path: PATH,
    title: dict.cart.title,
    description: dict.cart.metaDescription,
    index: false,
  });
}

export default async function CartPage({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return (
    <>
      <Breadcrumbs items={[{ href: PATH, label: dict.cart.title }]} locale={locale} dict={dict} />
      <PageHeader title={dict.cart.title} />
      <CartClient locale={locale} />
    </>
  );
}
