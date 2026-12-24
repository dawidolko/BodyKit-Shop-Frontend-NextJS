/* The three ready sets, each drawn, listed and priced from its parts. */
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { SetCard, type SetSlug } from '@/components/configurator/SetCard';
import { Breadcrumbs, PageHeader } from '@/components/layout/Breadcrumbs';
import { LinkButton } from '@/components/ui/Button';
import { Section } from '@/components/ui/Section';
import { buildLines, buildTotal, carName, getCar, readySets } from '@/lib/configurator';
import { pageMeta } from '@/lib/seo';
import { formatPrice } from '@/lib/utils';
import { getDictionary } from '@/i18n';
import { isLocale, localePath } from '@/i18n/config';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const text = getDictionary(locale).packages;
  return pageMeta({
    locale,
    path: '/packages',
    title: text.metaTitle,
    description: text.metaDescription,
  });
}

export default async function PackagesPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const text = dict.packages;

  return (
    <>
      <Breadcrumbs
        items={[{ href: '/packages', label: dict.nav.packages }]}
        locale={locale}
        dict={dict}
      />
      <PageHeader title={text.title} description={text.description} />
      <div className="container-page mt-8 grid gap-6">
        {readySets.map((set, index) => (
          <SetCard
            key={set.slug}
            slug={set.slug as SetSlug}
            locale={locale}
            dict={dict}
            detailed
            eager={index === 0}
          />
        ))}
      </div>

      <Section title={text.compareHeading}>
        <div className="sheet relative overflow-hidden">
          <table className="data-table data-table--stack">
            <thead>
              <tr>
                <th scope="col">{text.compareColumns.set}</th>
                <th scope="col">{text.compareColumns.car}</th>
                <th scope="col">{text.compareColumns.parts}</th>
                <th scope="col">{text.compareColumns.fitting}</th>
                <th scope="col">{text.compareColumns.price}</th>
              </tr>
            </thead>
            <tbody>
              {readySets.map((set) => {
                const item = text.items[set.slug as SetSlug];
                return (
                  <tr key={set.slug}>
                    <th scope="row">
                      <Link href={`#${set.slug}`} className="link">
                        {item.name}
                      </Link>
                    </th>
                    <td data-label={text.compareColumns.car}>
                      {carName(getCar(set.car)!, locale)}
                    </td>
                    <td data-label={text.compareColumns.parts}>{buildLines(set.parts).length}</td>
                    <td className="max-w-80" data-label={text.compareColumns.fitting}>
                      {item.note}
                    </td>
                    <td
                      className="type-data whitespace-nowrap"
                      data-label={text.compareColumns.price}
                    >
                      {formatPrice(buildTotal(set.parts), locale)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          <p className="text-text-secondary">{text.footer}</p>
          <LinkButton href={`${localePath(locale, '/configurator')}`} size="lg">
            {text.footerLink}
          </LinkButton>
        </div>
      </Section>
    </>
  );
}
