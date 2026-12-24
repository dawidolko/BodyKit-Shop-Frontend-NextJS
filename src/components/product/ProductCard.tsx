/*
 * Product tile: photo, name, what it fits and the price. The whole tile is one link
 * thanks to a stretched ::after, so assistive technology meets a single, named link.
 */
import Link from 'next/link';
import { Badge } from '@/components/ui/Badge';
import { ProductPicture } from './ProductPicture';
import type { Product } from '@/lib/types';
import { cn, discountPercent, formatPrice, getMinPriceLabel, t } from '@/lib/utils';
import type { Dictionary } from '@/i18n';
import { localePath, type Locale } from '@/i18n/config';

export function ProductCard({
  product,
  locale,
  dict,
  priority = false,
  headingLevel = 3,
  note,
  className,
}: {
  product: Product;
  locale: Locale;
  dict: Dictionary;
  priority?: boolean;
  /** Matches the heading to its place in the outline of the page. */
  headingLevel?: 2 | 3;
  /** Replaces the line about fitting cars, for example on the page of one car. */
  note?: string;
  className?: string;
}) {
  const Heading = `h${headingLevel}` as 'h2' | 'h3';
  const discount = discountPercent(product.price, product.compareAtPrice);
  const anyInStock = product.variants.some((variant) => variant.inStock);
  const name = t(product.name, locale);
  const [firstFit, ...otherFits] = product.fitment;

  return (
    <article
      className={cn(
        'sheet group relative flex h-full flex-col overflow-hidden transition-shadow hover:shadow-md',
        'has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-(--focus-ring)',
        className,
      )}
    >
      <div className="relative">
        <ProductPicture
          product={product}
          alt={dict.product.imageAlt(name)}
          sizes="(min-width: 1024px) 20rem, 50vw"
          priority={priority}
          className="w-full"
        />
        {(discount || product.badges.includes('new') || !anyInStock) && (
          <div className="absolute left-2 top-2 flex gap-1.5 sm:left-3 sm:top-3">
            {discount && <Badge tone="accent">−{discount}%</Badge>}
            {product.badges.includes('new') && <Badge tone="on-image">{dict.badges.new}</Badge>}
            {!anyInStock && <Badge tone="on-image">{dict.product.outOfStockShort}</Badge>}
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <Heading className="text-[0.9375rem] leading-snug text-text-primary sm:text-[1.0625rem]">
          <Link
            href={localePath(locale, `/products/${product.slug}`)}
            className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none group-hover:text-text-brand"
          >
            {name}
          </Link>
        </Heading>
        <p className="mb-3 mt-1 text-sm leading-snug text-text-muted">
          {note ??
            (firstFit && (
              <>
                {firstFit.make === 'Universal'
                  ? dict.product.universal
                  : `${firstFit.make} ${firstFit.model}`}
                {otherFits.length > 0 && <> {dict.product.moreModels(otherFits.length)}</>}
              </>
            ))}
        </p>
        <p className="mt-auto flex flex-wrap items-baseline gap-x-2">
          <span className="whitespace-nowrap text-base font-bold text-text-primary sm:text-lg">
            {getMinPriceLabel(product, locale, dict)}
          </span>
          {product.compareAtPrice && (
            <s className="text-sm text-text-muted">{formatPrice(product.compareAtPrice, locale)}</s>
          )}
        </p>
      </div>
    </article>
  );
}
