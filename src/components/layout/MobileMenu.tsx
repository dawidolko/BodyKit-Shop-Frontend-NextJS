'use client';

/* Phone menu: a panel of full height with grouped, large rows. */
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AccessibilityIcon, ChevronRightIcon } from '@/components/ui/Icon';
import { Dialog } from '@/components/ui/Dialog';
import { Picture } from '@/components/ui/Picture';
import { NavSupportMenu } from '@/components/support/NavSupport';
import { categories } from '@/lib/categories';
import { cars } from '@/lib/configurator';
import { cn, t } from '@/lib/utils';
import { getDictionary } from '@/i18n';
import { localePath, type Locale } from '@/i18n/config';
import { LanguageSwitcher } from './LanguageSwitcher';
import { openAccessibility } from './SharedWidgets';
import { ThemeToggle } from './ThemeToggle';

export function MobileMenu({
  locale,
  open,
  onClose,
}: {
  locale: Locale;
  open: boolean;
  onClose: () => void;
}) {
  const dict = getDictionary(locale);
  const pathname = usePathname();
  const href = (path: string) => localePath(locale, path);

  const main = [
    { path: '/configurator', label: dict.nav.configurator, note: dict.nav.configuratorNote },
    { path: '/packages', label: dict.nav.packages, note: dict.nav.packagesNote },
    { path: '/guides', label: dict.nav.guides, note: dict.nav.guidesNote },
  ];
  const more = [
    { path: '/help', label: dict.nav.help },
    { path: '/about', label: dict.nav.about },
    { path: '/contact', label: dict.nav.contact },
    { path: '/account', label: dict.nav.account },
  ];
  const heading = 'px-4 pb-1 pt-6 text-sm font-semibold text-text-muted sm:px-5';
  const current = (path: string) => (pathname === href(path) ? ('page' as const) : undefined);

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={dict.nav.menu}
      closeLabel={dict.nav.closeMenu}
      kind="panel"
    >
      <nav aria-label={dict.nav.mobileNav} className="pb-8">
        <ul className="pt-2">
          {main.map((link) => (
            <li key={link.path}>
              <Link
                href={href(link.path)}
                aria-current={current(link.path)}
                className="flex min-h-16 items-center gap-3 px-4 py-2.5 hover:bg-bg-subtle focus-visible:-outline-offset-2 sm:px-5"
              >
                <span className="flex-1">
                  <span
                    className={cn(
                      'block text-lg font-bold leading-tight',
                      current(link.path) ? 'text-text-brand' : 'text-text-primary',
                    )}
                  >
                    {link.label}
                  </span>
                  <span className="mt-0.5 block text-sm leading-snug text-text-muted">
                    {link.note}
                  </span>
                </span>
                <ChevronRightIcon className="size-5 shrink-0 text-text-muted" />
              </Link>
            </li>
          ))}
        </ul>

        <p className={heading}>{dict.nav.categoriesLabel}</p>
        <ul>
          {categories.map((category) => (
            <li key={category.slug}>
              <Link
                href={href(`/categories/${category.slug}`)}
                aria-current={current(`/categories/${category.slug}`)}
                className="flex min-h-14 items-center gap-3.5 px-4 py-1.5 text-base font-medium text-text-primary hover:bg-bg-subtle focus-visible:-outline-offset-2 sm:px-5"
              >
                <Picture
                  name={category.image}
                  alt=""
                  ratio={4 / 3}
                  sizes="4rem"
                  className="w-16 shrink-0 rounded-sm bg-bg-muted"
                />
                {t(category.name, locale)}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href={href('/categories')}
              className="flex min-h-12 items-center px-4 text-base font-semibold text-text-brand focus-visible:-outline-offset-2 sm:px-5"
            >
              {dict.nav.allParts}
            </Link>
          </li>
        </ul>

        <p className={heading}>{dict.nav.carsLabel}</p>
        <ul className="grid grid-cols-2 gap-2 px-4 pt-1 sm:px-5">
          {cars.map((car) => (
            <li key={car.slug}>
              <Link
                href={href(`/cars/${car.slug}`)}
                className="flex min-h-14 flex-col justify-center rounded-md border border-border-subtle px-3 leading-tight text-text-primary hover:border-border-strong"
              >
                <span className="text-sm text-text-muted">{car.make}</span>
                <span className="font-semibold">{car.model[locale]}</span>
              </Link>
            </li>
          ))}
        </ul>

        <p className={heading}>{dict.nav.more}</p>
        <ul>
          {more.map((link) => (
            <li key={link.path}>
              <Link
                href={href(link.path)}
                aria-current={current(link.path)}
                className="flex min-h-12 items-center px-4 text-base font-medium text-text-primary hover:bg-bg-subtle focus-visible:-outline-offset-2 sm:px-5"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <p className={heading}>{dict.nav.preferences}</p>
        <div className="flex items-center gap-2 px-4 pt-1 sm:px-5">
          <LanguageSwitcher locale={locale} />
          <ThemeToggle locale={locale} className="border border-border-subtle" />
        </div>
        <button
          type="button"
          onClick={() => {
            onClose();
            openAccessibility();
          }}
          className="mt-1 flex min-h-12 w-full cursor-pointer items-center gap-3 px-4 text-base font-medium text-text-primary hover:bg-bg-subtle focus-visible:-outline-offset-2 sm:px-5"
        >
          <AccessibilityIcon className="size-5 text-text-muted" />
          {dict.nav.accessibility}
        </button>

        <div className="px-4 pt-5 sm:px-5">
          <NavSupportMenu text={dict.support} />
        </div>
      </nav>
    </Dialog>
  );
}
