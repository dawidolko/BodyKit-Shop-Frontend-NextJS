/*
 * Product page: photos, choice of material, fitment, specification, and the part drawn on
 * the cars it is listed for. It is described as a plain page in structured data, because
 * the prices and the stock of a demonstration shop are not offers.
 */
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CarPicture } from '@/components/car/CarPicture';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { AddToCart } from '@/components/product/AddToCart';
import { ProductCard } from '@/components/product/ProductCard';
import { ProductGallery } from '@/components/product/ProductGallery';
import { JsonLd } from '@/components/seo/JsonLd';
import { Badge } from '@/components/ui/Badge';
import { CheckIcon, ShieldIcon, TruckIcon, WrenchIcon } from '@/components/ui/Icon';
import { Section } from '@/components/ui/Section';
import { getCategory } from '@/lib/categories';
import { buildToQuery, carName, cars } from '@/lib/configurator';
import { carsForPart } from '@/lib/drawings';
import { getPartNumber, getProduct, getRelatedProducts, products } from '@/lib/products';
import { pageMeta, shortDescription, withShopName } from '@/lib/seo';
import { absoluteLocaleUrl } from '@/lib/site';
import type { Product } from '@/lib/types';
import { shippingLabel, t } from '@/lib/utils';
import { getDictionary } from '@/i18n';
import { isLocale, locales, localePath, type Locale } from '@/i18n/config';

type Params = { locale: string; slug: string };
type Props = { params: Promise<Params> };

export function generateStaticParams(): Params[] {
  return locales.flatMap((locale) => products.map(({ slug }) => ({ locale, slug })));
}

/** "Street GT front splitter for BMW, Audi, Volkswagen", as long as search results show. */
function searchTitle(product: Product, locale: Locale): string {
  const name = t(product.name, locale);
  const makes = [...new Set(product.fitment.map((fit) => fit.make))].filter(
    (make) => make !== 'Universal',
  );
  const link = locale === 'pl' ? 'do' : 'for';
  for (let count = makes.length; count > 0; count--) {
    const title = `${name} ${link} ${makes.slice(0, count).join(', ')}`;
    if (withShopName(title) !== title) return withShopName(title);
  }
  return withShopName(name);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const product = getProduct(slug);
  if (!isLocale(locale) || !product) return {};
  return pageMeta({
    locale,
    path: `/products/${slug}`,
    title: searchTitle(product, locale),
    description: shortDescription(
      t(product.shortDescription, locale),
      t(product.description, locale),
    ),
  });
}

export default async function ProductPage({ params }: Props) {
  const { locale, slug } = await params;
  const product = getProduct(slug);
  if (!isLocale(locale) || !product) notFound();
  const dict = getDictionary(locale);
  const text = dict.product;
  const category = getCategory(product.categorySlug)!;
  const name = t(product.name, locale);
  const path = `/products/${slug}`;
  const shownOn = carsForPart(product);
  const related = [
    ...getRelatedProducts(product),
    ...products.filter((item) => item.categorySlug !== product.categorySlug),
  ].slice(0, 4);

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name,
          description: t(product.description, locale),
          url: absoluteLocaleUrl(locale, path),
          inLanguage: locale,
        }}
      />
      <Breadcrumbs
        items={[
          { href: '/categories', label: dict.nav.catalog },
          { href: `/categories/${category.slug}`, label: t(category.name, locale) },
          { href: path, label: name },
        ]}
        locale={locale}
        dict={dict}
      />

      <div className="container-page mt-4 grid grid-cols-[minmax(0,1fr)] items-start gap-x-12 gap-y-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <ProductGallery product={product} locale={locale} />

        <div>
          <p className="flex flex-wrap items-center gap-2 text-sm text-text-muted">
            <span>
              {text.partNumber} {getPartNumber(product)}
            </span>
            {product.badges.map((badge) => (
              <Badge key={badge} tone={badge === 'sale' ? 'accent' : 'outline'}>
                {dict.badges[badge]}
              </Badge>
            ))}
          </p>
          <h1 className="type-display-lg mt-1.5">{name}</h1>
          <p className="mt-3 text-[1.0625rem] leading-relaxed text-text-secondary">
            {t(product.shortDescription, locale)}
          </p>
          <div className="mt-5">
            <AddToCart product={product} locale={locale} />
          </div>
          <ul className="mt-6 grid gap-2.5 border-t border-border-subtle pt-5 text-[0.9375rem] text-text-secondary">
            {[
              { Icon: TruckIcon, label: shippingLabel(product.shippingDays, dict) },
              { Icon: ShieldIcon, label: text.warranty },
              { Icon: WrenchIcon, label: text.instructions },
            ].map(({ Icon, label }) => (
              <li key={label} className="flex items-center gap-3">
                <Icon className="size-5 shrink-0 text-text-muted" />
                {label}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {shownOn.length > 0 && (
        <Section title={text.onCarHeading} lead={text.onCarText}>
          <ul className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {shownOn.map(({ car, build }) => (
              <li
                key={car.slug}
                className="sheet group relative overflow-hidden transition-shadow hover:shadow-md"
              >
                <div className="stage px-3 pb-3 pt-8 sm:px-4 sm:pt-10">
                  <CarPicture drawing={build} />
                </div>
                <p className="px-3 py-3 text-[0.9375rem] font-semibold leading-snug sm:px-4">
                  <Link
                    href={`${localePath(locale, '/configurator')}?${buildToQuery(build)}`}
                    className="after:absolute after:inset-0 after:content-[''] group-hover:text-text-brand"
                  >
                    <span className="sr-only">{text.openWith(carName(car, locale))}</span>
                    <span aria-hidden="true">{carName(car, locale)}</span>
                  </Link>
                </p>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <div className="container-page mt-14 grid grid-cols-[minmax(0,1fr)] gap-x-12 gap-y-12 sm:mt-20 lg:grid-cols-2">
        <section aria-labelledby="about-heading">
          <h2 id="about-heading" className="type-display-md">
            {text.descriptionHeading}
          </h2>
          <p className="mt-4 text-[1.0625rem] leading-relaxed text-text-secondary">
            {t(product.description, locale)}
          </p>
          <h3 className="mt-8 text-lg">{text.included}</h3>
          <ul className="mt-3 grid gap-2.5">
            {t(product.included, locale).map((item) => (
              <li key={item} className="flex gap-3 text-text-secondary">
                <CheckIcon className="mt-1 size-4 shrink-0 text-success" />
                {item}
              </li>
            ))}
          </ul>
        </section>

        <div className="grid gap-10">
          <section aria-labelledby="fitment-heading">
            <h2 id="fitment-heading" className="type-display-md">
              {text.fitment}
            </h2>
            <table className="data-table sheet mt-4 border-separate border-spacing-0 overflow-hidden">
              <thead>
                <tr>
                  <th scope="col">{text.make}</th>
                  <th scope="col">{text.model}</th>
                  <th scope="col">{text.yearsColumn}</th>
                </tr>
              </thead>
              <tbody>
                {product.fitment.map((fit) => {
                  const known = cars.find(
                    (car) => car.make === fit.make && fit.model.includes(car.fitmentName),
                  );
                  return (
                    <tr key={`${fit.make}-${fit.model}`}>
                      <th scope="row">{fit.make === 'Universal' ? text.universal : fit.make}</th>
                      <td>
                        {known ? (
                          <Link href={localePath(locale, `/cars/${known.slug}`)} className="link">
                            {fit.model}
                          </Link>
                        ) : (
                          fit.model
                        )}
                      </td>
                      <td>{fit.years === 'all' ? dict.cars.anyYear : fit.years}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <p className="mt-3 text-[0.9375rem] text-text-muted">
              {text.notListed}{' '}
              <Link href={localePath(locale, '/cars')} className="link">
                {text.notListedLink}
              </Link>
            </p>
          </section>

          <section aria-labelledby="spec-heading">
            <h2 id="spec-heading" className="type-display-md">
              {text.specs}
            </h2>
            <dl className="sheet mt-4 divide-y divide-border-subtle">
              {product.specs.map((spec) => (
                <div
                  key={spec.label.en}
                  className="flex justify-between gap-6 px-4 py-3 text-[0.9375rem]"
                >
                  <dt className="text-text-muted">{t(spec.label, locale)}</dt>
                  <dd className="text-right font-semibold text-text-primary">
                    {t(spec.value, locale)}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
      </div>

      <Section title={text.related}>
        <ul className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {related.map((item) => (
            <li key={item.slug}>
              <ProductCard product={item} locale={locale} dict={dict} />
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
