'use client';

/*
 * The first thing on the home page: a working, shorter version of the configurator.
 * One press puts a part on the car or takes it off. Materials wait on the full page.
 */
import { PaintPicker } from '@/components/configurator/PaintPicker';
import { describeBuild, Showroom } from '@/components/configurator/Showroom';
import { useAddSet } from '@/components/configurator/useAddSet';
import { Button, LinkButton } from '@/components/ui/Button';
import { CartIcon, CheckIcon, PlusIcon } from '@/components/ui/Icon';
import { Select } from '@/components/ui/Select';
import {
  buildLines,
  buildToQuery,
  buildTotal,
  carName,
  cars,
  firstVariant,
  optionsFor,
  slots,
  type Slot,
} from '@/lib/configurator';
import { useBuild } from '@/lib/useBuild';
import { cn, formatPrice, t } from '@/lib/utils';
import { getDictionary } from '@/i18n';
import { localePath, type Locale } from '@/i18n/config';

export function HomeConfigurator({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const text = dict.configurator;
  const { build, car, setCar, setPaint, setPart } = useBuild();
  const addSet = useAddSet(locale);
  const lines = buildLines(build.parts);

  const choices = slots.flatMap((slot) => {
    const options = optionsFor(car, slot);
    if (options.length === 0) return [];
    const fitted = lines.find((line) => line.slot === slot);
    const product = fitted?.product ?? options[0]!;
    const variant = fitted?.variant ?? firstVariant(product);
    return [{ slot, product, variant, price: product.price + variant.priceDelta, on: !!fitted }];
  });

  const toggle = (slot: Slot) => {
    const choice = choices.find((item) => item.slot === slot)!;
    setPart(slot, choice.on ? undefined : choice.variant.id);
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-border-subtle bg-surface shadow-md">
      <div className="relative">
        <div className="absolute inset-x-0 top-0 z-10 flex flex-wrap items-center justify-between gap-2 p-3 sm:p-4">
          <Select
            value={car.slug}
            onChange={setCar}
            ariaLabel={text.car}
            options={cars.map((item) => ({
              value: item.slug,
              label: carName(item, locale),
              hint: item.years,
            }))}
            className="w-full sm:w-72"
          />
          <PaintPicker
            value={build.paint}
            onChange={setPaint}
            label={text.paint}
            locale={locale}
            name="home-paint"
            className="mx-auto sm:mx-0"
          />
        </div>
        <Showroom
          car={car}
          paint={build.paint}
          parts={build.parts}
          label={describeBuild(car, build.paint, build.parts, locale, dict)}
          uid="home"
          className="px-2 pb-5 pt-32 sm:px-6 sm:pb-7 sm:pt-20 lg:pt-14"
          cameraClassName="max-w-[66rem]"
          spots={choices.map(({ slot, on }) => ({
            slot,
            label: text.slots[slot],
            pressed: on,
            onClick: () => toggle(slot),
          }))}
        />
      </div>

      <ul className="grid grid-cols-2 gap-px border-t border-border-subtle bg-border-subtle sm:grid-cols-3 lg:flex">
        {choices.map(({ slot, product, price, on }) => (
          <li key={slot} className="flex flex-1 basis-0 bg-surface">
            <button
              type="button"
              aria-pressed={on}
              onClick={() => toggle(slot)}
              className="flex min-h-[4.75rem] w-full cursor-pointer items-start gap-2.5 px-3 py-3 text-left transition-colors hover:bg-bg-subtle focus-visible:-outline-offset-2 sm:px-4"
            >
              <span
                aria-hidden="true"
                className={cn(
                  'mt-px grid size-5 shrink-0 place-items-center rounded-full',
                  on ? 'bg-accent text-white' : 'bg-bg-muted text-text-secondary',
                )}
              >
                {on ? <CheckIcon className="size-3" /> : <PlusIcon className="size-3" />}
              </span>
              <span className="min-w-0">
                <span className="block text-[0.9375rem] font-semibold leading-tight text-text-primary">
                  {text.slots[slot]}
                </span>
                <span className="mt-1 hidden text-sm leading-snug text-text-muted sm:block">
                  {t(product.name, locale)}
                </span>
                <span className="type-data mt-0.5 block text-sm text-text-secondary">
                  {formatPrice(price, locale)}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-border-subtle p-3 sm:p-4">
        <p aria-live="polite" className="flex flex-wrap items-baseline gap-x-3">
          <span className="type-display text-2xl leading-none text-text-primary sm:text-[1.75rem]">
            {formatPrice(buildTotal(build.parts), locale)}
          </span>
          <span className="text-[0.9375rem] text-text-muted">
            {lines.length > 0 ? text.partCount(lines.length) : text.empty}
          </span>
        </p>
        <div className="flex w-full flex-col gap-2 sm:ml-auto sm:w-auto sm:flex-row">
          <LinkButton
            href={`${localePath(locale, '/configurator')}?${buildToQuery(build)}`}
            variant="secondary"
            size="lg"
            className="max-sm:order-1"
          >
            {dict.home.openConfigurator}
          </LinkButton>
          <Button size="lg" disabled={lines.length === 0} onClick={() => addSet(build.parts)}>
            <CartIcon className="size-5" />
            {dict.home.addSet}
          </Button>
        </div>
      </div>
    </div>
  );
}
