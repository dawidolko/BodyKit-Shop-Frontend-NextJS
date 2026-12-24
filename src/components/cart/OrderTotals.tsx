/* Products, delivery and total, shared by the cart and the checkout. */
import type { ReactNode } from 'react';
import { formatPrice } from '@/lib/utils';
import type { Dictionary } from '@/i18n';
import type { Locale } from '@/i18n/config';

export function OrderTotals({
  count,
  subtotal,
  shipping,
  dict,
  locale,
  children,
}: {
  count: number;
  subtotal: number;
  shipping: number;
  dict: Dictionary;
  locale: Locale;
  children?: ReactNode;
}) {
  return (
    <>
      <dl className="grid gap-2.5 text-[0.9375rem]">
        <div className="flex justify-between gap-4">
          <dt className="text-text-secondary">{dict.cart.products(count)}</dt>
          <dd className="font-semibold">{formatPrice(subtotal, locale)}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-text-secondary">{dict.cart.delivery}</dt>
          <dd className="font-semibold">
            {shipping === 0 ? dict.cart.free : formatPrice(shipping, locale)}
          </dd>
        </div>
        <div className="mt-1.5 flex items-baseline justify-between gap-4 border-t border-border-subtle pt-4">
          <dt className="text-lg font-bold">{dict.cart.grandTotal}</dt>
          <dd className="type-display text-2xl">{formatPrice(subtotal + shipping, locale)}</dd>
        </div>
      </dl>
      {children}
    </>
  );
}
