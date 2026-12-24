/* Home page: the working configurator, then parts, sets, guides and cars. */
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CarCard } from '@/components/configurator/CarCard';
import { SetCard, type SetSlug } from '@/components/configurator/SetCard';
import { GuideCard } from '@/components/guides/GuideCard';
import { CategoryGrid } from '@/components/home/CategoryGrid';
import { FittingParts } from '@/components/home/FittingParts';
import { HomeConfigurator } from '@/components/home/HomeConfigurator';
import { JsonLd } from '@/components/seo/JsonLd';
import { LinkButton } from '@/components/ui/Button';
import { Section } from '@/components/ui/Section';
import { guides } from '@/content/guides';
import { cars, readySets } from '@/lib/configurator';
import { pageMeta } from '@/lib/seo';
import { absoluteLocaleUrl, absoluteUrl, site } from '@/lib/site';
import { getDictionary } from '@/i18n';
import { isLocale, localePath, localeTags } from '@/i18n/config';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { meta } = getDictionary(locale);
  return pageMeta({ locale, path: '/', title: meta.siteTitle, description: meta.siteDescription });
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const text = dict.home;
  const href = (path: string) => localePath(locale, path);

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          '@id': absoluteUrl('/#website'),
          name: site.name,
          description: dict.meta.siteDescription,
          url: absoluteLocaleUrl(locale, '/'),
          inLanguage: localeTags[locale],
          author: { '@type': 'Person', name: site.author, url: site.authorUrl },
        }}
      />

      <div className="container-page pt-5 sm:pt-8">
        <div className="mb-5 grid items-end gap-x-10 gap-y-2.5 sm:mb-6 lg:grid-cols-[minmax(0,1.9fr)_minmax(0,1fr)]">
          <h1 className="type-display-xl">{text.headline}</h1>
          <p className="max-w-xl leading-relaxed text-text-secondary sm:text-lg sm:leading-relaxed">
            {text.lead}
          </p>
        </div>
        <HomeConfigurator locale={locale} />
      </div>

      <FittingParts locale={locale} />

      <Section
        title={text.setsHeading}
        lead={text.setsLead}
        link={{ href: href('/packages'), label: text.setsLink }}
      >
        <div className="grid gap-4 md:grid-cols-3 md:gap-5">
          {readySets.map((set) => (
            <SetCard key={set.slug} slug={set.slug as SetSlug} locale={locale} dict={dict} />
          ))}
        </div>
      </Section>

      <Section
        title={text.categoriesHeading}
        link={{ href: href('/categories'), label: text.categoriesLink }}
      >
        <CategoryGrid locale={locale} dict={dict} />
      </Section>

      <Section title={text.guidesHeading} link={{ href: href('/guides'), label: text.guidesLink }}>
        <div className="grid gap-4 md:grid-cols-3 md:gap-5">
          {guides.slice(0, 3).map((guide) => (
            <GuideCard key={guide.slug} guide={guide} locale={locale} dict={dict} />
          ))}
        </div>
      </Section>

      <Section title={text.carsHeading} link={{ href: href('/cars'), label: dict.nav.allCars }}>
        <ul className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {cars.map((car) => (
            <li key={car.slug}>
              <CarCard car={car} locale={locale} dict={dict} />
            </li>
          ))}
        </ul>
      </Section>

      <section className="container-page mt-14 sm:mt-20">
        <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-5 border-t border-border-default pt-8">
          <div className="max-w-3xl">
            <h2 className="text-xl">{text.demoHeading}</h2>
            <p className="mt-2 leading-relaxed text-text-secondary">{text.demoText}</p>
          </div>
          <LinkButton href={href('/about')} variant="secondary" size="lg">
            {text.demoLink}
          </LinkButton>
        </div>
      </section>
    </>
  );
}
