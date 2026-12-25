/**
 * The eight groups of parts as a row of links above a list. The group the visitor is in is marked,
 * and on a phone the row scrolls sideways.
 */
import Link from 'next/link';
import type { Dictionary } from '@/i18n';
import { localePath, type Locale } from '@/i18n/config';
import { categories } from '@/lib/categories';
import { t } from '@/lib/utils';

export function GroupLinks({
  locale,
  dict,
  current,
}: {
  locale: Locale;
  dict: Dictionary;
  current?: string;
}) {
  return (
    <nav aria-label={dict.nav.groupsLabel} className="container-page pb-5">
      <ul className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 py-1 md:mx-0 md:flex-wrap md:px-0">
        {categories.map((category) => (
          <li key={category.slug} className="shrink-0">
            <Link
              href={localePath(locale, `/categories/${category.slug}`)}
              aria-current={category.slug === current ? 'page' : undefined}
              className="chip"
            >
              {t(category.name, locale)}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
