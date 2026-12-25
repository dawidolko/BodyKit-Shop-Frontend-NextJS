/**
 * Footer in black, in both themes: who this is, the four lists of links, and the support block with
 * the install button.
 */
import Link from 'next/link';
import { Logo } from '@/components/brand/Logo';
import SupportLinks from '@/components/support/SupportLinks';
import type { Dictionary } from '@/i18n';
import { localePath, type Locale } from '@/i18n/config';
import { categories } from '@/lib/categories';
import { site } from '@/lib/site';
import { t } from '@/lib/utils';

const linkClass =
  'inline-flex min-h-8 items-center text-text-secondary underline-offset-4 transition-colors hover:text-white hover:underline';

export function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const { columns, links } = dict.footer;

  const lists = [
    {
      title: dict.nav.categoriesLabel,
      links: categories.map((category) => ({
        href: `/categories/${category.slug}`,
        label: t(category.name, locale),
      })),
    },
    {
      title: columns.shop,
      links: [
        { href: '/categories', label: links.allCategories },
        { href: '/packages', label: links.packages },
        { href: '/search', label: links.search },
        { href: '/account', label: links.account },
      ],
    },
    {
      title: columns.help,
      links: [
        { href: '/help', label: dict.nav.guide },
        { href: '/contact', label: links.contact },
        { href: '/terms', label: links.terms },
      ],
    },
    {
      title: columns.company,
      links: [
        { href: '/about', label: links.about },
        { href: '/business', label: links.business },
        { href: '/style-guide', label: links.styleGuide },
      ],
    },
  ];

  return (
    <footer className="ink twill">
      <div className="container-page pb-8 pt-11 lg:pt-14">
        <div className="grid gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.9fr)]">
          <div>
            <Logo className="h-7 w-auto text-white" />
            <p className="mt-5 max-w-[38ch] text-text-secondary">{dict.footer.tagline}</p>
            <address className="mt-5 flex flex-col text-text-secondary not-italic">
              <a href={`tel:${site.phoneHref}`} className={`w-fit ${linkClass}`}>
                {site.phone}
              </a>
              <a href={`mailto:${site.email}`} className={`w-fit ${linkClass}`}>
                {site.email}
              </a>
            </address>
            <div className="mt-8">
              <SupportLinks text={dict.support} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4">
            {lists.map((list) => (
              <nav key={list.title} aria-label={list.title}>
                <h2 className="font-semibold text-white">{list.title}</h2>
                <ul className="mt-3 flex flex-col">
                  {list.links.map((link) => (
                    <li key={link.href}>
                      <Link href={localePath(locale, link.href)} className={linkClass}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="mt-10 border-t border-border-subtle pt-5 flex flex-wrap justify-between gap-x-8 gap-y-1 text-sm text-text-muted">
          <p>{dict.footer.copyright(new Date().getFullYear())}</p>
          <p>{dict.footer.credits}</p>
        </div>
      </div>
    </footer>
  );
}
