/**
 * The 404 page. A global one, because app/not-found.tsx would load its stylesheet and fonts on the
 * root redirect page too. No locale is known here, so it uses the default one and renders its own
 * document shell and main landmark.
 */
import type { Metadata } from 'next';
import Link from 'next/link';
import { Logo } from '@/components/brand/Logo';
import { LinkButton } from '@/components/ui/Button';
import { Picture } from '@/components/ui/Picture';
import { getDictionary } from '@/i18n';
import { defaultLocale, localePath, localeTags } from '@/i18n/config';
import { themeInitScript } from '@/lib/theme';
import { categories } from '@/lib/categories';
import { CONTENT_SECURITY_POLICY } from '@/lib/csp';
import { fontVariables } from '@/lib/fonts';
import { site } from '@/lib/site';
import { t } from '@/lib/utils';
import './globals.css';

const dict = getDictionary(defaultLocale);

export const metadata: Metadata = {
  title: `${dict.notFound.title} | ${site.name}`,
  description: dict.notFound.lead,
  robots: { index: false, follow: true },
  referrer: 'strict-origin-when-cross-origin',
};

export default function GlobalNotFound() {
  return (
    <html lang={localeTags[defaultLocale]} className={fontVariables}>
      <head>
        <meta httpEquiv="Content-Security-Policy" content={CONTENT_SECURITY_POLICY} />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <header className="border-b border-border-subtle bg-surface">
          <div className="container-page flex h-(--bar-height) items-center">
            <Link href={localePath(defaultLocale, '/')}>
              <span className="sr-only">{dict.nav.home}</span>
              <Logo decorative className="h-6 w-auto" />
            </Link>
          </div>
        </header>
        <main id="main-content" className="container-page section">
          <h1 className="type-word max-w-[16ch]">{dict.notFound.title}</h1>
          <p className="mt-5 max-w-[52ch] text-(length:--text-lead) text-text-secondary">
            {dict.notFound.lead}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <LinkButton href={localePath(defaultLocale, '/')} arrow>
              {dict.notFound.home}
            </LinkButton>
            <LinkButton href={localePath(defaultLocale, '/search')} variant="secondary">
              {dict.notFound.search}
            </LinkButton>
          </div>
          <nav aria-labelledby="popular-heading" className="mt-16">
            <h2 id="popular-heading" className="type-name mb-5 text-xl">
              {dict.notFound.popular}
            </h2>
            <ul className="grid grid-cols-2 gap-2 md:gap-3 lg:grid-cols-4">
              {categories.map((category) => (
                <li key={category.slug}>
                  <Link
                    href={localePath(defaultLocale, `/categories/${category.slug}`)}
                    className="tile aspect-[16/10] [--band:5.5rem]"
                  >
                    <Picture
                      name={category.image}
                      alt=""
                      ratio={0}
                      sizes="(min-width: 1024px) 24vw, 46vw"
                    />
                    <span className="type-name absolute inset-x-4 bottom-3.5 text-lg leading-tight">
                      {t(category.name, defaultLocale)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </main>
      </body>
    </html>
  );
}
