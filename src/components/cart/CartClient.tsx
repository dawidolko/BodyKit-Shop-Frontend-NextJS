/**
 * The cart: lines with a stepper, and the sum. Until localStorage has been read the content is
 * unknown, so placeholders show instead of a false "your cart is empty".
 */
'use client';

import Link from 'next/link';
import { Picture } from '@/components/ui/Picture';
import { LinkButton } from '@/components/ui/Button';
import { TrashIcon } from '@/components/ui/Icon';
import { Stepper } from '@/components/ui/Stepper';
import { FREE_SHIPPING_THRESHOLD, useCart } from '@/lib/cart';
import { formatPrice, t } from '@/lib/utils';
import { getDictionary } from '@/i18n';
import { localePath, type Locale } from '@/i18n/config';

export function CartClient({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const {
    detailedLines,
    itemCount,
    subtotal,
    shipping,
    total,
    isHydrated,
    setQuantity,
    removeItem,
    clear,
  } = useCart();
  if (!isHydrated) {
    return (
      <div className="container-page pb-(--section)">
        <div className="grid gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,1fr)_24rem]">
          <div className="space-y-4">
            <div className="h-32 rounded-md bg-bg-muted" />
            <div className="h-32 rounded-md bg-bg-muted" />
          </div>
          <div className="h-72 rounded-md bg-bg-muted" />
        </div>
        <p className="sr-only" role="status">
          {dict.cart.loading}
        </p>
      </div>
    );
  }

  if (detailedLines.length === 0) {
    return (
      <div className="container-page pb-(--section)">
        <h2 className="type-title">{dict.cart.empty}</h2>
        <p className="mt-2 max-w-prose text-text-secondary">{dict.cart.emptyHint}</p>
        <LinkButton href={localePath(locale, '/categories')} arrow className="mt-6">
          {dict.cart.browse}
        </LinkButton>
      </div>
    );
  }

  const missingForFreeShipping = FREE_SHIPPING_THRESHOLD - subtotal;

  return (
    <div className="container-page grid items-start gap-x-16 gap-y-12 pb-(--section) lg:grid-cols-[minmax(0,1fr)_24rem]">
      <section aria-labelledby="lines-heading">
        <h2 id="lines-heading" className="sr-only">
          {dict.cart.itemsHeading}
        </h2>
        <ul className="border-t border-border-strong">
          {detailedLines.map((line) => {
            const name = t(line.product.name, locale);
            const change = (quantity: number) =>
              setQuantity(line.productSlug, line.variantId, quantity);
            return (
              <li
                key={`${line.productSlug}-${line.variantId}`}
                className="grid grid-cols-[6rem_minmax(0,1fr)_auto] gap-x-5 gap-y-4 border-b border-border-subtle py-6 sm:grid-cols-[10rem_minmax(0,1fr)_auto]"
              >
                <Picture
                  name={line.product.images[0]!}
                  alt=""
                  sizes="10rem"
                  className="row-span-2 self-start rounded-md"
                />
                <div>
                  <h3 className="type-name text-lg">
                    <Link
                      href={localePath(locale, `/products/${line.product.slug}`)}
                      className="underline-offset-4 hover:underline"
                    >
                      {name}
                    </Link>
                  </h3>
                  <p className="mt-0.5 text-sm text-text-muted">
                    {dict.materials[line.variant.material]}, {dict.finishes[line.variant.finish]}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => removeItem(line.productSlug, line.variantId)}
                  aria-label={dict.cart.remove(name)}
                  className="-mr-2.5 -mt-2 inline-flex size-11 items-center justify-center rounded-md text-text-muted transition-colors hover:bg-bg-muted hover:text-danger"
                >
                  <TrashIcon className="size-5" />
                </button>
                <div className="col-span-2 col-start-2 flex flex-wrap items-center justify-between gap-3 max-sm:col-span-3 max-sm:col-start-1">
                  <Stepper
                    value={line.quantity}
                    onChange={change}
                    decreaseLabel={dict.cart.decrease(name)}
                    increaseLabel={dict.cart.increase(name)}
                    amountLabel={dict.cart.quantityLabel(line.quantity)}
                  />
                  <p className="text-right tabular-nums">
                    <span className="text-lg font-semibold">
                      {formatPrice(line.lineTotal, locale)}
                    </span>
                    {line.quantity > 1 && (
                      <span className="block text-sm text-text-muted">
                        {formatPrice(line.unitPrice, locale)} {dict.cart.perUnit}
                      </span>
                    )}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
          <Link href={localePath(locale, '/categories')} className="link font-semibold">
            {dict.cart.continueShopping}
          </Link>
          <button type="button" onClick={clear} className="link min-h-11 text-text-secondary">
            {dict.cart.clearCart}
          </button>
        </div>
      </section>

      <section
        aria-labelledby="summary-heading"
        className="rounded-md bg-bg-muted p-6 lg:sticky lg:top-28"
      >
        <h2 id="summary-heading" className="type-name text-xl">
          {dict.cart.summary}
        </h2>
        <dl className="mt-5 flex flex-col gap-2 tabular-nums">
          <div className="flex justify-between">
            <dt className="text-text-secondary">{dict.cart.products(itemCount)}</dt>
            <dd>{formatPrice(subtotal, locale)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-text-secondary">{dict.cart.delivery}</dt>
            <dd>{shipping === 0 ? dict.cart.free : formatPrice(shipping, locale)}</dd>
          </div>
          <div className="mt-2 flex items-baseline justify-between border-t border-border-default pt-4">
            <dt className="font-semibold">{dict.cart.grandTotal}</dt>
            <dd className="text-2xl font-bold">{formatPrice(total, locale)}</dd>
          </div>
        </dl>
        {missingForFreeShipping > 0 && (
          <p className="mt-4 text-sm text-text-secondary">
            {dict.cart.freeShippingGap(formatPrice(missingForFreeShipping, locale))}
          </p>
        )}
        <LinkButton href={localePath(locale, '/checkout')} arrow className="mt-6 w-full">
          {dict.cart.checkout}
        </LinkButton>
        <p className="mt-4 text-sm text-text-muted">{dict.cart.demoNote}</p>
      </section>
    </div>
  );
}
