'use client';

/*
 * The choices of one place on the car: factory state or one of the parts, each drawn on
 * the visitor's own car, then the material and finish of the chosen part.
 */
import Link from 'next/link';
import { Car } from '@/components/car/Car';
import {
  drawnParts,
  firstVariant,
  getPaint,
  optionsFor,
  rideDrop,
  type CarModel,
  type PaintId,
  type Parts,
  type Slot,
} from '@/lib/configurator';
import type { Product, ProductVariant } from '@/lib/types';
import { cn, formatPrice, t } from '@/lib/utils';
import { getDictionary } from '@/i18n';
import { localePath, type Locale } from '@/i18n/config';
import { views } from '@/lib/views';

const thumbnailView: Record<Slot, string> = {
  front: views.nose,
  canards: '20 170 400 200',
  side: views.sill,
  arches: '700 170 420 203',
  rear: '740 26 440 213',
  diffuser: '860 200 340 170',
  exhaust: '900 240 280 140',
  wheels: views.wheel,
  ride: '700 180 420 210',
  mirrors: '360 90 300 150',
};

export function OptionList({
  slot,
  car,
  paint,
  parts,
  onChange,
  locale,
}: {
  slot: Slot;
  car: CarModel;
  paint: PaintId;
  parts: Parts;
  onChange: (variantId: string | undefined) => void;
  locale: Locale;
}) {
  const dict = getDictionary(locale);
  const text = dict.configurator;
  const options = optionsFor(car, slot);
  const chosen = options.find((product) =>
    product.variants.some((variant) => variant.id === parts[slot]),
  );

  if (options.length === 0) return null;

  const thumbnail = (variant?: ProductVariant) => (
    <span className="stage block w-24 shrink-0 self-stretch overflow-hidden rounded-sm [--horizon:86%] sm:w-28">
      <Car
        shape={car.shape}
        paint={getPaint(paint).hex}
        parts={drawnParts(variant ? { [slot]: variant.id } : {})}
        uid={`${slot}-${variant?.id ?? 'stock'}`}
        view={thumbnailView[slot]}
        className="h-full min-h-14 object-cover [&_*]:![animation:none]"
      />
    </span>
  );

  const card = (checked: boolean) =>
    cn(
      'flex cursor-pointer items-center gap-3 rounded-md border bg-surface p-1.5 pr-3 transition-colors',
      'has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-(--focus-ring)',
      checked
        ? 'border-accent-fg shadow-[inset_0_0_0_1px_var(--accent-fg)]'
        : 'border-border-subtle hover:border-border-default',
    );

  function price(product: Product) {
    const variant = chosen === product ? variantOf(product) : firstVariant(product);
    return formatPrice(product.price + variant.priceDelta, locale);
  }

  function variantOf(product: Product) {
    return product.variants.find((variant) => variant.id === parts[slot]) ?? firstVariant(product);
  }

  return (
    <fieldset className="min-w-0">
      <legend className="text-[1.0625rem] font-bold text-text-primary">{text.slots[slot]}</legend>
      <div className="mt-2.5 grid gap-2">
        <label className={card(!chosen)}>
          <input
            type="radio"
            name={`slot-${slot}`}
            checked={!chosen}
            onChange={() => onChange(undefined)}
            className="sr-only"
          />
          {thumbnail()}
          <span className="min-w-0 flex-1 py-1 text-[0.9375rem] font-semibold text-text-primary">
            {text.stock}
          </span>
        </label>

        {options.map((product) => (
          <div key={product.slug}>
            <label className={card(product === chosen)}>
              <input
                type="radio"
                name={`slot-${slot}`}
                checked={product === chosen}
                onChange={() => onChange(firstVariant(product).id)}
                className="sr-only"
              />
              {thumbnail(variantOf(product))}
              <span className="min-w-0 flex-1 py-1">
                <span className="block text-[0.9375rem] font-semibold leading-snug text-text-primary">
                  {t(product.name, locale)}
                </span>
                <span className="mt-0.5 flex flex-wrap gap-x-2 text-sm text-text-muted">
                  <span className="type-data text-text-secondary">{price(product)}</span>
                  {rideDrop[product.slug] && <span>{text.drop(rideDrop[product.slug]!)}</span>}
                </span>
              </span>
            </label>

            {product === chosen && (
              <div className="mt-2 pl-1">
                <fieldset>
                  <legend className="text-sm text-text-muted">{text.finish}</legend>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {product.variants.map((variant) => (
                      <label
                        key={variant.id}
                        className={cn(
                          'chip min-h-9 px-3 pointer-coarse:min-h-11',
                          !variant.inStock && 'pointer-events-none border-dashed opacity-70',
                        )}
                      >
                        <input
                          type="radio"
                          name={`finish-${slot}`}
                          checked={variant.id === parts[slot]}
                          disabled={!variant.inStock}
                          onChange={() => onChange(variant.id)}
                          className="sr-only"
                        />
                        {dict.finishes[variant.finish]}
                        {variant.priceDelta !== 0 && (
                          <span className="font-normal">
                            {variant.priceDelta > 0 ? '+' : '−'}
                            {formatPrice(Math.abs(variant.priceDelta), locale)}
                          </span>
                        )}
                        {!variant.inStock && <span className="font-normal">({text.soldOut})</span>}
                      </label>
                    ))}
                  </div>
                </fieldset>
                <Link
                  href={localePath(locale, `/products/${product.slug}`)}
                  className="link mt-1 inline-flex min-h-9 items-center text-sm pointer-coarse:min-h-11"
                >
                  {text.details}
                  <span className="sr-only">: {t(product.name, locale)}</span>
                </Link>
              </div>
            )}
          </div>
        ))}
      </div>
    </fieldset>
  );
}
