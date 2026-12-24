/* The 404 page. */
import type { Metadata } from 'next';
import Link from 'next/link';
import { Logo } from '@/components/brand/Logo';
import { Car } from '@/components/car/Car';
import { LinkButton } from '@/components/ui/Button';
import { categories } from '@/lib/categories';
import { getPaint } from '@/lib/configurator';
import { t } from '@/lib/utils';
import { getDictionary } from '@/i18n';
import { defaultLocale, localePath, localeTags } from '@/i18n/config';
import './globals.css';
import { themeInitScript } from '@/lib/theme';
import { CONTENT_SECURITY_POLICY } from '@/lib/csp';
import { fontVariables } from '@/lib/fonts';

/**
 * A global 404 rather than app/not-found.tsx, whose stylesheet and fonts would
 * also load on the root redirect page and hold up the redirect. There is no
 * locale param to read here, so it falls back to the default locale, and every
 * link points into that locale's routes.
 */
const dict = getDictionary(defaultLocale);

export const metadata: Metadata = {
  title: dict.notFound.title,
  description: dict.notFound.lead,
  robots: { index: false, follow: true },
  referrer: 'strict-origin-when-cross-origin',
};

export default function GlobalNotFound() {
  return (
    // Outside the [locale] segment nothing supplies a document shell, so this
    // page renders its own. Without it React would hydrate a fragment against
    // a full document and bail out with a mismatch.
    <html lang={localeTags[defaultLocale]} className={fontVariables}>
      <head>
        <meta httpEquiv="Content-Security-Policy" content={CONTENT_SECURITY_POLICY} />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        {/* No locale layout wraps this route, so it brings its own main landmark. */}
        <main id="main-content" className="container-page flex-1 py-10 sm:py-16">
          <Link href={localePath(defaultLocale, '/')} className="inline-block">
            <span className="sr-only">{dict.nav.home}</span>
            <Logo className="h-10 w-auto text-text-primary" decorative />
          </Link>
          {/* The nose of the car is still in the picture: it drove off the page. */}
          <div className="stage mt-8 overflow-hidden rounded-2xl border border-border-subtle pb-6 pt-14 sm:pb-10 sm:pt-20">
            <Car
              shape="coupe"
              paint={getPaint('red').hex}
              uid="lost"
              className="-ml-[58%] !w-[104%]"
            />
          </div>
          <h1 className="type-display-lg mt-8">{dict.notFound.title}</h1>
          <p className="mt-3 max-w-xl text-lg leading-relaxed text-text-secondary">
            {dict.notFound.lead}
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <LinkButton href={localePath(defaultLocale, '/')} size="lg">
              {dict.notFound.home}
            </LinkButton>
            <LinkButton href={localePath(defaultLocale, '/search')} size="lg" variant="secondary">
              {dict.notFound.search}
            </LinkButton>
          </div>
          <nav aria-labelledby="popular-heading" className="mt-12">
            <h2 id="popular-heading" className="text-lg">
              {dict.notFound.popular}
            </h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {categories.map((category) => (
                <li key={category.slug}>
                  <Link
                    href={localePath(defaultLocale, `/categories/${category.slug}`)}
                    className="chip pointer-coarse:min-h-11"
                  >
                    {t(category.name, defaultLocale)}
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
