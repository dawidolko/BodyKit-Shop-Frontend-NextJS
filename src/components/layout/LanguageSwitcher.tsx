/**
 * Language switch made of real links, so the other language can be crawled and works without
 * JavaScript. Each link keeps the visitor on the same page and swaps only the locale segment.
 */
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { getDictionary } from '@/i18n';
import { locales, localeNames, switchLocaleInPath, type Locale } from '@/i18n/config';
import { cn } from '@/lib/utils';

export function LanguageSwitcher({ locale, className }: { locale: Locale; className?: string }) {
  const dict = getDictionary(locale);
  const pathname = usePathname();

  return (
    <ul className={cn('flex items-center', className)} aria-label={dict.language.label}>
      {locales.map((code) => {
        const isActive = code === locale;
        return (
          <li key={code}>
            <Link
              href={switchLocaleInPath(pathname, code)}
              hrefLang={code}
              aria-current={isActive ? 'true' : undefined}
              aria-label={
                isActive
                  ? undefined
                  : `${code.toUpperCase()}: ${dict.language.switchTo(localeNames[code])}`
              }
              className={cn(
                'flex h-9 items-center px-2 text-[0.8125rem] font-semibold uppercase transition-colors focus-visible:-outline-offset-2',
                isActive ? 'text-white' : 'text-text-muted hover:text-white',
              )}
            >
              {code}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
