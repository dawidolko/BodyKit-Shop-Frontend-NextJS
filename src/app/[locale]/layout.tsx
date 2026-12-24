/* Document shell of one language: head, header, page, footer. */
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import '../globals.css';
import { ThemeSync } from '@/components/layout/ThemeToggle';
import { Header } from '@/components/layout/Header';
import { SharedWidgets } from '@/components/layout/SharedWidgets';
import { ToastProvider } from '@/components/ui/Toast';
import { Footer } from '@/components/layout/Footer';
import { CartProvider } from '@/lib/cart';
import { fontVariables } from '@/lib/fonts';
import { themeInitScript } from '@/lib/theme';
import { pageMeta } from '@/lib/seo';
import { CONTENT_SECURITY_POLICY } from '@/lib/csp';
import { getDictionary } from '@/i18n';
import { isLocale, locales, localeTags, type Locale } from '@/i18n/config';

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
  const dict = getDictionary(locale);

  return {
    ...pageMeta({
      locale,
      path: '/',
      title: dict.meta.siteTitle,
      description: dict.meta.siteDescription,
    }),
    referrer: 'strict-origin-when-cross-origin',
  };
}

/**
 * Locale segment layout. Everything user-facing lives under /<locale>/, so
 * this is where the dictionary is resolved and handed down to the chrome.
 */
export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<LayoutParams>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const typedLocale: Locale = locale;
  const dict = getDictionary(typedLocale);

  return (
    // The document shell lives here rather than in the root layout: this is the
    // only place that knows the active locale, so it is the only place that can
    // put the right value into lang on the served HTML. Setting it client-side
    // would leave crawlers and assistive technology reading the wrong language.
    <html lang={localeTags[typedLocale]} className={fontVariables}>
      <head>
        <meta httpEquiv="Content-Security-Policy" content={CONTENT_SECURITY_POLICY} />
        <script src="/pwa.js" defer></script>
        {/* Applies the theme before first paint. Without it the page would
            flash a light background before React adds the .dark class. */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <ThemeSync />
        <a href="#main-content" className="skip-link">
          {dict.nav.skipToContent}
        </a>
        <CartProvider>
          <ToastProvider>
            <Header locale={typedLocale} />
            <main id="main-content" tabIndex={-1} className="flex-1">
              {children}
            </main>
            <Footer locale={typedLocale} dict={dict} />
          </ToastProvider>
        </CartProvider>
        <SharedWidgets />
      </body>
    </html>
  );
}
