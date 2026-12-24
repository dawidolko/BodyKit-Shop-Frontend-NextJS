'use client';

/*
 * Site header: one row of 64 px on every width.
 *
 * On a desktop "Parts" opens a wide menu with photos of the part types and the list of
 * cars. The menu is in the HTML from the start, only hidden, so its links can be
 * crawled. On a phone everything moves into a panel of full height.
 */
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Logo } from '@/components/brand/Logo';
import { IconButton } from '@/components/ui/Button';
import {
  AccessibilityIcon,
  CartIcon,
  ChevronDownIcon,
  MenuIcon,
  SearchIcon,
} from '@/components/ui/Icon';
import { Picture } from '@/components/ui/Picture';
import { useCart } from '@/lib/cart';
import { categories } from '@/lib/categories';
import { carName, cars } from '@/lib/configurator';
import { cn, t } from '@/lib/utils';
import { getDictionary } from '@/i18n';
import { localePath, type Locale } from '@/i18n/config';
import { LanguageSwitcher } from './LanguageSwitcher';
import { MobileMenu } from './MobileMenu';
import { SearchDialog } from './SearchDialog';
import { useScrolled } from './ScrollEdge';
import { openAccessibility } from './SharedWidgets';
import { ThemeToggle } from './ThemeToggle';

const entry =
  'relative flex h-16 items-center gap-1.5 whitespace-nowrap px-2.5 xl:px-3 text-[0.9375rem] font-semibold transition-colors ' +
  'cursor-pointer focus-visible:-outline-offset-4 ' +
  /* The active mark leans like the plate of the logo. */
  "after:absolute after:inset-x-3 after:bottom-0 after:h-[3px] after:-skew-x-[30deg] after:bg-accent after:content-['']";

export function Header({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const pathname = usePathname();
  const scrolled = useScrolled();
  const { itemCount, isHydrated } = useCart();
  const [partsOpen, setPartsOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const partsRef = useRef<HTMLButtonElement>(null);

  /*
   * Closes the menus on navigation. Done during render rather than in an effect:
   * this is React's recommended way to reset state when an input changes, and
   * it avoids an extra render pass.
   */
  const [lastPathname, setLastPathname] = useState(pathname);
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setPartsOpen(false);
    setMenuOpen(false);
    setSearchOpen(false);
  }

  useEffect(() => {
    if (!partsOpen) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== 'Escape') return;
      setPartsOpen(false);
      partsRef.current?.focus();
    }
    function onPointerDown(event: PointerEvent) {
      if (!headerRef.current?.contains(event.target as Node)) setPartsOpen(false);
    }
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [partsOpen]);

  const href = (path: string) => localePath(locale, path);
  const isActive = (path: string) => pathname.startsWith(href(path));
  const partsActive = isActive('/categories') || isActive('/products') || isActive('/cars');
  const entryState = (active: boolean) =>
    active
      ? 'text-text-primary after:opacity-100'
      : 'text-text-secondary hover:text-text-primary after:opacity-0';

  const links = [
    { path: '/configurator', label: dict.nav.configurator },
    { path: '/packages', label: dict.nav.packages },
    { path: '/guides', label: dict.nav.guides },
    { path: '/help', label: dict.nav.help },
  ];

  const count = isHydrated ? itemCount : 0;

  return (
    <header
      ref={headerRef}
      /* Leaving the header with the keyboard closes the wide menu behind it. */
      onBlur={(event) => {
        if (event.relatedTarget && !headerRef.current?.contains(event.relatedTarget as Node))
          setPartsOpen(false);
      }}
      className={cn(
        'sticky top-0 z-50 border-b bg-surface transition-[border-color,box-shadow]',
        scrolled || partsOpen ? 'border-border-subtle shadow-sm' : 'border-transparent',
      )}
    >
      <div className="container-page flex h-16 items-center gap-1 sm:gap-2">
        <Link
          href={href('/')}
          className="flex min-h-11 shrink-0 items-center focus-visible:outline-offset-4"
        >
          {/* The name is real text, not aria-label: the drawn wordmark would not match it
              (WCAG 2.5.3, axe label-content-name-mismatch). */}
          <span className="sr-only">{dict.nav.home}</span>
          <Logo className="h-8 w-auto text-text-primary min-[22.5rem]:h-9 sm:h-10" decorative />
        </Link>

        <nav aria-label={dict.nav.mainNav} className="ml-3 hidden lg:block xl:ml-6">
          <ul className="flex">
            <li>
              <button
                ref={partsRef}
                type="button"
                aria-expanded={partsOpen}
                aria-controls="parts-menu"
                onClick={() => setPartsOpen((open) => !open)}
                className={cn(entry, entryState(partsActive || partsOpen))}
              >
                {dict.nav.catalog}
                <ChevronDownIcon
                  className={cn('size-4 transition-transform', partsOpen && 'rotate-180')}
                />
              </button>
            </li>
            {links.map((link) => (
              <li key={link.path}>
                <Link
                  href={href(link.path)}
                  aria-current={
                    pathname === href(link.path) ? 'page' : isActive(link.path) ? 'true' : undefined
                  }
                  className={cn(entry, entryState(isActive(link.path)))}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="mr-1 hidden h-10 w-44 cursor-pointer items-center gap-2.5 rounded-md border border-border-default bg-surface px-3 text-left text-[0.9375rem] text-text-muted transition-colors hover:border-border-strong xl:flex"
          >
            <SearchIcon className="size-4.5 shrink-0" />
            {dict.search.short}
          </button>
          <IconButton
            label={dict.nav.search}
            onClick={() => setSearchOpen(true)}
            className="xl:hidden"
          >
            <SearchIcon className="size-5" />
          </IconButton>
          <IconButton
            label={dict.nav.accessibility}
            onClick={openAccessibility}
            data-open-accessibility=""
            className="max-lg:hidden"
          >
            <AccessibilityIcon className="size-5" />
          </IconButton>
          <ThemeToggle locale={locale} className="max-lg:hidden" />
          <LanguageSwitcher locale={locale} className="mx-1 hidden sm:flex" />

          <Link
            href={href('/cart')}
            className="btn min-h-10 bg-accent px-3 text-sm text-text-on-brand hover:bg-accent-hover pointer-coarse:min-h-11 sm:px-4"
          >
            <span className="sr-only">
              {count > 0 ? dict.nav.cartCount(count) : dict.nav.cartEmpty}
            </span>
            <CartIcon className="size-5" />
            <span aria-hidden="true" className="hidden sm:inline lg:hidden xl:inline">
              {dict.nav.cart}
            </span>
            {count > 0 && (
              <span
                aria-hidden="true"
                className="min-w-5 rounded-sm bg-white px-1 text-center text-[0.8125rem] font-bold leading-5 text-brand-700"
              >
                {count > 99 ? '99+' : count}
              </span>
            )}
          </Link>

          <IconButton
            label={dict.nav.openMenu}
            aria-expanded={menuOpen}
            aria-haspopup="dialog"
            onClick={() => setMenuOpen(true)}
            className="lg:hidden"
          >
            <MenuIcon className="size-6" />
          </IconButton>
        </div>
      </div>

      <div
        id="parts-menu"
        hidden={!partsOpen}
        className="absolute inset-x-0 top-full border-t border-border-subtle bg-surface shadow-lg"
      >
        <div className="container-page grid grid-cols-[minmax(0,1fr)] max-h-[calc(100dvh-5rem)] gap-x-10 overflow-y-auto py-6 lg:grid-cols-[minmax(0,1fr)_15rem]">
          <div>
            <p className="text-sm font-semibold text-text-muted">{dict.nav.categoriesLabel}</p>
            <ul className="mt-2 grid grid-cols-2 gap-x-2 gap-y-1 xl:grid-cols-3">
              {categories.map((category) => (
                <li key={category.slug}>
                  <Link
                    href={href(`/categories/${category.slug}`)}
                    className="group flex items-center gap-3.5 rounded-md p-2 transition-colors hover:bg-bg-subtle focus-visible:-outline-offset-2"
                  >
                    <Picture
                      name={category.image}
                      alt=""
                      ratio={4 / 3}
                      sizes="5.5rem"
                      className="w-22 shrink-0 rounded-sm bg-bg-muted"
                    />
                    <span className="min-w-0">
                      <span className="block text-[0.9375rem] font-semibold leading-snug text-text-primary group-hover:text-text-brand">
                        {t(category.name, locale)}
                      </span>
                      <span className="mt-0.5 block text-sm leading-snug text-text-muted">
                        {t(category.tagline, locale)}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
              <li className="flex items-center p-2">
                <Link href={href('/categories')} className="link text-[0.9375rem]">
                  {dict.nav.allParts}
                </Link>
              </li>
            </ul>
          </div>

          <div className="border-l border-border-subtle pl-8">
            <p className="text-sm font-semibold text-text-muted">{dict.nav.carsLabel}</p>
            <ul className="mt-2">
              {cars.map((car) => (
                <li key={car.slug}>
                  <Link
                    href={href(`/cars/${car.slug}`)}
                    className="-ml-2 flex min-h-9 items-center rounded-sm px-2 text-[0.9375rem] text-text-secondary transition-colors hover:bg-bg-subtle hover:text-text-primary focus-visible:-outline-offset-2"
                  >
                    {carName(car, locale)}
                  </Link>
                </li>
              ))}
              <li className="mt-1.5">
                <Link href={href('/cars')} className="link text-[0.9375rem]">
                  {dict.nav.allCars}
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <MobileMenu locale={locale} open={menuOpen} onClose={() => setMenuOpen(false)} />
      <SearchDialog locale={locale} open={searchOpen} onClose={() => setSearchOpen(false)} />
    </header>
  );
}
