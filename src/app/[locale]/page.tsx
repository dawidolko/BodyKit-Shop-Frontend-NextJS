/**
 * Home page. The h1 is inside Hero.
 */
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CarShelf } from '@/components/home/CarShelf';
import { CategoryMosaic } from '@/components/home/CategoryMosaic';
import { ClosingBand } from '@/components/home/ClosingBand';
import { Hero } from '@/components/home/Hero';
import { ProcessSection } from '@/components/home/ProcessSection';
import { SetsList } from '@/components/home/SetsList';
import { SectionHead } from '@/components/layout/Breadcrumbs';
import { JsonLd } from '@/components/seo/JsonLd';
import { pageSeo } from '@/content/seo';
import { getDictionary } from '@/i18n';
import { isLocale, localePath, localeTags } from '@/i18n/config';
import { seoFor } from '@/lib/seo';
import { absoluteLocaleUrl, absoluteUrl, site } from '@/lib/site';

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  return isLocale(locale) ? seoFor(pageSeo.home, locale, '/') : {};
}

export default async function HomePage({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  const organization = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': absoluteUrl('/#organization'),
    name: site.name,
    description: pageSeo.home[locale].description,
    url: absoluteLocaleUrl(locale, '/'),
    logo: absoluteUrl('/icon-512.png'),
  };

  const website = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': absoluteUrl('/#website'),
    name: site.name,
    url: absoluteLocaleUrl(locale, '/'),
    inLanguage: localeTags[locale],
  };

  return (
    <>
      <JsonLd data={[organization, website]} />
      <Hero locale={locale} dict={dict} />
      <section aria-labelledby="categories-heading" className="section">
        <div className="container-page">
          <SectionHead
            id="categories-heading"
            title={dict.home.categoriesHeading}
            text={dict.home.categoriesLead}
          >
            <Link href={localePath(locale, '/categories')} className="link font-semibold">
              {dict.home.categoriesLink}
            </Link>
          </SectionHead>
          <CategoryMosaic locale={locale} dict={dict} />
        </div>
      </section>
      <CarShelf locale={locale} />
      <ProcessSection locale={locale} dict={dict} />
      <SetsList locale={locale} dict={dict} />
      <ClosingBand locale={locale} dict={dict} />
    </>
  );
}
