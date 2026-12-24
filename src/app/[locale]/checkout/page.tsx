/**
 * Checkout. Kept out of search results, because it depends on the cart of one visitor.
 */
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CheckoutForm } from '@/components/checkout/CheckoutForm';
import { Breadcrumbs, PageHeader } from '@/components/layout/Breadcrumbs';
import { getDictionary } from '@/i18n';
import { isLocale } from '@/i18n/config';
import { pageMetadata } from '@/lib/seo';

type PageProps = { params: Promise<{ locale: string }> };

const PATH = '/checkout';

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return pageMetadata({
    locale,
    path: PATH,
    title: dict.checkout.title,
    description: dict.checkout.description,
    index: false,
  });
}

export default async function CheckoutPage({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return (
    <>
      <Breadcrumbs
        items={[
          { href: '/cart', label: dict.cart.title },
          { href: PATH, label: dict.checkout.title },
        ]}
        locale={locale}
        dict={dict}
      />
      <PageHeader title={dict.checkout.title} description={dict.checkout.description} />
      <CheckoutForm locale={locale} />
    </>
  );
}
