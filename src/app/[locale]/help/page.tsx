/* Short answers grouped by topic, with the guides below. */
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { GuideCard } from '@/components/guides/GuideCard';
import { Breadcrumbs, PageHeader } from '@/components/layout/Breadcrumbs';
import { JsonLd } from '@/components/seo/JsonLd';
import { Faq } from '@/components/ui/Faq';
import { Section } from '@/components/ui/Section';
import { guides } from '@/content/guides';
import { helpGroups } from '@/content/help';
import { faqSchema, pageMeta } from '@/lib/seo';
import { getDictionary } from '@/i18n';
import { isLocale } from '@/i18n/config';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return pageMeta({
    locale,
    path: '/help',
    title: dict.help.metaTitle,
    description: dict.help.metaDescription,
  });
}

export default async function HelpPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const text = dict.help;
  const groups = helpGroups[locale];

  return (
    <>
      <JsonLd data={faqSchema(groups.flatMap((group) => group.items))} />
      <Breadcrumbs items={[{ href: '/help', label: dict.nav.help }]} locale={locale} dict={dict} />
      <PageHeader title={text.title} description={text.description} />

      <div className="container-page mt-8 grid grid-cols-[minmax(0,1fr)] items-start gap-x-10 gap-y-6 lg:grid-cols-[15rem_minmax(0,1fr)]">
        <nav aria-label={text.onThisPage} className="lg:sticky lg:top-24">
          <ul className="flex flex-wrap gap-2 lg:grid lg:gap-0 lg:border-l lg:border-border-default">
            {groups.map((group) => (
              <li key={group.id}>
                <a
                  href={`#${group.id}`}
                  className="chip lg:min-h-10 lg:w-full lg:border-0 lg:bg-transparent lg:pl-4 lg:text-[0.9375rem] lg:hover:text-text-brand lg:hover:underline"
                >
                  {group.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="grid min-w-0 gap-10">
          {groups.map((group) => (
            <section key={group.id} id={group.id} className="scroll-mt-24">
              <h2 className="mb-3 text-xl">{group.title}</h2>
              <Faq items={group.items} />
            </section>
          ))}
        </div>
      </div>

      <Section title={text.usefulLinks}>
        <ul className="grid gap-4 md:grid-cols-3 md:gap-5">
          {guides.slice(3).map((guide) => (
            <li key={guide.slug}>
              <GuideCard guide={guide} locale={locale} dict={dict} />
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
