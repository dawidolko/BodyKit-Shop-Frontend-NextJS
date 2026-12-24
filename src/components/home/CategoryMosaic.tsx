/**
 * The eight groups of parts as a photo mosaic: one large tile, one wide, six small. The whole tile
 * is the link, and its name is always visible; the line under it appears on hover and on focus.
 */
import Link from 'next/link';
import { ArrowUpRightIcon } from '@/components/ui/Icon';
import { Picture } from '@/components/ui/Picture';
import type { Dictionary } from '@/i18n';
import { localePath, type Locale } from '@/i18n/config';
import { categories } from '@/lib/categories';
import { getProductsByCategory } from '@/lib/products';
import { cn, t } from '@/lib/utils';

export function CategoryMosaic({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <ul className="grid auto-rows-[44vw] grid-cols-2 gap-2 sm:auto-rows-[32vw] md:gap-3 lg:auto-rows-[clamp(13rem,18.5vw,18rem)] lg:grid-cols-4">
      {categories.map((category, index) => {
        const large = index === 0;
        const wide = index === 3;
        return (
          <li
            key={category.slug}
            className={cn(large && 'col-span-2 row-span-2', wide && 'col-span-2')}
          >
            <Link
              href={localePath(locale, `/categories/${category.slug}`)}
              className={cn('tile h-full', large && '[--band:13rem]')}
            >
              <Picture
                name={category.image}
                alt=""
                ratio={0}
                sizes={
                  large || wide
                    ? '(min-width: 1024px) 48vw, 100vw'
                    : '(min-width: 1024px) 24vw, 50vw'
                }
              />
              <span className={cn('tile-caption', !large && !wide && 'max-sm:pr-0')}>
                <span
                  className={cn(
                    'type-name block',
                    large
                      ? 'text-[1.625rem] lg:text-4xl'
                      : 'text-[1.0625rem] sm:text-lg lg:text-xl',
                  )}
                >
                  {t(category.name, locale)}
                </span>
                <span className="mt-0.5 block text-sm">
                  {dict.catalog.productCount(getProductsByCategory(category.slug).length)}
                </span>
              </span>
              <span className={cn('tile-text', !large && !wide && 'max-sm:hidden')}>
                <span className="line-clamp-2">{t(category.tagline, locale)}</span>
              </span>
              <span className={cn('arrow-circle', !large && !wide && 'max-sm:hidden')}>
                <ArrowUpRightIcon />
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
