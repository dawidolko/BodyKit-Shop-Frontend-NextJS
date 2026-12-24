'use client';

/* Puts every part of a set into the cart and says so. */
import { useToast } from '@/components/ui/Toast';
import { useCart } from '@/lib/cart';
import { buildToCart, type Parts } from '@/lib/configurator';
import { getDictionary } from '@/i18n';
import { localePath, type Locale } from '@/i18n/config';

export function useAddSet(locale: Locale) {
  const dict = getDictionary(locale);
  const { addItem } = useCart();
  const toast = useToast();

  return (parts: Parts) => {
    const lines = buildToCart(parts);
    for (const line of lines) addItem(line.productSlug, line.variantId, line.quantity);
    toast({
      text: dict.configurator.added(lines.length),
      link: { href: localePath(locale, '/cart'), label: dict.configurator.goToCart },
    });
  };
}
