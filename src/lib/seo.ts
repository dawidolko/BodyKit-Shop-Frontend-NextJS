/*
 * Metadata of a page in one call: unique title and description, canonical address,
 * both languages with x-default, and a social picture made from the page itself.
 */
import type { Metadata } from 'next';
import { locales, localeTags, ogLocales, defaultLocale, type Locale } from '@/i18n/config';
import { absoluteLocaleUrl, absoluteUrl, site } from './site';

/** File name of the social picture of a route: /cars/toyota-gr86 is cars-toyota-gr86. */
export function ogName(path: string): string {
  return path.replace(/^\/|\/$/g, '').replaceAll('/', '-') || 'home';
}

export function pageMeta({
  locale,
  path,
  title,
  description,
  index = true,
}: {
  locale: Locale;
  path: string;
  title: string;
  description: string;
  /** False for pages that only make sense to one visitor, such as the cart. */
  index?: boolean;
}): Metadata {
  const url = absoluteLocaleUrl(locale, path);
  const image = {
    url: absoluteUrl(index ? `/og/${locale}/${ogName(path)}.jpg` : `/og/${locale}/home.jpg`),
    width: 1200,
    height: 630,
    alt: title,
  };

  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: url,
      languages: {
        ...Object.fromEntries(
          locales.map((code) => [localeTags[code], absoluteLocaleUrl(code, path)]),
        ),
        'x-default': absoluteLocaleUrl(defaultLocale, path),
      },
    },
    openGraph: {
      type: 'website',
      siteName: site.name,
      locale: ogLocales[locale],
      alternateLocale: locales.filter((code) => code !== locale).map((code) => ogLocales[code]),
      title,
      description,
      url,
      images: [image],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image.url] },
    robots: index
      ? { index: true, follow: true, googleBot: { index: true, 'max-image-preview': 'large' } }
      : { index: false, follow: true },
  };
}

/** Keeps a title under the length search results show, dropping the shop name when needed. */
export function withShopName(title: string): string {
  const full = `${title} | ${site.shortName}`;
  return full.length < 60 ? full : title;
}

/** Whole sentences that fit a search description, at most 154 characters. */
export function shortDescription(...texts: string[]): string {
  let result = '';
  for (const sentence of texts.join(' ').match(/[^.!?]+(?:[.!?](?=\d)[^.!?]*)*[.!?]+(\s|$)/g) ??
    texts) {
    if ((result + sentence).trim().length > 154) break;
    result += sentence;
  }
  if (result.trim()) return result.trim();
  return `${texts[0]!.slice(0, 150).replace(/[\s,;:]+\S*$/, '')}…`;
}

export function faqSchema(items: readonly { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };
}
