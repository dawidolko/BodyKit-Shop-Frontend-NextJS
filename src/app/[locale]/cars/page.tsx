/* Every car the shop has parts for. */
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CarCard } from '@/components/configurator/CarCard';
import { Breadcrumbs, PageHeader } from '@/components/layout/Breadcrumbs';
import { Section } from '@/components/ui/Section';
import { cars } from '@/lib/configurator';
import { pageMeta } from '@/lib/seo';
import { getDictionary } from '@/i18n';
import { isLocale, localePath } from '@/i18n/config';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const text = getDictionary(locale).cars;
  return pageMeta({
    locale,
    path: '/cars',
    title: text.metaTitle,
    description: text.metaDescription,
  });
}

export default async function CarsPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return (
    <>
      <Breadcrumbs items={[{ href: '/cars', label: dict.nav.cars }]} locale={locale} dict={dict} />
      <PageHeader title={dict.cars.title} description={dict.cars.lead} />
      <ul className="container-page mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        {cars.map((car) => (
          <li key={car.slug}>
            <CarCard car={car} locale={locale} dict={dict} headingLevel={2} />
          </li>
        ))}
      </ul>
      <Section
        title={dict.cars.howHeading}
        link={{
          href: localePath(locale, '/guides/wheel-offset-calculator'),
          label: dict.offset.heading,
        }}
      >
        <div className="grid gap-x-10 gap-y-7 md:grid-cols-3">
          {dict.cars.how.map((item) => (
            <div key={item.heading}>
              <h3 className="text-lg">{item.heading}</h3>
              <p className="mt-2 leading-relaxed text-text-secondary">{item.text}</p>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
