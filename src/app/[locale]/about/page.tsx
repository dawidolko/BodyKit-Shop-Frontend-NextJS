/**
 * About the shop. The numbers are counted from the catalogue at build time.
 */
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Breadcrumbs, PageHeader, SectionHead } from '@/components/layout/Breadcrumbs';
import { LinkButton } from '@/components/ui/Button';
import { pageSeo } from '@/content/seo';
import { getDictionary } from '@/i18n';
import { isLocale, localePath } from '@/i18n/config';
import { listCars } from '@/lib/cars';
import { categories } from '@/lib/categories';
import { products } from '@/lib/products';
import { seoFor } from '@/lib/seo';

type PageProps = { params: Promise<{ locale: string }> };

const PATH = '/about';

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  return isLocale(locale) ? seoFor(pageSeo.about, locale, PATH) : {};
}

export default async function AboutPage({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const { about } = dict;

  const facts = [
    { value: products.length, label: about.facts.parts },
    { value: listCars(products).length, label: about.facts.models },
    { value: categories.length, label: about.facts.categories },
  ];

  return (
    <>
      <Breadcrumbs items={[{ href: PATH, label: dict.nav.about }]} locale={locale} dict={dict} />
      <PageHeader
        title={about.title}
        description={about.description}
        image="about-workshop"
        imageAlt={about.imageAlt}
      />

      <section aria-labelledby="story-heading" className="section bg-surface">
        <div className="container-page grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
          <div>
            <h2 id="story-heading" className="type-title max-w-[14ch]">
              {about.storyHeading}
            </h2>
            <h3 className="mt-10 font-semibold">{about.factsHeading}</h3>
            <dl className="mt-2">
              {facts.map((fact) => (
                <div
                  key={fact.label}
                  className="flex items-baseline gap-4 border-b border-border-subtle py-3"
                >
                  <dd className="order-1 w-16 text-3xl font-bold tabular-nums">{fact.value}</dd>
                  <dt className="order-2 text-text-secondary">{fact.label}</dt>
                </div>
              ))}
            </dl>
          </div>
          <div className="max-w-[62ch] space-y-5 text-(length:--text-lead) text-text-secondary">
            {about.story.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="values-heading" className="container-page section">
        <SectionHead id="values-heading" title={about.valuesHeading} />
        <ul>
          {about.values.map((value) => (
            <li
              key={value.title}
              className="grid gap-x-16 gap-y-2 border-b border-border-subtle py-6 first:pt-0 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]"
            >
              <h3 className="type-name text-xl">{value.title}</h3>
              <p className="max-w-[52ch] text-text-secondary">{value.text}</p>
            </li>
          ))}
        </ul>
        <div className="mt-14 grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
          <div>
            <h2 className="type-name text-xl">{about.photosHeading}</h2>
            <p className="mt-2 max-w-[56ch] text-text-secondary">{about.photosText}</p>
          </div>
          <div>
            <p className="max-w-[52ch] text-text-secondary">{about.asideText}</p>
            <LinkButton
              href={localePath(locale, '/contact')}
              variant="secondary"
              arrow
              className="mt-5"
            >
              {about.asideCta}
            </LinkButton>
          </div>
        </div>
      </section>
    </>
  );
}
