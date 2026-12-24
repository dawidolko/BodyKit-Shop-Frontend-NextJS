/* Part types as photo tiles with the name underneath, where it never fights the photo. */
import Link from 'next/link';
import { Picture } from '@/components/ui/Picture';
import { categories } from '@/lib/categories';
import { getProductsByCategory } from '@/lib/products';
import { t } from '@/lib/utils';
import type { Dictionary } from '@/i18n';
import { localePath, type Locale } from '@/i18n/config';

export function CategoryGrid({
  locale,
  dict,
  headingLevel = 3,
  detailed = false,
}: {
  locale: Locale;
  dict: Dictionary;
  headingLevel?: 2 | 3;
  detailed?: boolean;
}) {
  const Heading = `h${headingLevel}` as 'h2' | 'h3';
  return (
    <ul className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
      {categories.map((category) => (
        <li key={category.slug}>
          <article className="sheet group relative h-full overflow-hidden transition-shadow hover:shadow-md">
            <Picture
              name={category.image}
              alt=""
              ratio={3 / 2}
              sizes="(min-width: 1024px) 20rem, 50vw"
              className="w-full bg-bg-muted"
            />
            <div className="p-3 sm:p-4">
              <Heading className="text-[0.9375rem] leading-snug sm:text-[1.0625rem]">
                <Link
                  href={localePath(locale, `/categories/${category.slug}`)}
                  className="after:absolute after:inset-0 after:content-[''] group-hover:text-text-brand"
                >
                  {t(category.name, locale)}
                </Link>
              </Heading>
              {detailed && (
                <p className="mt-1 text-sm leading-snug text-text-secondary">
                  {t(category.tagline, locale)}
                </p>
              )}
              <p className="mt-1 text-sm text-text-muted">
                {dict.catalog.productCount(getProductsByCategory(category.slug).length)}
              </p>
            </div>
          </article>
        </li>
      ))}
    </ul>
  );
}
