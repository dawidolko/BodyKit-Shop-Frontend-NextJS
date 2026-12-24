/**
 * Metadata of one page: title with the shop name, canonical, hreflang for both languages with
 * x-default, and the social card. Each language is canonical to itself, because pointing both at
 * one address would keep the other language out of search results.
 */
import type { Metadata } from 'next';
import type { SeoText } from '@/content/seo';
import { defaultLocale, locales, localeTags, ogLocales, type Locale } from '@/i18n/config';
import { absoluteLocaleUrl, ogImage, site } from './site';

export const languageUrls = (path: string): Record<string, string> => ({
  ...Object.fromEntries(locales.map((code) => [localeTags[code], absoluteLocaleUrl(code, path)])),
  'x-default': absoluteLocaleUrl(defaultLocale, path),
});

export function pageMetadata({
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
  index?: boolean;
}): Metadata {
  const fullTitle = `${title} | ${site.name}`;
  const url = absoluteLocaleUrl(locale, path);

  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: url, languages: languageUrls(path) },
    openGraph: {
      type: 'website',
      locale: ogLocales[locale],
      alternateLocale: locales.filter((code) => code !== locale).map((code) => ogLocales[code]),
      siteName: site.name,
      title: fullTitle,
      description,
      url,
      images: [ogImage],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [ogImage.url],
    },
    robots: index
      ? { index: true, follow: true, googleBot: { index: true, 'max-image-preview': 'large' } }
      : { index: false, follow: true },
  };
}

export const seoFor = (text: SeoText, locale: Locale, path: string): Metadata =>
  pageMetadata({ locale, path, ...text[locale] });
