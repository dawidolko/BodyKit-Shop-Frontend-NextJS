/* Terms and privacy of a demonstration that sells and collects nothing. */
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Breadcrumbs, PageHeader } from '@/components/layout/Breadcrumbs';
import { CreditsLink } from '@/components/layout/CreditsLink';
import { pageMeta, withShopName } from '@/lib/seo';
import { formatDate } from '@/lib/utils';
import { getDictionary } from '@/i18n';
import { isLocale, localePath } from '@/i18n/config';

const UPDATED = '2026-12-24';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return pageMeta({
    locale,
    path: '/terms',
    title: withShopName(dict.terms.title),
    description: dict.terms.metaDescription,
    index: false,
  });
}

export default async function TermsPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const text = dict.terms;

  return (
    <>
      <Breadcrumbs items={[{ href: '/terms', label: text.title }]} locale={locale} dict={dict} />
      <PageHeader title={text.title} description={text.description} />
      <div className="container-page">
        <p className="mt-3 text-sm text-text-muted">
          {text.updated} <time dateTime={UPDATED}>{formatDate(UPDATED, locale)}</time>
        </p>
        <div className="prose mt-8">
          {text.sections.map((section) => (
            <section key={section.id} id={section.id} className="[&+section]:mt-10">
              <h2 className="!mt-0">{section.title}</h2>
              {section.text.map((paragraph) => (
                <p key={paragraph} className="mt-3">
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
        </div>
        <ul className="mt-6">
          <li>
            <Link
              href={localePath(locale, '/account')}
              className="link inline-flex min-h-11 items-center"
            >
              {text.savedLink}
            </Link>
          </li>
          <li>
            <CreditsLink label={text.creditsLink} />
          </li>
        </ul>
      </div>
    </>
  );
}
