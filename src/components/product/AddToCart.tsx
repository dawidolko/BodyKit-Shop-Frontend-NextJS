'use client';

/* Material and finish, quantity, the price of that choice and the cart button. */
import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { CartIcon } from '@/components/ui/Icon';
import { Quantity } from '@/components/ui/Quantity';
import { useToast } from '@/components/ui/Toast';
import { useCart } from '@/lib/cart';
import type { Product } from '@/lib/types';
import { cn, formatPrice, t } from '@/lib/utils';
import { getDictionary } from '@/i18n';
import { localePath, type Locale } from '@/i18n/config';

export function AddToCart({ product, locale }: { product: Product; locale: Locale }) {
  const dict = getDictionary(locale);
  const text = dict.product;
  const { addItem } = useCart();
  const toast = useToast();
  const firstAvailable =
    product.variants.find((variant) => variant.inStock) ?? product.variants[0]!;
  const [variantId, setVariantId] = useState(firstAvailable.id);
  const [quantity, setQuantity] = useState(1);
  const variant = product.variants.find((item) => item.id === variantId) ?? firstAvailable;
  const unitPrice = product.price + variant.priceDelta;
  const listPrice = product.compareAtPrice && product.compareAtPrice + variant.priceDelta;

  function add() {
    addItem(product.slug, variant.id, quantity);
    toast({
      text: text.addedToCart(t(product.name, locale), quantity),
      link: { href: localePath(locale, '/cart'), label: dict.configurator.goToCart },
    });
  }

  return (
    <div>
      <p aria-live="polite" className="flex flex-wrap items-baseline gap-x-3">
        <span className="type-display text-3xl text-text-primary sm:text-4xl">
          {formatPrice(unitPrice * quantity, locale)}
        </span>
        {listPrice && (
          <span className="text-text-muted">
            <span className="sr-only">{text.listPrice} </span>
            <s>{formatPrice(listPrice * quantity, locale)}</s>
          </span>
        )}
      </p>

      <fieldset className="mt-5 min-w-0">
        <legend className="text-sm font-semibold text-text-primary">
          {text.materialAndFinish}
        </legend>
        <div className="mt-2 grid gap-2 min-[26rem]:grid-cols-2">
          {product.variants.map((item) => (
            <label
              key={item.id}
              className={cn(
                'flex min-h-14 items-center gap-3 rounded-md border bg-surface px-3 py-2',
                'has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-(--focus-ring)',
                item.id === variantId
                  ? 'border-accent-fg shadow-[inset_0_0_0_1px_var(--accent-fg)]'
                  : 'border-border-default hover:border-border-strong',
                item.inStock ? 'cursor-pointer' : 'cursor-not-allowed border-dashed bg-transparent',
              )}
            >
              <input
                type="radio"
                name="variant"
                value={item.id}
                checked={item.id === variantId}
                disabled={!item.inStock}
                onChange={() => setVariantId(item.id)}
                className="tick focus-visible:outline-none"
              />
              <span className="min-w-0 leading-snug">
                <span className="block text-[0.9375rem] font-semibold text-text-primary">
                  {dict.finishes[item.finish]}
                </span>
                <span className="block text-sm text-text-muted">
                  {dict.materials[item.material]}
                  {', '}
                  {item.inStock
                    ? formatPrice(product.price + item.priceDelta, locale)
                    : dict.configurator.soldOut}
                </span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <Quantity
          value={quantity}
          onChange={setQuantity}
          label={text.quantity}
          decreaseLabel={text.decrease}
          increaseLabel={text.increase}
        />
        <Button size="lg" onClick={add} disabled={!variant.inStock} className="min-w-44 flex-1">
          <CartIcon className="size-5" />
          {variant.inStock ? text.addToCart : text.unavailable}
        </Button>
      </div>
    </div>
  );
}
