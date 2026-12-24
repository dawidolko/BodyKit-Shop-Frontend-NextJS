/* Order form. Not indexed: it depends on the cart. */
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CheckoutForm } from '@/components/checkout/CheckoutForm';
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
    path: '/checkout',
    title: withShopName(dict.checkout.title),
    description: dict.checkout.description,
    index: false,
  });
}

export default async function CheckoutPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return (
    <>
      <Breadcrumbs
        items={[
          { href: '/cart', label: dict.cart.title },
          { href: '/checkout', label: dict.checkout.title },
        ]}
        locale={locale}
        dict={dict}
      />
      <PageHeader title={dict.checkout.title} description={dict.checkout.description} />
      <CheckoutForm locale={locale} />
    </>
  );
}
