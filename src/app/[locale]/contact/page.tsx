/* Contact: a form that shows its checks, and the real addresses of the author. */
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ContactForm } from '@/components/contact/ContactForm';
import { Breadcrumbs, PageHeader } from '@/components/layout/Breadcrumbs';
import { pageMeta, withShopName } from '@/lib/seo';
import { site } from '@/lib/site';
import { getDictionary } from '@/i18n';
import { isLocale } from '@/i18n/config';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return pageMeta({
    locale,
    path: '/contact',
    title: withShopName(dict.contact.title),
    description: dict.contact.description,
    index: false,
  });
}

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const text = dict.contact;

  return (
    <>
      <Breadcrumbs
        items={[{ href: '/contact', label: dict.nav.contact }]}
        locale={locale}
        dict={dict}
      />
      <PageHeader title={text.title} description={text.description} />
      <div className="container-page mt-8 grid grid-cols-[minmax(0,1fr)] items-start gap-6 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-8">
        <section aria-labelledby="form-heading" className="sheet p-5 sm:p-7">
          <h2 id="form-heading" className="mb-5 text-xl">
            {text.formHeading}
          </h2>
          <ContactForm locale={locale} />
        </section>
        <aside aria-labelledby="aside-heading" className="sheet p-5 sm:p-6">
          <h2 id="aside-heading" className="text-lg">
            {text.asideHeading}
          </h2>
          <p className="mt-2 leading-relaxed text-text-secondary">{text.asideText}</p>
          <ul className="mt-3">
            <li>
              <a href={site.authorUrl} className="link inline-flex min-h-11 items-center">
                {text.authorSite}
              </a>
            </li>
            <li>
              <a
                href={`${site.repository}/issues`}
                className="link inline-flex min-h-11 items-center"
              >
                {text.authorIssues}
              </a>
            </li>
          </ul>
        </aside>
      </div>
    </>
  );
}
