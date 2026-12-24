/* One car: its example set, every part that fits and what fitting them takes. */
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CarPicture } from '@/components/car/CarPicture';
import { AddSetButton } from '@/components/configurator/AddSetButton';
import { CarCard } from '@/components/configurator/CarCard';
import { describeBuild } from '@/components/configurator/Showroom';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { ProductCard } from '@/components/product/ProductCard';
import { JsonLd } from '@/components/seo/JsonLd';
import { LinkButton } from '@/components/ui/Button';
import { Faq } from '@/components/ui/Faq';
import { Section } from '@/components/ui/Section';
import {
  buildLines,
  buildToQuery,
  buildTotal,
  carName,
  cars,
  getCar,
  productsForCar,
  starterBuild,
  type CarModel,
} from '@/lib/configurator';
import { faqSchema, pageMeta, withShopName } from '@/lib/seo';
import type { Product } from '@/lib/types';
import { formatPrice, getMinPriceLabel, t } from '@/lib/utils';
import { getDictionary, type Dictionary } from '@/i18n';
import { isLocale, locales, localePath, type Locale } from '@/i18n/config';

type Params = { locale: string; slug: string };
type Props = { params: Promise<Params> };

export function generateStaticParams(): Params[] {
  return locales.flatMap((locale) => cars.map(({ slug }) => ({ locale, slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const car = getCar(slug);
  if (!isLocale(locale) || !car) return {};
  const text = getDictionary(locale).cars;
  const name = carName(car, locale);
  return pageMeta({
    locale,
    path: `/cars/${slug}`,
    title: withShopName(text.carMetaTitle(name)),
    description: text.carMetaDescription(name, productsForCar(car).length),
  });
}

const fittingLabel = { en: 'Fitting', pl: 'Montaż' } as const;

/** The fitting line of a specification, or a dash when the part does not give one. */
function fittingOf(product: Product, locale: Locale): string | undefined {
  const spec = product.specs.find((item) => item.label.en === fittingLabel.en);
  return spec && t(spec.value, locale);
}

/** Model years that a part gives for this car. */
function yearsOf(product: Product, car: CarModel, dict: Dictionary): string {
  const fit = product.fitment.find(
    (item) => item.make === car.make && item.model.includes(car.fitmentName),
  );
  return fit?.years ?? dict.cars.anyYear;
}

export default async function CarPage({ params }: Props) {
  const { locale, slug } = await params;
  const car = getCar(slug);
  if (!isLocale(locale) || !car) notFound();
  const dict = getDictionary(locale);
  const text = dict.cars;
  const name = carName(car, locale);
  const fitting = productsForCar(car);
  const build = starterBuild(car);
  const lines = buildLines(build.parts);
  const needsDrilling = fitting.filter((product) =>
    /^(drill|bolt|blind rivet|through)/i.test(
      product.specs.find((spec) => spec.label.en === 'Fitting')?.value.en ?? '',
    ),
  );
  const faq = text.faq(
    name,
    car.years,
    needsDrilling.map((product) => t(product.name, locale)).join(', '),
  );
  const path = `/cars/${slug}`;

  return (
    <>
      <JsonLd data={faqSchema(faq)} />
      <Breadcrumbs
        items={[
          { href: '/cars', label: dict.nav.cars },
          { href: path, label: name },
        ]}
        locale={locale}
        dict={dict}
      />
      <div className="container-page mt-3 grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:gap-8">
        <header className="lg:col-span-2">
          <h1 className="type-display-lg">{text.carTitle(name)}</h1>
          <p className="mt-3 max-w-3xl text-[1.0625rem] leading-relaxed text-text-secondary">
            {text.intro[car.shape]}
          </p>
        </header>
        <div className="stage flex items-end rounded-2xl border border-border-subtle px-3 pb-6 pt-14 sm:px-8 sm:pb-10 sm:pt-20">
          <CarPicture
            drawing={build}
            alt={describeBuild(car, build.paint, build.parts, locale, dict)}
            eager
          />
        </div>
        <section className="sheet flex flex-col p-5 sm:p-6">
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="text-xl">{text.setHeading}</h2>
            <p className="type-display text-xl">{formatPrice(buildTotal(build.parts), locale)}</p>
          </div>
          <ul className="mt-3 divide-y divide-border-subtle border-y border-border-subtle">
            {lines.map((line) => (
              <li key={line.slot} className="flex justify-between gap-4 py-2 text-[0.9375rem]">
                <span className="font-semibold leading-snug">{t(line.product.name, locale)}</span>
                <span className="type-data shrink-0 text-text-secondary">
                  {formatPrice(line.price, locale)}
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-auto grid gap-2 pt-5">
            <LinkButton
              href={`${localePath(locale, '/configurator')}?${buildToQuery(build)}`}
              size="lg"
            >
              {text.open}
            </LinkButton>
            <AddSetButton parts={build.parts} locale={locale} label={dict.configurator.addToCart} />
          </div>
        </section>
      </div>

      <Section title={text.allHeading(name)}>
        <ul className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {fitting.map((product) => (
            <li key={product.slug}>
              <ProductCard
                product={product}
                locale={locale}
                dict={dict}
                note={fittingOf(product, locale) ?? t(product.specs[0]!.value, locale)}
              />
            </li>
          ))}
        </ul>
      </Section>

      <Section title={text.tableHeading}>
        <div className="sheet relative overflow-hidden">
          <table className="data-table data-table--stack">
            <thead>
              <tr>
                <th scope="col">{text.columns.part}</th>
                <th scope="col">{text.columns.years}</th>
                <th scope="col">{text.columns.fitting}</th>
                <th scope="col">{text.columns.price}</th>
              </tr>
            </thead>
            <tbody>
              {fitting.map((product) => (
                <tr key={product.slug}>
                  <th scope="row">
                    <Link
                      href={localePath(locale, `/products/${product.slug}`)}
                      className="hover:text-text-brand hover:underline"
                    >
                      {t(product.name, locale)}
                    </Link>
                  </th>
                  <td data-label={text.columns.years}>{yearsOf(product, car, dict)}</td>
                  <td data-label={text.columns.fitting}>
                    {fittingOf(product, locale) ?? text.askFitting}
                  </td>
                  <td className="type-data whitespace-nowrap" data-label={text.columns.price}>
                    {getMinPriceLabel(product, locale, dict)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section title={text.faqHeading(name)}>
        <Faq items={faq} />
      </Section>

      <Section
        title={text.otherHeading}
        link={{ href: localePath(locale, '/cars'), label: dict.nav.allCars }}
      >
        <ul className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {cars
            .filter((item) => item !== car)
            .slice(0, 4)
            .map((item) => (
              <li key={item.slug}>
                <CarCard car={item} locale={locale} dict={dict} />
              </li>
            ))}
        </ul>
      </Section>
    </>
  );
}
