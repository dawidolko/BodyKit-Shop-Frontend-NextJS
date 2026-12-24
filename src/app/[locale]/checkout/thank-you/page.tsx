/**
 * Order confirmation of the demo shop. Reached only after the form, so it is not indexed.
 */
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { LinkButton } from '@/components/ui/Button';
import { CheckIcon } from '@/components/ui/Icon';
import { getDictionary } from '@/i18n';
import { isLocale, localePath } from '@/i18n/config';
import { pageMetadata } from '@/lib/seo';

type PageProps = { params: Promise<{ locale: string }> };

const PATH = '/checkout/thank-you';

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return pageMetadata({
    locale,
    path: PATH,
    title: dict.thankYou.title,
    description: dict.thankYou.lead,
    index: false,
  });
}

export default async function ThankYouPage({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const { thankYou } = getDictionary(locale);

  return (
    <div className="container-page section grid gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
      <div>
        <CheckIcon className="size-12 text-success" />
        <h1 className="type-word mt-5 max-w-[14ch]">{thankYou.title}</h1>
        <p className="mt-5 max-w-[56ch] text-(length:--text-lead) text-text-secondary">
          {thankYou.lead}
        </p>
        <p className="mt-6 text-text-secondary">
          {thankYou.orderNumber}
          <span className="block text-2xl font-bold tabular-nums text-text-primary">
            BK-2026-04812
          </span>
        </p>
        <p className="mt-6 max-w-[56ch] rounded-md bg-bg-muted p-4">
          <strong className="font-semibold">{thankYou.demoNoteStrong}</strong> {thankYou.demoNote}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <LinkButton href={localePath(locale, '/categories')} arrow>
            {thankYou.backToCatalog}
          </LinkButton>
          <LinkButton href={localePath(locale, '/account')} variant="secondary">
            {thankYou.accountPanel}
          </LinkButton>
        </div>
      </div>
      <ol className="border-t border-border-strong lg:self-start">
        {thankYou.steps.map((step, index) => (
          <li
            key={step.title}
            className="grid grid-cols-[5rem_minmax(0,1fr)] gap-x-5 border-b border-border-subtle py-7"
          >
            <span aria-hidden="true" className="step-number">
              {index + 1}
            </span>
            <div>
              <h2 className="type-name text-lg">{step.title}</h2>
              <p className="mt-1 text-text-secondary">{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
