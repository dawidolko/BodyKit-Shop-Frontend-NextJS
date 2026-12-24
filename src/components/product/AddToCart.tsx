/**
 * Material, quantity and the button that puts the part in the cart. The confirmation sits in a
 * live region that exists from the start, so it also reaches people who cannot see the number in
 * the header change.
 */
'use client';

import { useState } from 'react';
import { Button, LinkButton } from '@/components/ui/Button';
import { CheckIcon } from '@/components/ui/Icon';
import { Stepper } from '@/components/ui/Stepper';
import { getDictionary } from '@/i18n';
import { localePath, type Locale } from '@/i18n/config';
import { useCart } from '@/lib/cart';
import { defaultVariant } from '@/lib/packages';
import type { Product } from '@/lib/types';
import { cn, formatPrice, t } from '@/lib/utils';

export function AddToCart({ product, locale }: { product: Product; locale: Locale }) {
  const dict = getDictionary(locale);
  const { addItem } = useCart();
  const first = defaultVariant(product);
  const [variantId, setVariantId] = useState(first.id);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const variant = product.variants.find((item) => item.id === variantId) ?? first;
  const unitPrice = product.price + variant.priceDelta;

  function handleAdd() {
    addItem(product.slug, variant.id, quantity);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 6000);
  }

  return (
    <div>
      <p className="text-3xl font-bold tabular-nums tracking-tight">
        {formatPrice(unitPrice * quantity, locale)}
      </p>

      <fieldset className="mt-6">
        <legend className="font-semibold">{dict.product.materialAndFinish}</legend>
        <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
          {product.variants.map((item) => {
            const selected = item.id === variantId;
            return (
              <label
                key={item.id}
                className={cn(
                  'flex items-start justify-between gap-3 rounded-md border bg-surface px-4 py-3 transition-colors',
                  'has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-(--focus-ring)',
                  selected
                    ? 'border-border-strong shadow-[inset_0_0_0_1px_var(--border-strong)]'
                    : 'border-border-default',
                  item.inStock ? 'cursor-pointer hover:border-border-strong' : 'cursor-not-allowed',
                )}
              >
                <input
                  type="radio"
                  name="variant"
                  value={item.id}
                  checked={selected}
                  disabled={!item.inStock}
                  onChange={() => setVariantId(item.id)}
                  className="sr-only"
                />
                <span>
                  <span className="block font-semibold">{dict.materials[item.material]}</span>
                  <span className="block text-sm text-text-muted">
                    {item.inStock ? dict.finishes[item.finish] : dict.product.outOfStockShort}
                  </span>
                </span>
                <span className="text-sm tabular-nums text-text-secondary">
                  {formatPrice(product.price + item.priceDelta, locale)}
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-6 flex flex-wrap gap-3">
        <label htmlFor="quantity" className="sr-only">
          {dict.product.quantity}
        </label>
        <Stepper
          value={quantity}
          onChange={setQuantity}
          inputId="quantity"
          decreaseLabel={dict.product.decrease}
          increaseLabel={dict.product.increase}
        />
        <Button onClick={handleAdd} disabled={!variant.inStock} className="min-w-52 flex-1">
          {variant.inStock ? dict.product.addToCart : dict.product.unavailable}
        </Button>
      </div>

      <div role="status" aria-live="polite">
        {added && (
          <p className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 font-medium text-success">
            <span className="flex items-center gap-2">
              <CheckIcon className="size-5 shrink-0" />
              {dict.product.addedToCart(t(product.name, locale), quantity)}
            </span>
            <LinkButton href={localePath(locale, '/cart')} variant="secondary" arrow>
              {dict.product.goToCart}
            </LinkButton>
          </p>
        )}
      </div>
    </div>
  );
}
