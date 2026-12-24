/* The design system on one page. Not indexed: it is for people who work on the code. */
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Logo } from '@/components/brand/Logo';
import { Car } from '@/components/car/Car';
import { Breadcrumbs, PageHeader } from '@/components/layout/Breadcrumbs';
import { FormSamples } from '@/components/style-guide/FormSamples';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import * as icons from '@/components/ui/Icon';
import { Section } from '@/components/ui/Section';
import { cars, drawnParts, getPaint, starterBuild } from '@/lib/configurator';
import { pageMeta, withShopName } from '@/lib/seo';
import { getDictionary } from '@/i18n';
import { isLocale } from '@/i18n/config';

type Props = { params: Promise<{ locale: string }> };

const colors = [
  '--bg-base',
  '--surface',
  '--bg-muted',
  '--border-default',
  '--text-muted',
  '--text-secondary',
  '--text-primary',
  '--accent',
  '--color-sky',
  '--success-text',
  '--danger-text',
];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const text = getDictionary(locale).styleGuide;
  return pageMeta({
    locale,
    path: '/style-guide',
    title: withShopName(text.title),
    description: text.description,
    index: false,
  });
}

export default async function StyleGuidePage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const text = dict.styleGuide;

  return (
    <>
      <Breadcrumbs
        items={[{ href: '/style-guide', label: text.title }]}
        locale={locale}
        dict={dict}
      />
      <PageHeader title={text.title} description={text.description} />

      <Section title={text.brandMark} lead={text.brandMarkNote}>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sheet grid place-items-center p-10">
            <Logo className="h-14 w-auto max-w-full text-text-primary" />
          </div>
          <div className="livery grid place-items-center rounded-lg p-10">
            <Logo className="h-14 w-auto max-w-full text-text-primary" decorative />
          </div>
        </div>
      </Section>

      <Section title={text.colors} lead={text.colorsNote}>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">
          {colors.map((name) => (
            <li key={name} className="sheet overflow-hidden">
              <div className="h-16" style={{ backgroundColor: `var(${name})` }} />
              <p className="border-t border-border-subtle px-3 py-2 text-sm">{name.slice(2)}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section title={text.typography} lead={text.typographyNote}>
        <div className="sheet grid gap-4 p-5 sm:p-6">
          <p className="type-display-xl">GT Wing 1400</p>
          <p className="type-display-lg">Track Lip Aero</p>
          <p className="type-display-md">{dict.home.setsHeading}</p>
          <p className="text-lg text-text-secondary">{dict.home.lead}</p>
          <p className="text-sm text-text-muted">{dict.configurator.drawingNote}</p>
        </div>
      </Section>

      <Section title={text.buttons}>
        <div className="sheet flex flex-wrap items-center gap-3 p-5 sm:p-6">
          <Button size="lg">{text.sampleButton} 44</Button>
          <Button>{text.sampleButton} 40</Button>
          <Button size="sm">{text.sampleButton} 36</Button>
          <Button variant="secondary">{text.sampleButton}</Button>
          <Button variant="ghost">{text.sampleButton}</Button>
          <Button variant="danger">{text.sampleButton}</Button>
          <Button disabled>{text.sampleDisabled}</Button>
        </div>
      </Section>

      <Section title={text.forms}>
        <FormSamples locale={locale} />
      </Section>

      <Section title={text.badges}>
        <div className="sheet flex flex-wrap gap-3 p-5 sm:p-6">
          <Badge tone="accent">−16%</Badge>
          <Badge>{dict.badges.sale}</Badge>
          <Badge tone="outline">{dict.badges.new}</Badge>
          <Badge tone="success">{dict.product.available}</Badge>
          <Badge tone="danger">{dict.product.outOfStockShort}</Badge>
        </div>
      </Section>

      <Section title={text.icons}>
        <ul className="sheet flex flex-wrap gap-2 p-5 sm:p-6">
          {Object.entries(icons).map(([name, Icon]) => (
            <li
              key={name}
              title={name}
              className="grid size-11 place-items-center rounded-md bg-bg-subtle"
            >
              <Icon className="size-5" />
            </li>
          ))}
        </ul>
      </Section>

      <Section title={text.car} lead={text.carNote}>
        <ul className="grid gap-4 md:grid-cols-3">
          {[cars[0]!, cars[2]!, cars[6]!].map((car) => {
            const build = starterBuild(car);
            return (
              <li key={car.slug} className="stage rounded-lg px-4 pb-4 pt-12">
                <Car
                  shape={car.shape}
                  paint={getPaint(build.paint).hex}
                  parts={drawnParts(build.parts)}
                  uid={`guide-${car.slug}`}
                />
              </li>
            );
          })}
        </ul>
      </Section>
    </>
  );
}
