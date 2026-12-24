/* All guides on one page. */
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { GuideCard } from '@/components/guides/GuideCard';
import { Breadcrumbs, PageHeader } from '@/components/layout/Breadcrumbs';
import { guides } from '@/content/guides';
import { pageMeta } from '@/lib/seo';
import { getDictionary } from '@/i18n';
import { isLocale } from '@/i18n/config';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const text = getDictionary(locale).guides;
  return pageMeta({
    locale,
    path: '/guides',
    title: text.metaTitle,
    description: text.metaDescription,
  });
}

export default async function GuidesPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return (
    <>
      <Breadcrumbs
        items={[{ href: '/guides', label: dict.nav.guides }]}
        locale={locale}
        dict={dict}
      />
      <PageHeader title={dict.guides.title} description={dict.guides.lead} />
      <ul className="container-page mt-8 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
        {guides.map((guide) => (
          <li key={guide.slug}>
            <GuideCard guide={guide} locale={locale} dict={dict} headingLevel={2} />
          </li>
        ))}
      </ul>
    </>
  );
}
