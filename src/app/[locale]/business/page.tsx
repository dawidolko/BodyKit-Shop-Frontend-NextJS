/**
 * For workshops: the parts that need one, with the fitting row taken from their data sheets, then
 * what an account would include and what to send.
 */
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Breadcrumbs, PageHeader, SectionHead } from '@/components/layout/Breadcrumbs';
import { LinkButton } from '@/components/ui/Button';
import { ArrowUpRightIcon } from '@/components/ui/Icon';
import { Picture } from '@/components/ui/Picture';
import { pageSeo } from '@/content/seo';
import { getDictionary } from '@/i18n';
import { isLocale, localePath } from '@/i18n/config';
import { fitmentLine } from '@/lib/fitment-text';
import { pickProducts } from '@/lib/products';
import { seoFor } from '@/lib/seo';
import { t } from '@/lib/utils';

type PageProps = { params: Promise<{ locale: string }> };

const PATH = '/business';
const workshopParts = [
  'track-lip-aero-splitter',
  'widebody-flare-kit',
  'gt-wing-1400',
  'street-comfort-coilovers',
  'sport-304-catback-exhaust',
];

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  return isLocale(locale) ? seoFor(pageSeo.business, locale, PATH) : {};
}

export default async function BusinessPage({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const { business } = dict;

  return (
    <>
      <Breadcrumbs items={[{ href: PATH, label: dict.nav.business }]} locale={locale} dict={dict} />
      <PageHeader
        title={business.title}
        description={business.description}
        image="head-business"
        imageAlt={business.imageAlt}
      />

      <section aria-labelledby="jobs-heading" className="section bg-surface">
        <div className="container-page">
          <SectionHead id="jobs-heading" title={business.jobsHeading} text={business.jobsLead} />
          <ul className="-mt-8 lg:-mt-10">
            {pickProducts(workshopParts).map((product) => {
              const fitting = product.specs.find((spec) => spec.label.en === 'Fitting');
              return (
                <li key={product.slug} className="border-b border-border-subtle">
                  <Link
                    href={localePath(locale, `/products/${product.slug}`)}
                    className="row-link grid grid-cols-[6rem_minmax(0,1fr)] items-center gap-x-6 gap-y-1 py-5 md:grid-cols-[8rem_minmax(0,1.2fr)_minmax(0,1fr)_auto]"
                  >
                    <Picture
                      name={product.images[0]!}
                      alt=""
                      sizes="8rem"
                      className="row-span-2 rounded-md md:row-span-1"
                    />
                    <span>
                      <span className="type-name block text-xl">{t(product.name, locale)}</span>
                      <span className="type-data mt-0.5 block text-text-secondary">
                        {fitmentLine(product, locale)}
                      </span>
                    </span>
                    {fitting && (
                      <span className="text-text-secondary">
                        <span className="sr-only">{business.jobColumn}: </span>
                        {t(fitting.value, locale)}
                      </span>
                    )}
                    <span className="arrow-circle hidden md:inline-flex">
                      <ArrowUpRightIcon />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <div className="container-page section grid gap-x-16 gap-y-14 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <section aria-labelledby="benefits-heading">
          <h2 id="benefits-heading" className="type-title max-w-[18ch]">
            {business.benefitsHeading}
          </h2>
          <ul className="mt-7 border-t border-border-strong">
            {business.benefits.map((benefit) => (
              <li key={benefit.title} className="border-b border-border-subtle py-5">
                <h3 className="type-name text-lg">{benefit.title}</h3>
                <p className="mt-1 max-w-[52ch] text-text-secondary">{benefit.text}</p>
              </li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="apply-heading">
          <h2 id="apply-heading" className="type-title">
            {business.applyHeading}
          </h2>
          <ol className="mt-7 list-decimal space-y-3 pl-5 text-(length:--text-lead) marker:font-semibold">
            {business.applySteps.map((step) => (
              <li key={step} className="pl-2">
                {step}
              </li>
            ))}
          </ol>
          <p className="mt-6 text-text-secondary">{business.applyNote}</p>
          <LinkButton href={localePath(locale, '/contact')} arrow className="mt-6">
            {business.applyCta}
          </LinkButton>
        </section>
      </div>
    </>
  );
}
