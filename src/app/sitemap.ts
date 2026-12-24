/**
 * The sitemap: every indexed page in both languages with its hreflang pair. The shop is a static
 * export, so the build date is the closest thing to a real "last modified" date.
 */
import type { MetadataRoute } from 'next';
import { categories } from '@/lib/categories';
import { products } from '@/lib/products';
import { languageUrls } from '@/lib/seo';
import { absoluteLocaleUrl } from '@/lib/site';
import { locales, type Locale } from '@/i18n/config';

export const dynamic = 'force-static';

type RouteConfig = {
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'];
  priority: number;
};

const staticRoutes: RouteConfig[] = [
  { path: '/', changeFrequency: 'weekly', priority: 1 },
  { path: '/categories', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/packages', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/about', changeFrequency: 'yearly', priority: 0.5 },
  { path: '/help', changeFrequency: 'monthly', priority: 0.6 },
  { path: '/contact', changeFrequency: 'yearly', priority: 0.6 },
  { path: '/business', changeFrequency: 'monthly', priority: 0.6 },
  { path: '/terms', changeFrequency: 'yearly', priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const categoryRoutes: RouteConfig[] = categories.map((category) => ({
    path: `/categories/${category.slug}`,
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  const productRoutes: RouteConfig[] = products.map((product) => ({
    path: `/products/${product.slug}`,
    changeFrequency: 'weekly',
    priority: 0.7,
  }));

  const allRoutes = [...staticRoutes, ...categoryRoutes, ...productRoutes];

  return allRoutes.flatMap((route) =>
    locales.map((locale: Locale) => ({
      url: absoluteLocaleUrl(locale, route.path),
      lastModified,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
      alternates: {
        languages: languageUrls(route.path),
      },
    })),
  );
}
