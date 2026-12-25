/**
 * The three sets as cards: photos of the parts inside, the name, the car and the sum of the prices.
 * Each card leads to the same set on the page that compares them.
 */
import Link from 'next/link';
import { SectionHead } from '@/components/layout/Breadcrumbs';
import { ArrowUpRightIcon } from '@/components/ui/Icon';
import { Picture } from '@/components/ui/Picture';
import type { Dictionary } from '@/i18n';
import { localePath, type Locale } from '@/i18n/config';
import { packageParts, packages, packageTotal } from '@/lib/packages';
import { formatPrice } from '@/lib/utils';

export function SetsList({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <section aria-labelledby="sets-heading" className="section bg-surface">
      <div className="container-page">
        <SectionHead id="sets-heading" title={dict.home.setsHeading} text={dict.home.setsLead}>
          <Link href={localePath(locale, '/packages')} className="link font-semibold">
            {dict.home.setsLink}
          </Link>
        </SectionHead>
        <ul className="grid gap-5 lg:grid-cols-3">
          {packages.map((pack, index) => {
            const copy = dict.packages.items[index]!;
            return (
              <li key={pack.slug}>
                <Link
                  href={`${localePath(locale, '/packages')}#${pack.slug}`}
                  className="set-card row-link flex h-full flex-col rounded-lg bg-bg-base p-4 sm:p-5"
                >
                  <span className="photo flex gap-2">
                    {packageParts(pack.parts).map(({ product }) => (
                      <Picture
                        key={product.slug}
                        name={product.images[0]!}
                        alt=""
                        ratio={0.9}
                        sizes="(min-width: 1024px) 8.5rem, 30vw"
                        className="min-w-0 flex-1 rounded-md"
                      />
                    ))}
                  </span>
                  <span className="name type-name mt-4 text-xl">{copy.name}</span>
                  <span className="mt-1 text-text-secondary">{copy.fits}</span>
                  <span className="mt-auto flex items-center justify-between gap-4 pt-4">
                    <span className="text-lg font-semibold tabular-nums">
                      {formatPrice(packageTotal(pack.parts), locale)}
                    </span>
                    <span className="arrow-circle">
                      <ArrowUpRightIcon />
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
