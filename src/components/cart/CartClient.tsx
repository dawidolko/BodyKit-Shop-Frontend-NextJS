'use client';

/* The cart: lines with their quantity, and the summary that leads to the checkout. */
import Link from 'next/link';
import { Button, IconButton, LinkButton } from '@/components/ui/Button';
import { TrashIcon } from '@/components/ui/Icon';
import { ProductPicture } from '@/components/product/ProductPicture';
import { Quantity } from '@/components/ui/Quantity';
import { FREE_SHIPPING_THRESHOLD, useCart } from '@/lib/cart';
import { formatPrice, t } from '@/lib/utils';
import { getDictionary } from '@/i18n';
import { localePath, type Locale } from '@/i18n/config';
import { OrderTotals } from './OrderTotals';

const layout =
  'container-page mt-6 grid grid-cols-[minmax(0,1fr)] items-start gap-6 lg:grid-cols-[minmax(0,1fr)_23rem] lg:gap-8';

export function CartClient({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const text = dict.cart;
  const {
    detailedLines,
    itemCount,
    subtotal,
    shipping,
    isHydrated,
    setQuantity,
    removeItem,
    clear,
  } = useCart();
  const href = (path: string) => localePath(locale, path);

  /* What is in the cart is known only after storage has been read. */
  if (!isHydrated) {
    return (
      <div className={layout}>
        <div className="sheet h-72 animate-pulse" />
        <div className="sheet h-64 animate-pulse" />
        <p className="sr-only" role="status">
          {text.loading}
        </p>
      </div>
    );
  }

  if (detailedLines.length === 0) {
    return (
      <div className="container-page mt-6">
        <div className="sheet px-5 py-14 text-center sm:py-20">
          <h2 className="text-2xl">{text.empty}</h2>
          <p className="mx-auto mt-2 max-w-md leading-relaxed text-text-secondary">
            {text.emptyHint}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            <LinkButton href={href('/configurator')} size="lg">
              {dict.home.openConfigurator}
            </LinkButton>
            <LinkButton href={href('/categories')} size="lg" variant="secondary">
              {text.browse}
            </LinkButton>
          </div>
        </div>
      </div>
    );
  }

  const missing = FREE_SHIPPING_THRESHOLD - subtotal;

  return (
    <div className={layout}>
      <section aria-labelledby="lines-heading">
        <h2 id="lines-heading" className="sr-only">
          {text.itemsHeading}
        </h2>
        <ul className="sheet divide-y divide-border-subtle">
          {detailedLines.map((line) => {
            const name = t(line.product.name, locale);
            const productHref = href(`/products/${line.product.slug}`);
            return (
              <li
                key={line.variantId}
                className="grid grid-cols-[5.5rem_minmax(0,1fr)_auto] gap-x-4 gap-y-3 p-4 sm:grid-cols-[8rem_minmax(0,1fr)_auto] sm:p-5"
              >
                <Link href={productHref} tabIndex={-1} aria-hidden="true" className="sm:row-span-2">
                  <ProductPicture
                    product={line.product}
                    sizes="8rem"
                    className="w-full rounded-md bg-bg-muted"
                  />
                </Link>
                <div className="min-w-0">
                  <h3 className="text-[1.0625rem] leading-snug">
                    <Link href={productHref} className="hover:text-text-brand hover:underline">
                      {name}
                    </Link>
                  </h3>
                  <p className="mt-0.5 text-sm text-text-muted">
                    {dict.materials[line.variant.material]}, {dict.finishes[line.variant.finish]}
                  </p>
                </div>
                <IconButton
                  label={text.remove(name)}
                  onClick={() => removeItem(line.productSlug, line.variantId)}
                  className="-mr-2 -mt-2 hover:text-danger"
                >
                  <TrashIcon className="size-5" />
                </IconButton>
                <div className="col-span-3 flex flex-wrap items-center justify-between gap-3 sm:col-span-2 sm:col-start-2">
                  <Quantity
                    value={line.quantity}
                    onChange={(value) => setQuantity(line.productSlug, line.variantId, value)}
                    label={`${dict.product.quantity}: ${name}`}
                    decreaseLabel={text.decrease(name)}
                    increaseLabel={text.increase(name)}
                  />
                  <p className="text-right">
                    <span className="text-lg font-bold">{formatPrice(line.lineTotal, locale)}</span>
                    {line.quantity > 1 && (
                      <span className="block text-sm text-text-muted">
                        {formatPrice(line.unitPrice, locale)} {text.perUnit}
                      </span>
                    )}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
        <div className="mt-4 flex flex-wrap justify-between gap-2">
          <LinkButton href={href('/categories')} variant="secondary">
            {text.continueShopping}
          </LinkButton>
          <Button variant="ghost" onClick={clear}>
            {text.clearCart}
          </Button>
        </div>
      </section>

      <section aria-labelledby="summary-heading" className="sheet p-5 sm:p-6 lg:sticky lg:top-24">
        <h2 id="summary-heading" className="mb-4 text-xl">
          {text.summary}
        </h2>
        <OrderTotals {...{ subtotal, shipping, dict, locale }} count={itemCount}>
          {missing > 0 && (
            <p className="mt-4 rounded-md bg-bg-subtle px-3.5 py-3 text-[0.9375rem] leading-snug text-text-secondary">
              {text.freeShippingGap(formatPrice(missing, locale))}
            </p>
          )}
          <LinkButton href={href('/checkout')} size="lg" className="mt-5 w-full">
            {text.checkout}
          </LinkButton>
          <p className="mt-4 text-sm leading-relaxed text-text-muted">{text.demoNote}</p>
        </OrderTotals>
      </section>
    </div>
  );
}
