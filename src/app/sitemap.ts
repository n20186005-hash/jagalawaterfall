import type { MetadataRoute } from 'next';
import { routing } from '@/i18n/routing';
import { HREFLANG_CODES, PUBLIC_PATHS, absoluteUrl, hreflangLanguages } from '@/lib/seo';

// Update when content changes materially.
const reviewed = new Set(['', '/parking', '/winter', '/summer', '/hiking-trails', '/safety', '/jagala-river']);
const LAST_MODIFIED = new Date('2026-10-23');

export default function sitemap(): MetadataRoute.Sitemap {
  return [...PUBLIC_PATHS, '/harju-route-map'].flatMap((path) =>
    routing.locales.map((locale) => ({
      url: absoluteUrl(locale, path),
      ...(path === '/harju-route-map' ? {} : { lastModified: reviewed.has(path) ? new Date('2026-12-17') : LAST_MODIFIED }),
      changeFrequency: path === '' ? ('weekly' as const) : ('yearly' as const),
      priority: path === '' ? 1 : 0.4,
      alternates: {
        languages: path === '/harju-route-map' ? hreflangLanguages(path) : Object.fromEntries(
          routing.locales.map((l) => [HREFLANG_CODES[l] ?? l, absoluteUrl(l, path)])
        ),
      },
    }))
  );
}
