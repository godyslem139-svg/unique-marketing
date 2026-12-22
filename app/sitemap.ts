import { MetadataRoute } from 'next';
import { createClient } from '@sanity/client';
import { SITE_URL, publicBlogSlug, ARABIC_ONLY_PAGES } from '@/lib/seo';
import { CASE_STUDIES } from '@/lib/case-studies';
import { CODE_ONLY_PAGES } from '@/lib/code-routes';

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'ff1dwnu5',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2026-10-12',
  useCdn: true,
});

// The sitemap used to be cached and refreshed on a timer, and in practice it fell
// behind: on 21 Dec 2026 it listed 105 URLs while the site served over 200, with
// 110 published blog URLs missing. Build it from Sanity on every request instead,
// so a post or page enters the sitemap as soon as it is live. A sitemap request is
// rare and costs one query.
export const dynamic = 'force-dynamic';

type Entry = MetadataRoute.Sitemap[number];

// Routes that exist in code rather than in Sanity.
const STATIC_PATHS = ['', '/contact', '/portfolio', '/pricing', '/blog', '/about', '/media'];
const SERVICE_PATHS = [
  'services/seo', 'services/backlinks', 'services/wordpress-nextjs',
  'services/e-commerce', 'services/android', 'services/content-writing',
  'services/social-media',
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries = new Map<string, Entry>();

  // Google ignores priority/changefreq, so entries only carry lastmod when it is a
  // real edit date from the document that produced the page.
  const add = (path: string, hasEnglish = true, lastModified?: Date) => {
    const ar = `${SITE_URL}${path}`;
    const en = `${SITE_URL}${path === '' ? '/en' : `/en${path}`}`;
    const alternates = hasEnglish ? { languages: { ar, en, 'x-default': ar } } : undefined;

    const put = (url: string) => {
      const next: Entry = {
        url,
        ...(lastModified ? { lastModified } : {}),
        ...(alternates ? { alternates } : {}),
      };
      const current = entries.get(url);
      // A real edit date wins over the same URL added earlier without one
      if (!current || (!current.lastModified && next.lastModified)) entries.set(url, next);
    };

    put(ar);
    if (hasEnglish) put(en);
  };

  STATIC_PATHS.forEach((path) => add(path));
  SERVICE_PATHS.forEach((path) => add(`/${path}`));
  add('/case-studies');
  CASE_STUDIES.forEach(({ slug }) => add(`/case-studies/${slug}`));
  // Code-only city pages, with an English twin at /en/<slug>
  CODE_ONLY_PAGES.forEach((slug) => add(`/${slug}`));
  // Arabic-only pages with their own route and no Sanity document
  ARABIC_ONLY_PAGES.forEach((slug) => add(`/${slug}`, false));

  // Every Sanity page, blog posts and standalone pages alike, with the document's
  // own updated timestamp as lastmod.
  try {
    const docs = await client.fetch<{ slug?: string; updatedAt?: string }[]>(
      `*[_type == "flexiblePage" && defined(slug.current)]{"slug": slug.current, "updatedAt": _updatedAt}`
    );

    for (const doc of docs ?? []) {
      const slug = (doc.slug ?? '').trim().replace(/^\/+|\/+$/g, '');
      if (!slug) continue;
      const lastModified = doc.updatedAt ? new Date(doc.updatedAt) : undefined;

      if (slug === 'blog' || slug.startsWith('blog/')) {
        const rawSlug = slug.replace(/^blog\//, '');
        if (!rawSlug) continue;
        // Sitemap URLs must be percent-encoded (Arabic slugs)
        const encodedSlug = publicBlogSlug(rawSlug).split('/').map(encodeURIComponent).join('/');
        add(`/blog/${encodedSlug}`, true, lastModified);
        continue;
      }

      // Service pages are code routes; the Sanity twin does not reflect the page
      if (SERVICE_PATHS.includes(slug)) continue;

      const encodedPath = slug.split('/').map(encodeURIComponent).join('/');
      add(`/${encodedPath}`, !ARABIC_ONLY_PAGES.has(slug), lastModified);
    }
  } catch (error) {
    console.error('Error fetching Sanity pages for sitemap:', error);
  }

  return [...entries.values()];
}
