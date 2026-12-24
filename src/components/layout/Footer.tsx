/* Site footer: every section of the site, the support links and who made it. */
import Link from 'next/link';
import { Logo } from '@/components/brand/Logo';
import SupportLinks from '@/components/support/SupportLinks';
import { guides } from '@/content/guides';
import { categories } from '@/lib/categories';
import { carName, cars } from '@/lib/configurator';
import { site } from '@/lib/site';
import { t } from '@/lib/utils';
import type { Dictionary } from '@/i18n';
import { localePath, type Locale } from '@/i18n/config';

export function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const { columns, links } = dict.footer;
  const groups = [
    {
      title: columns.parts,
      links: [
        ...categories.map((item) => ({
          href: `/categories/${item.slug}`,
          label: t(item.name, locale),
        })),
        { href: '/categories', label: links.allCategories },
      ],
    },
    {
      title: links.cars,
      links: cars.map((car) => ({ href: `/cars/${car.slug}`, label: carName(car, locale) })),
    },
    {
      title: columns.read,
      links: guides.map((guide) => ({
        href: `/guides/${guide.slug}`,
        label: t(guide.title, locale),
      })),
    },
    {
      title: columns.project,
      links: [
        { href: '/configurator', label: dict.nav.configurator },
        { href: '/packages', label: links.packages },
        { href: '/help', label: links.help },
        { href: '/about', label: links.about },
        { href: '/contact', label: links.contact },
        { href: '/business', label: links.business },
        { href: '/account', label: links.account },
        { href: '/terms', label: links.terms },
        { href: '/style-guide', label: links.styleGuide },
      ],
    },
  ];

  return (
    <footer className="livery mt-16 sm:mt-24">
      <div aria-hidden="true" className="stripes h-1.5" />
      <div className="container-page grid grid-cols-2 gap-x-5 gap-y-9 py-10 sm:gap-x-8 sm:py-12 lg:grid-cols-[1fr_1fr_1.5fr_1fr]">
        {groups.map((group) => (
          <nav
            key={group.title}
            aria-label={group.title}
            className={
              group.title === columns.read ? 'max-sm:order-1 max-sm:col-span-2' : undefined
            }
          >
            <h2 className="text-base">{group.title}</h2>
            <ul className="mt-2.5">
              {group.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={localePath(locale, link.href)}
                    className="inline-flex min-h-8 items-center py-1 text-[0.9375rem] leading-snug text-text-secondary hover:text-sky hover:underline pointer-coarse:min-h-11"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="container-page">
        <div className="grid items-start gap-8 border-t border-border-subtle py-8 lg:grid-cols-[1fr_auto]">
          <div>
            <Logo className="h-10 w-auto text-text-primary" />
            <p className="mt-3 max-w-lg text-[0.9375rem] leading-relaxed text-text-secondary">
              {dict.footer.tagline}
            </p>
          </div>
          <SupportLinks text={dict.support} />
        </div>
        <div className="flex flex-wrap justify-between gap-x-8 gap-y-2 border-t border-border-subtle py-5 text-sm text-text-muted">
          <p>
            {dict.footer.copyright(new Date().getFullYear())}{' '}
            <a href={site.repository} className="ml-3 underline underline-offset-2 hover:text-sky">
              {dict.about.authorCode}
            </a>
          </p>
          <p>{dict.footer.demoNote}</p>
        </div>
      </div>
    </footer>
  );
}
