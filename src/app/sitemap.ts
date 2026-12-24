/* sitemap.xml: every indexed page in both languages, with its own date of change. */
import type { MetadataRoute } from 'next';
import { defaultLocale, locales, localeTags } from '@/i18n/config';
import { routes } from '@/lib/routes';
import { absoluteLocaleUrl } from '@/lib/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.flatMap(({ path, updated }) =>
    locales.map((locale) => ({
      url: absoluteLocaleUrl(locale, path),
      lastModified: updated,
      alternates: {
        languages: {
          ...Object.fromEntries(
            locales.map((code) => [localeTags[code], absoluteLocaleUrl(code, path)]),
          ),
          'x-default': absoluteLocaleUrl(defaultLocale, path),
        },
      },
    })),
  );
}
