/**
 * Small helpers for paths, class names, translations, prices and dates. formatPrice takes grosz
 * and follows the locale, for example 74900 becomes "749,00 zł" or "PLN 749.00".
 */
import type { Locale } from '@/i18n/config';
import { localeTags } from '@/i18n/config';
import type { Dictionary } from '@/i18n/dictionaries/en';
import type { Localized, Product } from './types';

export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export function asset(path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${BASE_PATH}${normalized}`;
}

export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(' ');
}

export function t<T>(field: Localized<T>, locale: Locale): T {
  return field[locale];
}

const priceFormatters = new Map<Locale, Intl.NumberFormat>();

function priceFormatter(locale: Locale): Intl.NumberFormat {
  let formatter = priceFormatters.get(locale);
  if (!formatter) {
    formatter = new Intl.NumberFormat(localeTags[locale], {
      style: 'currency',
      currency: 'PLN',
      minimumFractionDigits: 2,
    });
    priceFormatters.set(locale, formatter);
  }
  return formatter;
}

export function formatPrice(grosze: number, locale: Locale): string {
  return priceFormatter(locale).format(grosze / 100);
}

export function priceToNumber(grosze: number): string {
  return (grosze / 100).toFixed(2);
}

export function getMinPriceLabel(product: Product, locale: Locale, dict: Dictionary): string {
  const prices = product.variants.map((variant) => product.price + variant.priceDelta);
  const min = Math.min(...prices);
  const hasRange = prices.some((price) => price !== min);
  const formatted = formatPrice(min, locale);
  return hasRange ? `${dict.product.from} ${formatted}` : formatted;
}

export function shippingLabel(days: number, dict: Dictionary): string {
  if (days <= 2) return dict.shipping.fast;
  if (days <= 7) return dict.shipping.days(days);
  return dict.shipping.leadTime(days);
}

export function formatDate(iso: string, locale: Locale): string {
  return new Date(iso).toLocaleDateString(localeTags[locale], {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}
