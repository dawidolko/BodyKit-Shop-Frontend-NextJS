/* The cart. Not indexed: every visitor has their own. */
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CartClient } from '@/components/cart/CartClient';
import { Breadcrumbs, PageHeader } from '@/components/layout/Breadcrumbs';
import { pageMeta, withShopName } from '@/lib/seo';
import { getDictionary } from '@/i18n';
import { isLocale } from '@/i18n/config';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return pageMeta({
    locale,
    path: '/cart',
    title: withShopName(dict.cart.title),
    description: dict.cart.metaDescription,
    index: false,
  });
}

export default async function CartPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return (
    <>
      <Breadcrumbs
        items={[{ href: '/cart', label: dict.cart.title }]}
        locale={locale}
        dict={dict}
      />
      <PageHeader title={dict.cart.title} />
      <CartClient locale={locale} />
    </>
  );
}
