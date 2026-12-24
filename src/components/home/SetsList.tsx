/**
 * The three sets as rows: the name, the car, photos of the parts inside and the sum of their
 * prices. Each row leads to the same set on the page that compares them.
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
        <ul className="-mt-8 lg:-mt-10">
          {packages.map((pack, index) => {
            const copy = dict.packages.items[index]!;
            return (
              <li key={pack.slug} className="border-b border-border-subtle">
                <Link
                  href={`${localePath(locale, '/packages')}#${pack.slug}`}
                  className="row-link group grid items-center gap-x-8 gap-y-4 py-6 md:grid-cols-[minmax(0,1.3fr)_auto_10rem_auto] lg:py-7"
                >
                  <span>
                    <span className="type-name block text-2xl">{copy.name}</span>
                    <span className="mt-1 block text-text-secondary">{copy.fits}</span>
                  </span>
                  <span className="flex gap-2">
                    {packageParts(pack.parts).map(({ product }) => (
                      <Picture
                        key={product.slug}
                        name={product.images[0]!}
                        alt=""
                        sizes="10rem"
                        className="w-full max-w-32 rounded-md md:w-28 lg:w-32"
                      />
                    ))}
                  </span>
                  <span className="text-lg font-semibold tabular-nums md:text-right">
                    {formatPrice(packageTotal(pack.parts), locale)}
                  </span>
                  <span className="arrow-circle hidden md:inline-flex">
                    <ArrowUpRightIcon />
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
