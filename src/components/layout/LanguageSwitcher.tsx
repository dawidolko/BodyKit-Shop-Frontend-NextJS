'use client';

/*
 * Links to the same page in the other language.
 *
 * They are plain links, so the alternate language is crawlable and works without
 * scripts, and the whole document is loaded anew with the right lang attribute. The
 * query travels along, which keeps a set in the configurator or a search phrase.
 */
import { usePathname } from 'next/navigation';
import { getDictionary } from '@/i18n';
import { locales, localeNames, switchLocaleInPath, type Locale } from '@/i18n/config';
import { asset, cn } from '@/lib/utils';

export function LanguageSwitcher({ locale, className }: { locale: Locale; className?: string }) {
  const dict = getDictionary(locale);
  const pathname = usePathname();

  return (
    <ul
      aria-label={dict.language.label}
      className={cn('flex items-center rounded-md border border-border-subtle p-0.5', className)}
    >
      {locales.map((code) => (
        <li key={code}>
          <a
            href={asset(switchLocaleInPath(pathname, code))}
            hrefLang={code}
            lang={code}
            aria-current={code === locale ? 'true' : undefined}
            // The accessible name starts with the visible code (WCAG 2.5.3).
            aria-label={`${code.toUpperCase()}: ${localeNames[code]}`}
            onClick={(event) => {
              event.currentTarget.search = window.location.search;
            }}
            className={cn(
              'flex h-8 min-w-9 items-center justify-center rounded-sm px-2 text-sm font-semibold uppercase transition-colors pointer-coarse:h-11 pointer-coarse:min-w-11',
              code === locale
                ? 'bg-bg-muted text-text-primary'
                : 'text-text-muted hover:text-text-primary',
            )}
          >
            {code}
          </a>
        </li>
      ))}
    </ul>
  );
}
