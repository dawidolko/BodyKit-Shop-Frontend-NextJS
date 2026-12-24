/* Everything the site keeps in this browser, with a button that deletes it. */
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SavedData } from '@/components/account/SavedData';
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
    path: '/account',
    title: withShopName(dict.account.title),
    description: dict.account.description,
    index: false,
  });
}

export default async function AccountPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return (
    <>
      <Breadcrumbs
        items={[{ href: '/account', label: dict.account.title }]}
        locale={locale}
        dict={dict}
      />
      <PageHeader title={dict.account.title} description={dict.account.description} />
      <SavedData locale={locale} />
    </>
  );
}
