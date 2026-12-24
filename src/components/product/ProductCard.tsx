/**
 * A part in a list: the photo, the name, the cars on its fitment list and the price. The name is
 * the only link and its hit area covers the card, so a screen reader meets one link per part. On
 * hover the photo moves closer and the red band brings in the dispatch time. With a chosen car the
 * card also says whether that car is on the list.
 */
import Link from 'next/link';
import { ArrowUpRightIcon } from '@/components/ui/Icon';
import { Picture } from '@/components/ui/Picture';
import type { Dictionary } from '@/i18n';
import { localePath, type Locale } from '@/i18n/config';
import type { Fit } from '@/lib/cars';
import { fitmentLine } from '@/lib/fitment-text';
import type { Product } from '@/lib/types';
import { getMinPriceLabel, shippingLabel, t } from '@/lib/utils';

export function ProductCard({
  product,
  locale,
  dict,
  fit,
  priority = false,
  headingLevel: Heading = 'h3',
}: {
  product: Product;
  locale: Locale;
  dict: Dictionary;
  fit?: Fit;
  priority?: boolean;
  headingLevel?: 'h2' | 'h3';
}) {
  const inStock = product.variants.some((variant) => variant.inStock);

  return (
    <article className="part relative flex h-full flex-col">
      <div className="shot">
        <Picture
          name={product.images[0]!}
          alt=""
          sizes="(min-width: 1024px) 24vw, (min-width: 352px) 46vw, 92vw"
          priority={priority}
        />
        <span aria-hidden="true" className="shot-band">
          <span className="text-sm font-medium">{shippingLabel(product.shippingDays, dict)}</span>
          <ArrowUpRightIcon className="size-6 shrink-0" />
        </span>
      </div>
      <Heading className="type-name mt-3 text-base sm:mt-4 sm:text-lg">
        <Link
          href={localePath(locale, `/products/${product.slug}`)}
          className="after:absolute after:inset-0 after:content-['']"
        >
          {t(product.name, locale)}
        </Link>
      </Heading>
      <p className="type-data mt-1 line-clamp-3 text-[0.9375rem] leading-snug text-text-secondary sm:line-clamp-2">
        <span className="sr-only">{dict.product.fitsLabel}: </span>
        {fitmentLine(product, locale)}
      </p>
      <p className="mt-auto flex flex-wrap items-baseline justify-between gap-x-4 pt-3">
        <span className="font-semibold tabular-nums sm:text-lg">
          {getMinPriceLabel(product, locale, dict)}
        </span>
        {!inStock && (
          <span className="text-sm text-text-muted">{dict.product.outOfStockShort}</span>
        )}
      </p>
      {fit === 'check' && <p className="text-sm text-text-muted">{dict.finder.universal}</p>}
    </article>
  );
}
