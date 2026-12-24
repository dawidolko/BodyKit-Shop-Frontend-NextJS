/**
 * The design system on one page: logo, colours, type, controls, icons and the product card. Not
 * indexed. Class names are written out in full, because Tailwind reads source files statically.
 */
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Logo } from '@/components/brand/Logo';
import { Breadcrumbs, PageHeader } from '@/components/layout/Breadcrumbs';
import { ProductCard } from '@/components/product/ProductCard';
import { Button } from '@/components/ui/Button';
import { Checkbox, Field, Input, Select, Textarea } from '@/components/ui/Field';
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  CarIcon,
  CartIcon,
  CheckIcon,
  CloseIcon,
  FilterIcon,
  MenuIcon,
  RulerIcon,
  SearchIcon,
  ShieldIcon,
  TrashIcon,
  TruckIcon,
  UserIcon,
  WrenchIcon,
} from '@/components/ui/Icon';
import { Status } from '@/components/ui/Status';
import { getDictionary } from '@/i18n';
import { isLocale, localePath } from '@/i18n/config';
import { products } from '@/lib/products';
import { pageMetadata } from '@/lib/seo';
import { t } from '@/lib/utils';

type PageProps = { params: Promise<{ locale: string }> };

const PATH = '/style-guide';

const swatches = [
  { token: '--bg-base', className: 'bg-bg-base' },
  { token: '--surface', className: 'bg-surface' },
  { token: '--bg-muted', className: 'bg-bg-muted' },
  { token: '--border-default', className: 'bg-border-default' },
  { token: '--text-muted', className: 'bg-text-muted' },
  { token: '--text-secondary', className: 'bg-text-secondary' },
  { token: '--text-primary', className: 'bg-text-primary' },
  { token: '--accent', className: 'bg-accent' },
] as const;

const icons = [
  ArrowRightIcon,
  ArrowUpRightIcon,
  CarIcon,
  CartIcon,
  CheckIcon,
  CloseIcon,
  FilterIcon,
  MenuIcon,
  RulerIcon,
  SearchIcon,
  ShieldIcon,
  TrashIcon,
  TruckIcon,
  UserIcon,
  WrenchIcon,
];

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { styleGuide } = getDictionary(locale);
  return pageMetadata({
    locale,
    path: PATH,
    title: styleGuide.title,
    description: styleGuide.description,
    index: false,
  });
}

function Block({
  id,
  title,
  note,
  children,
}: {
  id: string;
  title: string;
  note?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="grid gap-x-16 gap-y-6 border-t border-border-strong py-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)]"
    >
      <div>
        <h2 id={`${id}-heading`} className="type-title">
          {title}
        </h2>
        {note && <p className="mt-3 text-text-secondary">{note}</p>}
      </div>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

export default async function StyleGuidePage({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const guide = dict.styleGuide;
  const sample = products[0]!;

  return (
    <>
      <Breadcrumbs items={[{ href: PATH, label: guide.title }]} locale={locale} dict={dict} />
      <PageHeader title={guide.title} description={guide.description} />

      <div className="container-page pb-(--section)">
        <Block id="logo" title={guide.brandMark} note={guide.brandMarkNote}>
          <div className="grid gap-3 sm:grid-cols-[2fr_2fr_1fr]">
            <div className="flex items-center justify-center rounded-md bg-surface p-10">
              <Logo className="w-full max-w-60" />
            </div>
            <div className="ink flex items-center justify-center rounded-md p-10">
              <Logo className="w-full max-w-60" />
            </div>
            <div className="flex items-center justify-center rounded-md bg-surface p-6">
              <Logo variant="mark" className="size-20" />
            </div>
          </div>
        </Block>

        <Block id="colors" title={guide.colors} note={guide.colorsNote}>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {swatches.map(({ token, className }) => (
              <li key={token}>
                <div className={`h-20 rounded-md border border-border-subtle ${className}`} />
                <p className="mt-2 text-sm font-semibold">{token}</p>
                <p className="text-sm text-text-muted">{guide.tokenUsage[token]}</p>
              </li>
            ))}
          </ul>
        </Block>

        <Block id="typography" title={guide.typography} note={guide.typographyNote}>
          <div className="space-y-6">
            <p className="type-word">{t(sample.name, locale)}</p>
            <p className="type-title">{dict.home.processHeading}</p>
            <p className="type-name text-xl">{dict.home.processSteps[0]!.title}</p>
            <p className="max-w-prose text-text-secondary">{t(sample.description, locale)}</p>
            <p className="type-data text-text-secondary">BMW 3 Series G20, 2018-2022</p>
          </div>
        </Block>

        <Block id="buttons" title={guide.buttons} note={guide.buttonsNote}>
          <div className="flex flex-wrap gap-3">
            <Button arrow>{dict.finder.submit}</Button>
            <Button variant="secondary">{dict.product.goToCart}</Button>
            <Button variant="ghost">{dict.catalog.clearFilters}</Button>
            <Button disabled>{dict.product.unavailable}</Button>
          </div>
          <div className="mt-6 flex flex-wrap gap-6">
            <Status tone="success">{dict.product.available}</Status>
            <Status tone="danger">{dict.product.outOfStockShort}</Status>
            <Status>{dict.account.statuses.inTransit}</Status>
          </div>
        </Block>

        <Block id="forms" title={guide.forms}>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label={guide.sampleField} htmlFor="sg-text" required>
              <Input id="sg-text" placeholder={guide.samplePlaceholder} />
            </Field>
            <Field label={guide.sampleError} htmlFor="sg-error" error={guide.sampleErrorMessage}>
              <Input
                id="sg-error"
                defaultValue="invalid@"
                aria-invalid
                aria-describedby="sg-error-error"
              />
            </Field>
            <Field
              label={guide.sampleSelect}
              htmlFor="sg-select"
              hint={guide.sampleSelectHint}
              className="justify-end"
            >
              <Select id="sg-select" defaultValue="" aria-describedby="sg-select-hint">
                <option value="" disabled>
                  {guide.sampleChoose}
                </option>
                <option>{dict.materials.abs}</option>
                <option>{dict.materials.carbon}</option>
              </Select>
            </Field>
            <Field label={guide.sampleDisabled} htmlFor="sg-disabled" className="justify-end">
              <Input id="sg-disabled" disabled defaultValue={guide.sampleDisabledValue} />
            </Field>
            <Field label={guide.sampleTextarea} htmlFor="sg-textarea" className="sm:col-span-2">
              <Textarea id="sg-textarea" rows={3} placeholder={guide.sampleDescribe} />
            </Field>
            <Checkbox id="sg-check" label={guide.sampleCheckbox} defaultChecked />
          </div>
        </Block>

        <Block id="icons" title={guide.icons} note={guide.iconsNote}>
          <ul className="flex flex-wrap gap-6">
            {icons.map((Icon, index) => (
              <li key={index}>
                <Icon className="size-7" />
              </li>
            ))}
          </ul>
        </Block>

        <Block id="cards" title={guide.cards} note={guide.cardsNote}>
          <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2">
            {products.slice(0, 2).map((product) => (
              <li key={product.slug}>
                <ProductCard product={product} locale={locale} dict={dict} />
              </li>
            ))}
          </ul>
        </Block>

        <Block id="accessibility" title={guide.accessibility}>
          <ul className="border-b border-border-subtle">
            {guide.a11yItems.map((item) => (
              <li
                key={item.title}
                className="border-t border-border-subtle py-4 first:border-0 first:pt-0"
              >
                <h3 className="type-name text-lg">{item.title}</h3>
                <p className="mt-1 text-text-secondary">{item.text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-text-secondary">
            {guide.accessibilityFooter}{' '}
            <Link href={localePath(locale, '/')} className="link font-semibold">
              {guide.homePage}
            </Link>
          </p>
        </Block>
      </div>
    </>
  );
}
