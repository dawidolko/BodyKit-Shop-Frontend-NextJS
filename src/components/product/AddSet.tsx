/**
 * Puts every part of a set in the cart with one press and says so in a live region.
 */
'use client';

import { useState } from 'react';
import { Button, LinkButton } from '@/components/ui/Button';
import { getDictionary } from '@/i18n';
import { localePath, type Locale } from '@/i18n/config';
import { useCart } from '@/lib/cart';

export function AddSet({
  lines,
  locale,
}: {
  lines: { slug: string; variantId: string }[];
  locale: Locale;
}) {
  const dict = getDictionary(locale);
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
      <Button
        variant={added ? 'secondary' : 'primary'}
        onClick={() => {
          lines.forEach((line) => addItem(line.slug, line.variantId));
          setAdded(true);
        }}
        disabled={added}
      >
        {added ? dict.packages.added : dict.packages.add}
      </Button>
      <span role="status">
        {added && (
          <>
            <span className="sr-only">{dict.packages.added}. </span>
            <LinkButton href={localePath(locale, '/cart')} variant="ghost" arrow>
              {dict.product.goToCart}
            </LinkButton>
          </>
        )}
      </span>
    </div>
  );
}
