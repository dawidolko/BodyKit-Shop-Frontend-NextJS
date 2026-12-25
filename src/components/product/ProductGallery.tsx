/**
 * Photos of a product: one large picture and its thumbnails as plain toggle buttons.
 */
'use client';

import { useState } from 'react';
import { Picture } from '@/components/ui/Picture';
import { getDictionary } from '@/i18n';
import type { Locale } from '@/i18n/config';
import { cn } from '@/lib/utils';

export function ProductGallery({
  images,
  productName,
  locale,
}: {
  images: string[];
  productName: string;
  locale: Locale;
}) {
  const dict = getDictionary(locale);
  const [active, setActive] = useState(0);
  const current = images[active] ?? images[0]!;

  return (
    <div>
      <Picture
        name={current}
        alt={
          current.startsWith('swatch')
            ? dict.product.swatchAlt
            : dict.product.galleryAlt(productName, active + 1, images.length)
        }
        ratio={4 / 3}
        sizes="(min-width: 1024px) 50vw, 92vw"
        priority
        preloaded={active === 0}
        className="rounded-lg"
      />
      {images.length > 1 && (
        <div role="group" aria-label={dict.product.gallery} className="mt-3 grid grid-cols-4 gap-3">
          {images.map((image, index) => (
            <button
              key={image}
              type="button"
              aria-pressed={index === active}
              aria-label={dict.product.showImage(index + 1)}
              onClick={() => setActive(index)}
              className={cn(
                'overflow-hidden rounded-md transition-opacity',
                index === active
                  ? 'shadow-[0_0_0_2px_var(--bg-base),0_0_0_4px_var(--border-strong)]'
                  : 'hover:opacity-80',
              )}
            >
              <Picture name={image} alt="" ratio={4 / 3} sizes="12vw" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
