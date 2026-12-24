/**
 * Customer panel with sample data. Orders name catalogue parts by slug, so their names follow the
 * language of the page. The saved cars are choices for the car filter and lead to its results.
 */
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Breadcrumbs, PageHeader } from '@/components/layout/Breadcrumbs';
import { ArrowUpRightIcon } from '@/components/ui/Icon';
import { Status } from '@/components/ui/Status';
import { getDictionary } from '@/i18n';
import { isLocale, localePath } from '@/i18n/config';
import { carLabel, carQuery } from '@/lib/cars';
import { getProduct } from '@/lib/products';
import { pageMetadata } from '@/lib/seo';
import type { Finish, Material } from '@/lib/types';
import { formatDate, formatPrice, t } from '@/lib/utils';

type PageProps = { params: Promise<{ locale: string }> };

const PATH = '/account';

const orders = [
  {
    id: 'BK-2026-04788',
    date: '2026-07-28',
    status: 'inTransit' as const,
    total: 134800,
    items: [
      {
        slug: 'street-gt-front-splitter',
        material: 'abs' as Material,
        finish: 'gloss-black' as Finish,
      },
      { slug: 'aero-fin-canards' },
    ],
    tracking: 'DPD 0012 4455 8891',
  },
  {
    id: 'BK-2026-04512',
    date: '2026-06-14',
    status: 'delivered' as const,
    total: 89900,
    items: [
      {
        slug: 'ducktail-classic-spoiler',
        material: 'abs' as Material,
        finish: 'matte-black' as Finish,
      },
    ],
    tracking: null,
  },
  {
    id: 'BK-2026-03980',
    date: '2026-04-02',
    status: 'delivered' as const,
    total: 219900,
    items: [{ slug: 'vortex-carbon-diffuser', finish: 'carbon-gloss' as Finish }],
    tracking: null,
  },
];

const savedCars = [
  { make: 'BMW', model: '3 Series G20', year: 2021 },
  { make: 'Toyota', model: 'GR86', year: 2023 },
];

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { account } = getDictionary(locale);
  return pageMetadata({
    locale,
    path: PATH,
    title: account.title,
    description: account.description,
    index: false,
  });
}

export default async function AccountPage({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const { account } = dict;

  return (
    <>
      <Breadcrumbs items={[{ href: PATH, label: account.title }]} locale={locale} dict={dict} />
      <PageHeader title={account.title} description={account.description} />

      <div className="container-page pb-(--section)">
        <p className="mb-12 rounded-md bg-bg-muted p-5">
          <strong className="font-semibold">{account.demoNoticeStrong}</strong> {account.demoNotice}
        </p>

        <div className="grid gap-x-20 gap-y-14 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
          <section aria-labelledby="orders-heading">
            <h2 id="orders-heading" className="type-title">
              {account.orderHistory}
            </h2>
            <ul className="mt-6 border-t border-border-strong">
              {orders.map((order) => (
                <li
                  key={order.id}
                  className="grid gap-x-8 gap-y-2 border-b border-border-subtle py-6 sm:grid-cols-[minmax(0,1fr)_auto]"
                >
                  <div>
                    <h3 className="font-semibold tabular-nums">{order.id}</h3>
                    <p className="text-sm text-text-muted">
                      <time dateTime={order.date}>{formatDate(order.date, locale)}</time>
                      {order.tracking && `, ${order.tracking}`}
                    </p>
                    <ul className="mt-2 text-text-secondary">
                      {order.items.map((item) => {
                        const product = getProduct(item.slug);
                        const name = product ? t(product.name, locale) : item.slug;
                        const details = [
                          'material' in item && item.material
                            ? dict.materials[item.material]
                            : null,
                          'finish' in item && item.finish ? dict.finishes[item.finish] : null,
                        ].filter(Boolean);
                        return (
                          <li key={item.slug}>
                            {details.length > 0 ? `${name} (${details.join(', ')})` : name}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                  <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end sm:justify-start">
                    <Status tone={order.status === 'delivered' ? 'success' : 'muted'}>
                      {account.statuses[order.status]}
                    </Status>
                    <p className="text-lg font-semibold tabular-nums">
                      {formatPrice(order.total, locale)}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <div>
            <h2 className="type-name text-xl">{account.savedCars}</h2>
            <ul className="mt-3 border-t border-border-strong">
              {savedCars.map((car) => (
                <li key={car.model} className="border-b border-border-subtle">
                  <Link
                    href={`${localePath(locale, '/categories')}?${carQuery(car)}`}
                    className="row-link flex items-center justify-between gap-4 py-4 font-semibold"
                  >
                    {carLabel(car)}
                    <span className="arrow-circle">
                      <ArrowUpRightIcon />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm text-text-muted">{account.savedCarsNote}</p>

            <h2 className="type-name mt-10 text-xl">{account.deliveryDetails}</h2>
            <address className="mt-3 border-t border-border-strong pt-4 text-text-secondary not-italic">
              Jan Kowalski
              <br />
              ul. Przykładowa 8/3
              <br />
              35-100 Rzeszów
              <br />
              +48 600 100 200
            </address>
            <Link
              href={localePath(locale, '/contact')}
              className="link mt-3 inline-block font-semibold"
            >
              {account.changeDetails}
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
