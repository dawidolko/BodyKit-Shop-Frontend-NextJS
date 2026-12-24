/* What a visitor sees after the order form. States plainly that nothing was ordered. */
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { LinkButton } from '@/components/ui/Button';
import { CheckIcon } from '@/components/ui/Icon';
import { pageMeta, withShopName } from '@/lib/seo';
import { getDictionary } from '@/i18n';
import { isLocale, localePath } from '@/i18n/config';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return pageMeta({
    locale,
    path: '/checkout/thank-you',
    title: withShopName(dict.thankYou.title),
    description: dict.thankYou.lead,
    index: false,
  });
}

export default async function ThankYouPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const text = getDictionary(locale).thankYou;

  return (
    <div className="container-page pt-10 sm:pt-16">
      <div className="mx-auto max-w-2xl">
        <span className="grid size-12 place-items-center rounded-full bg-success-600 text-white">
          <CheckIcon className="size-6" />
        </span>
        <h1 className="type-display-lg mt-5">{text.title}</h1>
        <p className="mt-3 text-lg leading-relaxed text-text-secondary">{text.lead}</p>
        <div className="sheet mt-6 p-5">
          <p className="text-sm text-text-muted">{text.orderNumber}</p>
          <p className="text-xl font-bold">BK-2026-04812</p>
          <p className="mt-3 border-t border-border-subtle pt-3 leading-relaxed text-text-secondary">
            <strong className="text-text-primary">{text.demoNoteStrong}</strong> {text.demoNote}
          </p>
        </div>
        <h2 className="mt-10 text-xl">{text.stepsHeading}</h2>
        <ol className="mt-4 grid gap-4">
          {text.steps.map((step) => (
            <li key={step.title}>
              <h3 className="text-[1.0625rem]">{step.title}</h3>
              <p className="mt-0.5 leading-relaxed text-text-secondary">{step.text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-8 flex flex-wrap gap-2">
          <LinkButton href={localePath(locale, '/configurator')} size="lg">
            {text.configurator}
          </LinkButton>
          <LinkButton href={localePath(locale, '/categories')} size="lg" variant="secondary">
            {text.backToCatalog}
          </LinkButton>
        </div>
      </div>
    </div>
  );
}
