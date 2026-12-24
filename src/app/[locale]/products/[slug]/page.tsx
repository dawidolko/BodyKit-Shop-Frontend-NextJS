/**
 * One part: photos, the answer for the visitor's car, material and price, the full fitment list,
 * the data sheet and what is in the box.
 *
 * The structured data is a WebPage and not a Product on purpose. This is a demonstration shop, so
 * its prices and stock are not facts a search engine should show.
 */
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Breadcrumbs, SectionHead } from '@/components/layout/Breadcrumbs';
import { AddToCart } from '@/components/product/AddToCart';
import { FitCheck } from '@/components/product/FitCheck';
import { ProductCard } from '@/components/product/ProductCard';
import { ProductGallery } from '@/components/product/ProductGallery';
import { JsonLd } from '@/components/seo/JsonLd';
import { ShieldIcon, TruckIcon, WrenchIcon } from '@/components/ui/Icon';
import { Status } from '@/components/ui/Status';
import { productSeo } from '@/content/seo';
import { getDictionary } from '@/i18n';
import { isLocale, locales, localePath, localeTags } from '@/i18n/config';
import { getCategory } from '@/lib/categories';
import { fitText } from '@/lib/fitment-text';
import { getProduct, getRelatedProducts, products } from '@/lib/products';
import { seoFor } from '@/lib/seo';
import { absoluteLocaleUrl } from '@/lib/site';
import { shippingLabel, t } from '@/lib/utils';

type Params = { locale: string; slug: string };
type PageProps = { params: Promise<Params> };

export function generateStaticParams(): Params[] {
  return locales.flatMap((locale) => products.map(({ slug }) => ({ locale, slug })));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const text = productSeo[slug];
  return isLocale(locale) && text ? seoFor(text, locale, `/products/${slug}`) : {};
}

export default async function ProductPage({ params }: PageProps) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const product = getProduct(slug);
  if (!product) notFound();

  const category = getCategory(product.categorySlug);
  const related = getRelatedProducts(product);
  const anyInStock = product.variants.some((variant) => variant.inStock);
  const name = t(product.name, locale);
  const path = `/products/${product.slug}`;
  const hasCarPhoto = product.images.some((image) => !image.startsWith('swatch'));

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name,
    description: t(product.description, locale),
    url: absoluteLocaleUrl(locale, path),
    inLanguage: localeTags[locale],
  };

  const facts = [
    { Icon: TruckIcon, text: shippingLabel(product.shippingDays, dict) },
    { Icon: ShieldIcon, text: dict.product.warranty },
    { Icon: WrenchIcon, text: dict.product.instructions },
  ];

  return (
    <>
      <JsonLd data={schema} />
      <Breadcrumbs
        items={[
          { href: '/categories', label: dict.catalog.title },
          ...(category
            ? [{ href: `/categories/${category.slug}`, label: t(category.name, locale) }]
            : []),
          { href: path, label: name },
        ]}
        locale={locale}
        dict={dict}
      />

      <div className="container-page grid gap-x-16 gap-y-10 pb-(--section) pt-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        <div>
          <ProductGallery images={product.images} productName={name} locale={locale} />
          {hasCarPhoto && <p className="mt-4 text-sm text-text-muted">{dict.product.photoNote}</p>}
        </div>
        <div>
          <h1 className="text-[clamp(1.875rem,1.4rem+1.6vw,2.75rem)] font-extrabold leading-[1.06] tracking-tight [font-stretch:112%]">
            {name}
          </h1>
          <Status tone={anyInStock ? 'success' : 'muted'} className="mt-3">
            {anyInStock ? dict.product.available : dict.product.unavailable}
          </Status>
          <p className="mt-5 max-w-prose text-text-secondary">{t(product.description, locale)}</p>
          <div className="mt-6">
            <FitCheck product={product} locale={locale} />
          </div>
          <div className="mt-8">
            <AddToCart product={product} locale={locale} />
          </div>
          <ul className="mt-8 grid gap-x-8 border-t border-border-subtle pt-5">
            {facts.map(({ Icon, text }) => (
              <li key={text} className="flex items-center gap-3 py-1.5 text-text-secondary">
                <Icon className="size-5 shrink-0" />
                {text}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="bg-surface">
        <div className="container-page section grid gap-x-16 gap-y-14 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
          <section aria-labelledby="fitment-heading">
            <h2 id="fitment-heading" className="type-title">
              {dict.product.fitment}
            </h2>
            <table className="mt-6 w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-border-strong text-sm">
                  <th scope="col" className="py-2.5 pr-4 font-semibold">
                    {dict.product.make}
                  </th>
                  <th scope="col" className="py-2.5 pr-4 font-semibold">
                    {dict.product.model}
                  </th>
                  <th scope="col" className="py-2.5 text-right font-semibold">
                    {dict.product.yearsColumn}
                  </th>
                </tr>
              </thead>
              <tbody>
                {product.fitment.map((fit) => (
                  <tr key={`${fit.make}-${fit.model}`} className="border-b border-border-subtle">
                    <td className="py-3.5 pr-4 font-semibold">{fitText(fit.make, locale)}</td>
                    <td className="py-3.5 pr-4">{fitText(fit.model, locale)}</td>
                    <td className="type-data py-3.5 text-right text-text-secondary">
                      {fitText(fit.years, locale)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-5 text-text-secondary">
              {dict.product.notListed}{' '}
              <Link href={localePath(locale, '/contact')} className="link font-semibold">
                {dict.product.notListedLink}
              </Link>{' '}
              {dict.product.notListedSuffix}
            </p>

            <h2 className="type-title mt-14">{dict.product.included}</h2>
            <ul className="mt-5 list-disc space-y-1.5 pl-5 text-text-secondary marker:text-border-default">
              {t(product.included, locale).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="spec-heading">
            <h2 id="spec-heading" className="type-title">
              {dict.product.specs}
            </h2>
            <dl className="mt-6 border-t border-border-strong">
              {product.specs.map((spec) => (
                <div
                  key={spec.label.en}
                  className="flex justify-between gap-6 border-b border-border-subtle py-3.5"
                >
                  <dt className="text-text-secondary">{t(spec.label, locale)}</dt>
                  <dd className="text-right font-semibold">{t(spec.value, locale)}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="related-heading" className="container-page section">
          <SectionHead id="related-heading" title={dict.product.related}>
            {category && (
              <Link
                href={localePath(locale, `/categories/${category.slug}`)}
                className="link font-semibold lg:ml-auto"
              >
                {t(category.name, locale)}
              </Link>
            )}
          </SectionHead>
          <ul className="grid gap-x-4 gap-y-10 xs:grid-cols-2 lg:grid-cols-4 lg:gap-x-6">
            {related.map((item) => (
              <li key={item.slug}>
                <ProductCard product={item} locale={locale} dict={dict} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
