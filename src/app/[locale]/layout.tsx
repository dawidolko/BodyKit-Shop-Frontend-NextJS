/**
 * Document shell of every page in one language. It lives in the locale segment and not in the
 * root layout, because only here is the language known, and setting `lang` in the browser would
 * leave crawlers and screen readers with the wrong one. The inline script sets the theme before
 * the first paint, so a dark page never flashes white.
 */
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import '../globals.css';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { ThemeSync } from '@/components/layout/ThemeToggle';
import { getDictionary } from '@/i18n';
import { isLocale, locales, localeTags } from '@/i18n/config';
import { CartProvider } from '@/lib/cart';
import { CONTENT_SECURITY_POLICY } from '@/lib/csp';
import { fontVariables } from '@/lib/fonts';
import { themeInitScript } from '@/lib/theme';

type LayoutParams = { locale: string };

export function generateStaticParams(): LayoutParams[] {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<LayoutParams>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return {
    keywords: [...getDictionary(locale).meta.keywords],
    referrer: 'strict-origin-when-cross-origin',
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<LayoutParams>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return (
    <html lang={localeTags[locale]} className={fontVariables}>
      <head>
        <meta httpEquiv="Content-Security-Policy" content={CONTENT_SECURITY_POLICY} />
        <script src="/a11y/a11y-panel.js" data-accent="#d3200c" defer></script>
        <script src="/pwa.js" defer></script>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <a href="#main-content" className="skip-link">
          {dict.nav.skipToContent}
        </a>
        <ThemeSync />
        <CartProvider>
          <Header locale={locale} />
          <main id="main-content" tabIndex={-1} className="flex-1">
            {children}
          </main>
          <Footer locale={locale} dict={dict} />
        </CartProvider>
      </body>
    </html>
  );
}
