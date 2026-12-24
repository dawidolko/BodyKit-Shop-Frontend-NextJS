/* A ready set: drawn from its parts, listed, priced and one press away from the cart. */
import Link from 'next/link';
import { CarPicture } from '@/components/car/CarPicture';
import { LinkButton } from '@/components/ui/Button';
import {
  buildLines,
  buildToQuery,
  buildTotal,
  carName,
  getCar,
  readySets,
} from '@/lib/configurator';
import { formatPrice, t } from '@/lib/utils';
import type { Dictionary } from '@/i18n';
import { localePath, type Locale } from '@/i18n/config';
import { AddSetButton } from './AddSetButton';
import { describeBuild } from './Showroom';

export type SetSlug = keyof Dictionary['packages']['items'];

export function SetCard({
  slug,
  locale,
  dict,
  detailed = false,
  eager = false,
}: {
  slug: SetSlug;
  locale: Locale;
  dict: Dictionary;
  /** The full card of the sets page, with every part and the cart button. */
  detailed?: boolean;
  /** Set on the card a visitor sees before scrolling, so its picture is not held back. */
  eager?: boolean;
}) {
  const set = readySets.find((item) => item.slug === slug)!;
  const car = getCar(set.car)!;
  const text = dict.packages.items[slug];
  const lines = buildLines(set.parts);
  const Heading = detailed ? 'h2' : 'h3';
  const open = `${localePath(locale, '/configurator')}?${buildToQuery(set)}`;

  return (
    <article
      id={slug}
      className={
        detailed
          ? 'sheet grid scroll-mt-24 overflow-hidden lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]'
          : 'sheet group relative flex h-full flex-col overflow-hidden transition-shadow hover:shadow-md'
      }
    >
      <div
        className={
          detailed
            ? 'stage flex items-end px-3 pb-5 pt-12 sm:px-8 sm:pb-10 sm:pt-16'
            : 'stage px-4 pb-5 pt-10 sm:pt-12'
        }
      >
        <CarPicture
          drawing={set}
          alt={describeBuild(car, set.paint, set.parts, locale, dict)}
          eager={eager}
        />
      </div>

      <div className={detailed ? 'flex flex-col p-5 sm:p-7' : 'flex flex-1 flex-col p-4 sm:p-5'}>
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
          <Heading className={detailed ? 'text-2xl' : 'text-xl'}>
            {detailed ? (
              text.name
            ) : (
              <Link
                href={`${localePath(locale, '/packages')}#${slug}`}
                className="after:absolute after:inset-0 after:content-[''] group-hover:text-text-brand"
              >
                {text.name}
              </Link>
            )}
          </Heading>
          <p className="type-display shrink-0 text-lg text-text-primary sm:text-xl">
            {formatPrice(buildTotal(set.parts), locale)}
          </p>
        </div>
        <p className="mt-1.5 leading-relaxed text-text-secondary">{text.tagline}</p>

        {detailed ? (
          <>
            <ul className="mt-4 divide-y divide-border-subtle border-y border-border-subtle">
              {lines.map((line) => (
                <li key={line.slot} className="flex items-center justify-between gap-4 py-1.5">
                  <Link
                    href={localePath(locale, `/products/${line.product.slug}`)}
                    className="block flex-1 py-0.5 text-[0.9375rem] font-semibold pointer-coarse:min-h-11 leading-snug text-text-primary hover:text-text-brand hover:underline"
                  >
                    {t(line.product.name, locale)}
                    <span className="block text-sm font-normal text-text-muted">
                      {dict.finishes[line.variant.finish]}
                    </span>
                  </Link>
                  <span className="type-data shrink-0 text-sm text-text-secondary">
                    {formatPrice(line.price, locale)}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[0.9375rem] leading-relaxed text-text-secondary">
              <strong className="text-text-primary">
                {dict.packages.fits} {carName(car, locale)}.
              </strong>{' '}
              {text.note}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <AddSetButton parts={set.parts} locale={locale} label={dict.packages.add} />
              <LinkButton href={open} variant="secondary" size="lg" className="max-sm:w-full">
                {dict.packages.open}
              </LinkButton>
            </div>
          </>
        ) : (
          <p className="mt-auto pt-3 text-sm text-text-muted">
            {carName(car, locale)}, {dict.configurator.partCount(lines.length)}
          </p>
        )}
      </div>
    </article>
  );
}
