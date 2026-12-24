/* What is real and what is invented in this project, and who made it. */
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CreditsLink } from '@/components/layout/CreditsLink';
import { Breadcrumbs, PageHeader } from '@/components/layout/Breadcrumbs';
import { JsonLd } from '@/components/seo/JsonLd';
import { LinkButton } from '@/components/ui/Button';
import { Picture } from '@/components/ui/Picture';
import { pageMeta } from '@/lib/seo';
import { absoluteLocaleUrl, site } from '@/lib/site';
import { getDictionary } from '@/i18n';
import { isLocale, localePath } from '@/i18n/config';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return pageMeta({
    locale,
    path: '/about',
    title: dict.about.metaTitle,
    description: dict.about.metaDescription,
  });
}

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const text = dict.about;

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'AboutPage',
          name: text.title,
          url: absoluteLocaleUrl(locale, '/about'),
          inLanguage: locale,
          author: { '@type': 'Person', name: site.author, url: site.authorUrl },
        }}
      />
      <Breadcrumbs
        items={[{ href: '/about', label: dict.nav.about }]}
        locale={locale}
        dict={dict}
      />
      <PageHeader title={text.title} description={text.description} />

      <div className="container-page mt-8 grid grid-cols-[minmax(0,1fr)] items-start gap-x-12 gap-y-8 lg:grid-cols-[minmax(0,1fr)_24rem]">
        <div className="prose">
          {text.sections.map((section) => (
            <section key={section.title} className="[&+section]:mt-10">
              <h2 className="!mt-0">{section.title}</h2>
              {section.text.map((paragraph) => (
                <p key={paragraph} className="mt-3">
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
        </div>
        <aside className="grid gap-5 lg:sticky lg:top-24">
          <Picture
            name="about-workshop"
            alt={text.imageAlt}
            ratio={3 / 2}
            sizes="(min-width: 1024px) 24rem, 100vw"
            className="w-full rounded-xl bg-bg-muted"
          />
          <div className="sheet p-5">
            <h2 className="text-lg">{text.authorHeading}</h2>
            <p className="mt-2 leading-relaxed text-text-secondary">{text.author}</p>
            <ul className="mt-2">
              <li>
                <a href={site.authorUrl} className="link inline-flex min-h-11 items-center">
                  {text.authorSite}
                </a>
              </li>
              <li>
                <a href={site.repository} className="link inline-flex min-h-11 items-center">
                  {text.authorCode}
                </a>
              </li>
              <li>
                <CreditsLink label={dict.footer.links.photos} />
              </li>
            </ul>
            <LinkButton
              href={localePath(locale, '/configurator')}
              size="lg"
              className="mt-3 w-full"
            >
              {text.asideCta}
            </LinkButton>
          </div>
        </aside>
      </div>
    </>
  );
}
