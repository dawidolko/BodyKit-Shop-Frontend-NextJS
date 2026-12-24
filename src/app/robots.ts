/*
 * robots.txt. Nothing is blocked: pages that should stay out of search results say so with
 * a noindex tag, and a crawler has to be able to open a page to read that tag.
 */
import type { MetadataRoute } from 'next';
import { absoluteUrl } from '@/lib/site';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: absoluteUrl('/sitemap.xml'),
  };
}
