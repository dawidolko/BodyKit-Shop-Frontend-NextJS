/**
 * The three sets, one under another: what is inside with its price, the car, and the sum. The
 * photo changes sides, so the page does not turn into three equal columns.
 */
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Breadcrumbs, PageHeader } from '@/components/layout/Breadcrumbs';
import { AddSet } from '@/components/product/AddSet';
import { Picture } from '@/components/ui/Picture';
import { pageSeo } from '@/content/seo';
import { getDictionary } from '@/i18n';
import { isLocale, localePath } from '@/i18n/config';
import { packageParts, packages, packageTotal } from '@/lib/packages';
import { seoFor } from '@/lib/seo';
import { cn, formatPrice, t } from '@/lib/utils';

type PageProps = { params: Promise<{ locale: string }> };

const PATH = '/packages';

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  return isLocale(locale) ? seoFor(pageSeo.packages, locale, PATH) : {};
}

export default async function PackagesPage({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return (
    <>
      <Breadcrumbs items={[{ href: PATH, label: dict.nav.sets }]} locale={locale} dict={dict} />
      <PageHeader title={dict.packages.title} description={dict.packages.description} />

      <div className="container-page pb-(--section)">
        {packages.map((pack, index) => {
          const copy = dict.packages.items[index]!;
          const parts = packageParts(pack.parts);
          return (
            <section
              key={pack.slug}
              id={pack.slug}
              aria-labelledby={`${pack.slug}-heading`}
              className="grid gap-x-16 gap-y-8 border-t border-border-strong py-10 lg:grid-cols-2 lg:py-14"
            >
              <div
                className={cn('grid grid-cols-2 gap-3 self-start', index % 2 === 1 && 'lg:order-2')}
              >
                {parts.map(({ product }, position) => (
                  <Link
                    key={product.slug}
                    href={localePath(locale, `/products/${product.slug}`)}
                    className={cn('shot', position === 0 && 'col-span-2')}
                  >
                    <Picture
                      name={product.images[0]!}
                      alt={t(product.name, locale)}
                      ratio={position === 0 ? 16 / 9 : 4 / 3}
                      sizes={
                        position === 0
                          ? '(min-width: 1024px) 45vw, 92vw'
                          : '(min-width: 1024px) 22vw, 46vw'
                      }
                      priority={index === 0 && position === 0}
                    />
                  </Link>
                ))}
              </div>
              <div>
                <h2 id={`${pack.slug}-heading`} className="type-title">
                  {copy.name}
                </h2>
                <p className="mt-2 text-(length:--text-lead) text-text-secondary">{copy.tagline}</p>
                <dl className="mt-6 grid gap-x-6 gap-y-3 sm:grid-cols-[6rem_minmax(0,1fr)]">
                  <dt className="font-semibold">{dict.packages.fits}</dt>
                  <dd className="text-text-secondary">{copy.fits}</dd>
                  <dt className="font-semibold">{dict.packages.fitting}</dt>
                  <dd className="text-text-secondary">{copy.note}</dd>
                </dl>
                <table className="mt-7 w-full border-collapse">
                  <caption className="sr-only">
                    {dict.packages.contents}: {copy.name}
                  </caption>
                  <tbody>
                    {parts.map(({ product, variant, price }) => (
                      <tr key={product.slug} className="border-t border-border-subtle">
                        <th scope="row" className="py-3.5 pr-4 text-left font-normal">
                          <Link
                            href={localePath(locale, `/products/${product.slug}`)}
                            className="link font-semibold"
                          >
                            {t(product.name, locale)}
                          </Link>
                          <span className="block text-sm text-text-muted">
                            {dict.materials[variant.material]}, {dict.finishes[variant.finish]}
                          </span>
                        </th>
                        <td className="whitespace-nowrap py-3.5 text-right tabular-nums">
                          {formatPrice(price, locale)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="border-t border-border-strong">
                      <th scope="row" className="py-4 text-left font-semibold">
                        {dict.packages.total}
                      </th>
                      <td className="whitespace-nowrap py-4 text-right text-2xl font-bold tabular-nums">
                        {formatPrice(packageTotal(pack.parts), locale)}
                      </td>
                    </tr>
                  </tfoot>
                </table>
                <div className="mt-4">
                  <AddSet
                    locale={locale}
                    lines={parts.map(({ product, variant }) => ({
                      slug: product.slug,
                      variantId: variant.id,
                    }))}
                  />
                </div>
              </div>
            </section>
          );
        })}
        <p className="border-t border-border-strong pt-8 text-text-secondary">
          {dict.packages.footer}{' '}
          <Link href={localePath(locale, '/contact')} className="link font-semibold">
            {dict.packages.ask}
          </Link>
        </p>
      </div>
    </>
  );
}
