/**
 * Site header: the black strip, which scrolls away, and the bar, which stays.
 *
 * "Parts" and "By car" open a panel under the bar on click, on a short hover and from the
 * keyboard. Escape, a click outside, leaving the panel or moving to another page closes it. Once
 * a car is chosen its name replaces "By car", so the visitor always sees what the lists are
 * filtered by. Under 1100 px the same links live in a full-height menu.
 *
 * `display: contents` lets the bar stick to the viewport while the strip and the bar stay in one
 * banner landmark. Panels and menu reset during render when the path changes, which saves an
 * effect and a second pass.
 */
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Logo } from '@/components/brand/Logo';
import { NavSupportMenu } from '@/components/support/NavSupport';
import {
  CarIcon,
  CartIcon,
  ChevronDownIcon,
  CloseIcon,
  MenuIcon,
  SearchIcon,
  UserIcon,
} from '@/components/ui/Icon';
import { getDictionary } from '@/i18n';
import { localePath, type Locale } from '@/i18n/config';
import { useCart } from '@/lib/cart';
import { carLabel, carQuery } from '@/lib/cars';
import { categories } from '@/lib/categories';
import { useMyCar } from '@/lib/my-car';
import { site } from '@/lib/site';
import { cn, t } from '@/lib/utils';
import { CarsPanel, PartsPanel } from './MegaMenu';
import { TopStrip } from './TopStrip';

type Panel = 'parts' | 'cars';

const navItem =
  'relative inline-flex h-full items-center gap-1.5 px-3 text-[0.9375rem] font-medium ' +
  'text-text-primary focus-visible:-outline-offset-4 after:absolute after:inset-x-3 ' +
  'after:bottom-0 after:h-[3px] after:origin-left after:scale-x-0 after:bg-accent-mark ' +
  "after:transition-transform after:duration-300 after:ease-out-quint after:content-[''] " +
  'hover:after:scale-x-100';
const navItemActive = 'after:scale-x-100';
const iconButton =
  'inline-flex size-11 shrink-0 items-center justify-center rounded-md text-text-primary ' +
  'transition-colors hover:bg-bg-muted';

export function Header({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const pathname = usePathname();
  const { itemCount, isHydrated } = useCart();
  const car = useMyCar();
  const [panel, setPanel] = useState<Panel | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const openedByHover = useRef(false);

  const [lastPathname, setLastPathname] = useState(pathname);
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setMenuOpen(false);
    setPanel(null);
  }

  useEffect(() => {
    if (!panel && !menuOpen) return undefined;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== 'Escape') return;
      if (menuOpen) menuButtonRef.current?.focus();
      if (panel) document.getElementById(`nav-${panel}`)?.focus();
      setMenuOpen(false);
      setPanel(null);
    }
    function onPointerDown(event: PointerEvent) {
      if (!barRef.current?.contains(event.target as Node)) setPanel(null);
    }
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [panel, menuOpen]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  useEffect(() => () => clearTimeout(timer.current), []);

  const href = (path: string) => localePath(locale, path);
  const isActive = (path: string) => pathname.startsWith(href(path));
  const cartLabel =
    isHydrated && itemCount > 0 ? dict.nav.cartCount(itemCount) : dict.nav.cartEmpty;

  const links = [
    { href: '/packages', label: dict.nav.sets },
    { href: '/help', label: dict.nav.guide },
    { href: '/business', label: dict.nav.workshops },
    { href: '/contact', label: dict.nav.contact },
  ];

  function hover(next: Panel | null) {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    clearTimeout(timer.current);
    timer.current = setTimeout(
      () => {
        openedByHover.current = next !== null;
        setPanel(next);
      },
      next ? 120 : 220,
    );
  }

  function toggle(next: Panel) {
    clearTimeout(timer.current);
    if (panel === next && openedByHover.current) {
      openedByHover.current = false;
      return;
    }
    openedByHover.current = false;
    setPanel(panel === next ? null : next);
  }

  const panelButton = (name: Panel, label: React.ReactNode, active: boolean) => (
    <button
      id={`nav-${name}`}
      type="button"
      onClick={() => toggle(name)}
      onPointerEnter={() => hover(name)}
      aria-expanded={panel === name}
      aria-controls={`panel-${name}`}
      className={cn(navItem, (active || panel === name) && navItemActive)}
    >
      {label}
      <ChevronDownIcon
        className={cn('size-4 shrink-0 transition-transform', panel === name && 'rotate-180')}
      />
    </button>
  );

  return (
    <header className="contents">
      <TopStrip locale={locale} />

      <div
        ref={barRef}
        onPointerLeave={() => hover(null)}
        onBlur={(event) => {
          if (event.relatedTarget && !barRef.current?.contains(event.relatedTarget as Node)) {
            setPanel(null);
          }
        }}
        className="sticky top-0 z-50 border-b border-border-subtle bg-surface"
      >
        <div className="container-page flex h-(--bar-height) items-center">
          <Link href={href('/')} className="mr-auto shrink-0 nav:mr-8">
            <span className="sr-only">{dict.nav.home}</span>
            <Logo decorative className="h-5 w-auto text-text-primary nav:h-6" />
          </Link>

          <nav
            aria-label={dict.nav.mainNav}
            className="mr-auto hidden h-full items-stretch nav:flex"
          >
            {panelButton('parts', dict.nav.parts, isActive('/categories') || isActive('/products'))}
            {panelButton(
              'cars',
              car ? (
                <>
                  <CarIcon className="size-5 shrink-0 text-accent-fg" />
                  <span className="sr-only">{dict.finder.yourCar}: </span>
                  <span className="max-w-36 truncate">{car.model ?? car.make}</span>
                </>
              ) : (
                dict.nav.byCar
              ),
              false,
            )}
            {links.map((link) => (
              <Link
                key={link.href}
                href={href(link.href)}
                onPointerEnter={() => hover(null)}
                aria-current={isActive(link.href) ? 'page' : undefined}
                className={cn(navItem, isActive(link.href) && navItemActive)}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <Link href={href('/search')} aria-label={dict.nav.search} className={iconButton}>
            <SearchIcon className="size-5.5" />
          </Link>
          <Link
            href={href('/account')}
            aria-label={dict.nav.account}
            className={cn(iconButton, 'max-sm:hidden')}
          >
            <UserIcon className="size-5.5" />
          </Link>
          <Link href={href('/cart')} className={cn(iconButton, 'relative')}>
            <span className="sr-only">{cartLabel}</span>
            <CartIcon className="size-5.5" />
            {isHydrated && itemCount > 0 && (
              <span
                aria-hidden="true"
                className="absolute right-0 top-0.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1 text-xs font-bold tabular-nums text-on-accent"
              >
                {itemCount > 99 ? '99+' : itemCount}
              </span>
            )}
          </Link>
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? dict.nav.closeMenu : dict.nav.openMenu}
            className={cn(iconButton, '-mr-2.5 nav:hidden')}
          >
            {menuOpen ? <CloseIcon className="size-6" /> : <MenuIcon className="size-6" />}
          </button>
        </div>

        <div
          id="panel-parts"
          hidden={panel !== 'parts'}
          onPointerEnter={() => clearTimeout(timer.current)}
          className="absolute inset-x-0 top-full border-b border-border-subtle bg-surface shadow-panel"
        >
          <PartsPanel locale={locale} dict={dict} onNavigate={() => setPanel(null)} />
        </div>
        <div
          id="panel-cars"
          hidden={panel !== 'cars'}
          onPointerEnter={() => clearTimeout(timer.current)}
          className="absolute inset-x-0 top-full border-b border-border-subtle bg-surface shadow-panel"
        >
          <CarsPanel locale={locale} dict={dict} car={car} onNavigate={() => setPanel(null)} />
        </div>

        {menuOpen && (
          <div
            id="mobile-menu"
            className="absolute inset-x-0 top-full h-[calc(100dvh-var(--bar-height))] overflow-y-auto bg-surface nav:hidden"
          >
            <nav aria-label={dict.nav.mobileNav} className="container-page pb-28 pt-4">
              {car && (
                <Link
                  href={`${href('/categories')}?${carQuery(car)}`}
                  onClick={() => setMenuOpen(false)}
                  className="mb-2 flex min-h-12 items-center gap-3 font-semibold"
                >
                  <CarIcon className="size-6 text-accent-fg" />
                  {dict.finder.showing(carLabel(car))}
                </Link>
              )}
              <ul>
                {[
                  { href: '/categories', label: dict.nav.allParts },
                  ...links,
                  { href: '/about', label: dict.nav.about },
                ].map((link) => (
                  <li key={link.href} className="border-b border-border-subtle">
                    <Link
                      href={href(link.href)}
                      aria-current={isActive(link.href) ? 'page' : undefined}
                      onClick={() => setMenuOpen(false)}
                      className="type-name flex min-h-14 items-center text-xl"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <h2 className="mt-8 text-sm text-text-muted">{dict.nav.categoriesLabel}</h2>
              <ul className="mt-1 grid grid-cols-2 gap-x-4">
                {categories.map((category) => (
                  <li key={category.slug}>
                    <Link
                      href={href(`/categories/${category.slug}`)}
                      className="flex min-h-11 items-center leading-tight text-text-primary"
                    >
                      {t(category.name, locale)}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-x-6 border-t border-border-subtle pt-3">
                <Link href={href('/account')} className="link flex min-h-11 items-center">
                  {dict.nav.account}
                </Link>
                <a href={`tel:${site.phoneHref}`} className="link flex min-h-11 items-center">
                  {site.phone}
                </a>
              </div>
              <NavSupportMenu text={dict.support} />
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
