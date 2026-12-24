/* The configurator page: the tool first, then how it works and common questions. */
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Configurator } from '@/components/configurator/Configurator';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { JsonLd } from '@/components/seo/JsonLd';
import { Faq } from '@/components/ui/Faq';
import { Section } from '@/components/ui/Section';
import { absoluteLocaleUrl } from '@/lib/site';
import { faqSchema, pageMeta } from '@/lib/seo';
import { getDictionary } from '@/i18n';
import { isLocale } from '@/i18n/config';

type Props = { params: Promise<{ locale: string }> };
const PATH = '/configurator';

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const text = getDictionary(locale).configurator;
  return pageMeta({
    locale,
    path: PATH,
    title: text.metaTitle,
    description: text.metaDescription,
  });
}

export default async function ConfiguratorPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const text = dict.configurator;

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: text.title,
          description: text.metaDescription,
          url: absoluteLocaleUrl(locale, PATH),
          inLanguage: locale,
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'Any',
          browserRequirements: 'JavaScript',
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'PLN' },
        }}
      />
      <JsonLd data={faqSchema(text.faq)} />
      <div className="max-sm:hidden">
        <Breadcrumbs items={[{ href: PATH, label: text.title }]} locale={locale} dict={dict} />
      </div>
      <header className="container-page pb-3 pt-3 lg:pb-0">
        <h1 className="type-display-md !font-[800] italic [font-family:var(--font-display)]">
          {text.title}
        </h1>
        <p className="mt-1 hidden text-text-secondary sm:block">{text.lead}</p>
      </header>

      <Configurator locale={locale} />

      <Section title={text.howHeading}>
        <ul className="grid gap-x-8 gap-y-6 md:grid-cols-3">
          {text.how.map((item) => (
            <li key={item.title}>
              <h3 className="text-lg">{item.title}</h3>
              <p className="mt-1.5 leading-relaxed text-text-secondary">{item.text}</p>
            </li>
          ))}
        </ul>
      </Section>
      <Section title={text.faqHeading}>
        <Faq items={text.faq} />
      </Section>
    </>
  );
}
