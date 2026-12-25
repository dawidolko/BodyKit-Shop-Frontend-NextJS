/**
 * Facts about the shop used across pages and structured data, and the helpers that build absolute
 * addresses. The social card is 1200x630, the size Open Graph consumers expect.
 */
import type { Locale } from '@/i18n/config';
import { defaultLocale, localePath } from '@/i18n/config';

export const site = {
  name: 'BodyKit Shop',
  shortName: 'BodyKit',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://bodykit.dawidolko.pl',
  email: 'contact@bodykitshop.pl',
  phone: '+48 17 812 34 56',
  phoneHref: '+48178123456',
  address: {
    street: 'ul. Warsztatowa 12',
    postalCode: '35-001',
    city: 'Rzeszów',
    country: 'PL',
  },
  openingHours: 'Mo-Fr 08:00-17:00',
} as const;

export function absoluteUrl(path = '/'): string {
  const base = site.url.replace(/\/$/, '');
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${base}${normalized}`;
}

export function absoluteLocaleUrl(locale: Locale, path = '/'): string {
  return absoluteUrl(localePath(locale, path));
}

export function defaultCanonicalUrl(path = '/'): string {
  return absoluteLocaleUrl(defaultLocale, path);
}

export const ogImage = {
  url: absoluteUrl('/og-default.png'),
  width: 1200,
  height: 630,
  alt: 'The home page of BodyKit Shop: a red car with a body kit and the headline Tuning parts listed by model and year',
};
