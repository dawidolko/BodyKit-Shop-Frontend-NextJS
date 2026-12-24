/* For shops and workshops that want to reuse the configurator. */
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Breadcrumbs, PageHeader } from '@/components/layout/Breadcrumbs';
import { Picture } from '@/components/ui/Picture';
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
    path: '/business',
    title: withShopName(dict.business.title),
    description: dict.business.description,
    index: false,
  });
}

export default async function BusinessPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const text = dict.business;

  return (
    <>
      <Breadcrumbs
        items={[{ href: '/business', label: dict.nav.business }]}
        locale={locale}
        dict={dict}
      />
      <PageHeader title={text.title} description={text.description} />
      <div className="container-page mt-8 grid items-start gap-x-12 gap-y-8 lg:grid-cols-2">
        <Picture
          name="business-fleet"
          alt={text.imageAlt}
          ratio={4 / 3}
          sizes="(min-width: 1024px) 40rem, 100vw"
          className="w-full rounded-xl bg-bg-muted"
        />
        <section>
          <h2 className="type-display-md">{text.whatHeading}</h2>
          <ul className="mt-4 grid gap-5">
            {text.what.map((item) => (
              <li key={item.title}>
                <h3 className="text-[1.0625rem]">{item.title}</h3>
                <p className="mt-1 leading-relaxed text-text-secondary">{item.text}</p>
              </li>
            ))}
          </ul>
        </section>
        <section className="lg:col-span-2">
          <h2 className="type-display-md">{text.stepsHeading}</h2>
          <div className="prose mt-4">
            <ol>
              {text.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>
          <a
            href={site.repository}
            className="btn mt-6 min-h-11 bg-accent px-5 text-base text-text-on-brand hover:bg-accent-hover"
          >
            {text.cta}
          </a>
        </section>
      </div>
    </>
  );
}
