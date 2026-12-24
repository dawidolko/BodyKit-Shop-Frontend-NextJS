/**
 * Root layout. It renders no <html> or <body>: those belong to the locale segment, the only place
 * that knows the language and can put the right value in the lang attribute of the served page.
 * Every route below supplies its own document shell.
 */
import type { Metadata, Viewport } from 'next';
import { pageSeo } from '@/content/seo';
import { site } from '@/lib/site';
import { asset } from '@/lib/utils';
import { defaultLocale } from '@/i18n/config';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${pageSeo.home[defaultLocale].title} | ${site.name}`,
    template: `%s | ${site.name}`,
  },
  description: pageSeo.home[defaultLocale].description,
  applicationName: site.name,
  authors: [{ name: site.name }],
  generator: 'Next.js',
  icons: {
    icon: [
      { url: asset('/favicon.svg'), type: 'image/svg+xml' },
      { url: asset('/favicon-96.png'), sizes: '96x96', type: 'image/png' },
    ],
    apple: [{ url: asset('/apple-touch-icon.png'), sizes: '180x180' }],
  },
  manifest: asset('/site.webmanifest'),
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#0f1011' },
    { media: '(prefers-color-scheme: dark)', color: '#08090a' },
  ],
  colorScheme: 'light dark',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
