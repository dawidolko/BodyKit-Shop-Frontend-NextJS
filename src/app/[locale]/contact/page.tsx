/**
 * Contact: the form on the left, the direct ways on the right.
 */
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ContactForm } from '@/components/contact/ContactForm';
import { Breadcrumbs, PageHeader } from '@/components/layout/Breadcrumbs';
import { JsonLd } from '@/components/seo/JsonLd';
import { pageSeo } from '@/content/seo';
import { getDictionary } from '@/i18n';
import { isLocale } from '@/i18n/config';
import { seoFor } from '@/lib/seo';
import { absoluteLocaleUrl, site } from '@/lib/site';

type PageProps = { params: Promise<{ locale: string }> };

const PATH = '/contact';

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  return isLocale(locale) ? seoFor(pageSeo.contact, locale, PATH) : {};
}

export default async function ContactPage({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const { contact } = dict;

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: pageSeo.contact[locale].title,
    url: absoluteLocaleUrl(locale, PATH),
  };

  return (
    <>
      <JsonLd data={schema} />
      <Breadcrumbs items={[{ href: PATH, label: dict.nav.contact }]} locale={locale} dict={dict} />
      <PageHeader title={contact.title} description={contact.description} />

      <div className="bg-surface">
        <div className="container-page section grid gap-x-20 gap-y-14 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
          <section aria-labelledby="form-heading">
            <h2 id="form-heading" className="sr-only">
              {contact.formHeading}
            </h2>
            <ContactForm locale={locale} />
          </section>

          <div>
            <h2 className="type-name text-xl">{contact.directContact}</h2>
            <p className="mt-3 text-(length:--text-lead)">
              <a href={`tel:${site.phoneHref}`} className="link font-semibold">
                {site.phone}
              </a>
              <br />
              <a href={`mailto:${site.email}`} className="link font-semibold">
                {site.email}
              </a>
            </p>
            <dl className="mt-7 space-y-4 text-text-secondary">
              <div>
                <dt className="font-semibold text-text-primary">{contact.openingHours}</dt>
                <dd>{contact.hoursValue}</dd>
                <dd className="text-sm text-text-muted">{contact.hoursNote}</dd>
              </div>
              <div>
                <dt className="font-semibold text-text-primary">{contact.address}</dt>
                <dd>
                  {site.address.street}
                  <br />
                  {site.address.postalCode} {site.address.city}
                </dd>
              </div>
            </dl>

            <h2 className="type-name mt-10 text-xl">{contact.departmentsHeading}</h2>
            <ul className="mt-3 border-t border-border-strong">
              {contact.departments.map((department) => (
                <li key={department.email} className="border-b border-border-subtle py-4">
                  <h3 className="font-semibold">{department.title}</h3>
                  <p className="text-text-secondary">{department.text}</p>
                  <a
                    href={`mailto:${department.email}`}
                    className="link inline-flex min-h-8 items-center"
                  >
                    {department.email}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}
