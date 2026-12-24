'use client';

/* Product pictures: a large one and small buttons that swap it. */
import { useState } from 'react';
import type { Product } from '@/lib/types';
import { cn, t } from '@/lib/utils';
import { getDictionary } from '@/i18n';
import type { Locale } from '@/i18n/config';
import { ProductPicture } from './ProductPicture';

export function ProductGallery({ product, locale }: { product: Product; locale: Locale }) {
  const { product: text } = getDictionary(locale);
  const [active, setActive] = useState(0);
  const { images } = product;

  return (
    <div>
      <ProductPicture
        product={product}
        index={active}
        alt={text.galleryAlt(t(product.name, locale), active + 1, images.length)}
        sizes="(min-width: 1024px) 45rem, 100vw"
        priority
        preloaded={active === 0}
        className="w-full rounded-xl"
      />
      {images.length > 1 && (
        <div role="group" aria-label={text.gallery} className="mt-3 flex gap-3">
          {images.map((image, index) => (
            <button
              key={image}
              type="button"
              aria-pressed={index === active}
              aria-label={text.showImage(index + 1)}
              onClick={() => setActive(index)}
              className={cn(
                'min-w-0 max-w-24 flex-1 cursor-pointer overflow-hidden rounded-md outline-offset-2 sm:max-w-28',
                index === active
                  ? 'ring-2 ring-accent-fg ring-offset-2 ring-offset-bg-base'
                  : 'opacity-80 hover:opacity-100',
              )}
            >
              <ProductPicture product={product} index={index} sizes="7rem" className="w-full" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
