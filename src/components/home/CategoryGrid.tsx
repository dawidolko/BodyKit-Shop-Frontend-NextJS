/**
 * The eight groups of parts, all on one screen: a photo and, under it, the name, what the group is
 * for and how many parts it holds. On a phone the line about the group is left out, so two cards
 * fit next to each other.
 */
import Link from 'next/link';
import { Picture } from '@/components/ui/Picture';
import type { Dictionary } from '@/i18n';
import { localePath, type Locale } from '@/i18n/config';
import { categories } from '@/lib/categories';
import { getProductsByCategory } from '@/lib/products';
import { t } from '@/lib/utils';

export function CategoryGrid({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <ul className="grid grid-cols-2 gap-x-3 gap-y-6 md:gap-x-5 md:gap-y-8 lg:grid-cols-4">
      {categories.map((category) => (
        <li key={category.slug}>
          <Link
            href={localePath(locale, `/categories/${category.slug}`)}
            className="group-card block rounded-lg"
          >
            <Picture
              name={category.image}
              alt=""
              ratio={1.6}
              sizes="(min-width: 1024px) 20rem, 46vw"
              className="photo rounded-lg"
            />
            <span className="mt-3 flex items-baseline justify-between gap-x-3">
              <span className="name type-name text-[1.0625rem] lg:text-lg">
                {t(category.name, locale)}
              </span>
              <span className="type-data shrink-0 text-sm text-text-muted max-sm:hidden">
                {dict.catalog.productCount(getProductsByCategory(category.slug).length)}
              </span>
            </span>
            <span className="mt-0.5 line-clamp-2 text-[0.9375rem] leading-snug text-text-secondary max-sm:hidden">
              {t(category.tagline, locale)}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
