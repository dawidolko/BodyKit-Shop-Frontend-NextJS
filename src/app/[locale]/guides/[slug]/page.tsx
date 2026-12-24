/* One guide: text, contents, the parts it is about and the set to open. */
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CarPicture } from '@/components/car/CarPicture';
import { GuideBody } from '@/components/guides/GuideBody';
import { GuideCard } from '@/components/guides/GuideCard';
import { Breadcrumbs, PageHeader } from '@/components/layout/Breadcrumbs';
import { ProductCard } from '@/components/product/ProductCard';
import { JsonLd } from '@/components/seo/JsonLd';
import { LinkButton } from '@/components/ui/Button';
import { Faq } from '@/components/ui/Faq';
import { Section } from '@/components/ui/Section';
import { guideTexts } from '@/content/guide-texts';
import { getGuide, guides } from '@/content/guides';
import { buildToQuery, carName, getCar } from '@/lib/configurator';
import { getProduct } from '@/lib/products';
import { faqSchema, ogName, pageMeta } from '@/lib/seo';
import { absoluteLocaleUrl, absoluteUrl, site } from '@/lib/site';
import { formatDate, t } from '@/lib/utils';
import { getDictionary } from '@/i18n';
import { isLocale, locales, localePath } from '@/i18n/config';

type Params = { locale: string; slug: string };
type Props = { params: Promise<Params> };

export function generateStaticParams(): Params[] {
  return locales.flatMap((locale) => guides.map(({ slug }) => ({ locale, slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const guide = getGuide(slug);
  if (!isLocale(locale) || !guide) return {};
  return pageMeta({
    locale,
    path: `/guides/${slug}`,
    title: t(guide.metaTitle, locale),
    description: t(guide.metaDescription, locale),
  });
}

export default async function GuidePage({ params }: Props) {
  const { locale, slug } = await params;
  const guide = getGuide(slug);
  if (!isLocale(locale) || !guide) notFound();
  const dict = getDictionary(locale);
  const text = guideTexts[slug]![locale];
  const car = getCar(guide.build.car)!;
  const path = `/guides/${slug}`;
  const url = absoluteLocaleUrl(locale, path);
  const steps = text.sections
    .flatMap((section) => section.blocks)
    .find((block) => typeof block === 'object' && 'steps' in block);
  const index = guides.indexOf(guide);
  const related = [1, 2, 3].map((offset) => guides[(index + offset) % guides.length]!);

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: t(guide.title, locale),
          description: t(guide.metaDescription, locale),
          image: absoluteUrl(`/og/${locale}/${ogName(path)}.jpg`),
          datePublished: guide.updated,
          dateModified: guide.updated,
          inLanguage: locale,
          mainEntityOfPage: url,
          author: { '@type': 'Person', name: site.author, url: site.authorUrl },
        }}
      />
      <JsonLd data={faqSchema(text.faq)} />
      {steps && typeof steps === 'object' && 'steps' in steps && (
        <JsonLd
          data={{
            '@context': 'https://schema.org',
            '@type': 'HowTo',
            name: t(guide.title, locale),
            inLanguage: locale,
            step: steps.steps.map((step, position) => ({
              '@type': 'HowToStep',
              position: position + 1,
              name: step.title,
              text: step.text,
            })),
          }}
        />
      )}
      <Breadcrumbs
        items={[
          { href: '/guides', label: dict.nav.guides },
          { href: path, label: t(guide.title, locale) },
        ]}
        locale={locale}
        dict={dict}
      />
      <PageHeader title={t(guide.title, locale)} description={t(guide.lead, locale)} />
      <p className="container-page mt-3 text-sm text-text-muted">
        <time dateTime={guide.updated}>{formatDate(guide.updated, locale)}</time>
        {', '}
        {dict.guides.minutes(guide.minutes)}
      </p>

      <div className="container-page mt-8 grid grid-cols-[minmax(0,1fr)] items-start gap-x-12 gap-y-10 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <GuideBody text={text} locale={locale} />

        <aside className="grid gap-5 sm:grid-cols-2 lg:sticky lg:top-24 lg:grid-cols-1">
          <nav aria-label={dict.guides.contents} className="max-lg:hidden">
            <h2 className="text-base">{dict.guides.contents}</h2>
            <ul className="mt-2 border-l border-border-default">
              {text.sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="flex min-h-9 items-center py-1.5 pl-4 text-[0.9375rem] leading-snug text-text-secondary hover:text-text-brand hover:underline"
                  >
                    {section.heading}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="sheet overflow-hidden sm:col-span-2 lg:col-span-1">
            <div className="stage px-4 pb-4 pt-8">
              <CarPicture drawing={guide.build} />
            </div>
            <div className="p-4">
              <p className="font-semibold text-text-primary">{carName(car, locale)}</p>
              <LinkButton
                href={`${localePath(locale, '/configurator')}?${buildToQuery(guide.build)}`}
                className="mt-3 w-full"
                size="lg"
              >
                {dict.guides.tryIt}
              </LinkButton>
            </div>
          </div>
        </aside>
      </div>

      <Section title={dict.guides.partsHeading}>
        <ul className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3">
          {guide.products.map((productSlug) => (
            <li key={productSlug} className="max-md:last:hidden">
              <ProductCard product={getProduct(productSlug)!} locale={locale} dict={dict} />
            </li>
          ))}
        </ul>
      </Section>
      <Section title={dict.guides.faqHeading}>
        <Faq items={text.faq} />
      </Section>
      <Section title={dict.guides.relatedHeading}>
        <ul className="grid gap-4 md:grid-cols-3 md:gap-5">
          {related.map((item) => (
            <li key={item.slug}>
              <GuideCard guide={item} locale={locale} dict={dict} />
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
