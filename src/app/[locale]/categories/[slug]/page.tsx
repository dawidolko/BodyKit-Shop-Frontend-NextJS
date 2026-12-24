/* One type of part: what it does, the parts, the guide that helps to choose. */
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { GuideCard } from '@/components/guides/GuideCard';
import { Breadcrumbs, PageHeader } from '@/components/layout/Breadcrumbs';
import { ProductCard } from '@/components/product/ProductCard';
import { JsonLd } from '@/components/seo/JsonLd';
import { Section } from '@/components/ui/Section';
import { categoryNotes } from '@/content/category-notes';
import { getGuide } from '@/content/guides';
import { categories, getCategory } from '@/lib/categories';
import { getProductsByCategory } from '@/lib/products';
import { pageMeta } from '@/lib/seo';
import { absoluteLocaleUrl } from '@/lib/site';
import { cn, getMinPriceLabel, t } from '@/lib/utils';
import { getDictionary } from '@/i18n';
import { isLocale, locales, localePath } from '@/i18n/config';

type Params = { locale: string; slug: string };
type Props = { params: Promise<Params> };

export function generateStaticParams(): Params[] {
  return locales.flatMap((locale) => categories.map(({ slug }) => ({ locale, slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const category = getCategory(slug);
  if (!isLocale(locale) || !category) return {};
  return pageMeta({
    locale,
    path: `/categories/${slug}`,
    title: t(category.metaTitle, locale),
    description: t(category.metaDescription, locale),
  });
}

export default async function CategoryPage({ params }: Props) {
  const { locale, slug } = await params;
  const category = getCategory(slug);
  if (!isLocale(locale) || !category) notFound();
  const dict = getDictionary(locale);
  const products = getProductsByCategory(slug);
  const name = t(category.name, locale);
  const path = `/categories/${slug}`;

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name,
          description: t(category.description, locale),
          url: absoluteLocaleUrl(locale, path),
          inLanguage: locale,
          mainEntity: {
            '@type': 'ItemList',
            numberOfItems: products.length,
            itemListElement: products.map((product, index) => ({
              '@type': 'ListItem',
              position: index + 1,
              name: t(product.name, locale),
              url: absoluteLocaleUrl(locale, `/products/${product.slug}`),
            })),
          },
        }}
      />
      <Breadcrumbs
        items={[
          { href: '/categories', label: dict.nav.catalog },
          { href: path, label: name },
        ]}
        locale={locale}
        dict={dict}
      />
      <PageHeader title={name} description={t(category.description, locale)} />

      {/* The guide takes the last place in the row, so two or three parts still fill it. */}
      <ul
        className={cn(
          'container-page mt-8 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3',
          products.length === 3 && 'lg:grid-cols-4',
        )}
      >
        {products.map((product, index) => (
          <li key={product.slug}>
            <ProductCard
              product={product}
              locale={locale}
              dict={dict}
              headingLevel={2}
              priority={index < 2}
            />
          </li>
        ))}
        <li
          className={cn(
            products.length === 3
              ? 'max-md:[&_p:first-of-type]:hidden md:max-lg:col-span-3'
              : 'max-md:col-span-2',
          )}
        >
          <GuideCard
            guide={getGuide(category.guide)!}
            locale={locale}
            dict={dict}
            headingLevel={2}
          />
        </li>
      </ul>

      <Section title={dict.catalog.compareHeading}>
        <div className="sheet relative overflow-hidden">
          <table className="data-table data-table--stack">
            <thead>
              <tr>
                <th scope="col">{dict.catalog.columnPart}</th>
                <th scope="col">{dict.catalog.columnFacts}</th>
                <th scope="col">{dict.catalog.material}</th>
                <th scope="col">{dict.catalog.columnPrice}</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.slug}>
                  <th scope="row">{t(product.name, locale)}</th>
                  <td data-label={dict.catalog.columnFacts}>
                    <span>
                      {product.specs.slice(0, 3).map((spec) => (
                        <span key={spec.label.en} className="block">
                          {t(spec.label, locale)}: {t(spec.value, locale)}
                        </span>
                      ))}
                    </span>
                  </td>
                  <td data-label={dict.catalog.material}>
                    {[
                      ...new Set(product.variants.map((item) => dict.materials[item.material])),
                    ].join(', ')}
                  </td>
                  <td className="type-data whitespace-nowrap" data-label={dict.catalog.columnPrice}>
                    {getMinPriceLabel(product, locale, dict)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <div className="container-page mt-14 grid gap-x-12 gap-y-8 sm:mt-20 lg:grid-cols-2">
        {categoryNotes[slug]![locale].map((note) => (
          <section key={note.heading}>
            <h2 className="text-xl">{note.heading}</h2>
            <p className="mt-3 leading-relaxed text-text-secondary">{note.text}</p>
          </section>
        ))}
      </div>

      <Section title={dict.catalog.otherTypes}>
        <ul className="flex flex-wrap gap-2">
          {categories
            .filter((item) => item !== category)
            .map((item) => (
              <li key={item.slug}>
                <Link href={localePath(locale, `/categories/${item.slug}`)} className="chip">
                  {t(item.name, locale)}
                </Link>
              </li>
            ))}
        </ul>
      </Section>
    </>
  );
}
