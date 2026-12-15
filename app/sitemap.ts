import { MetadataRoute } from 'next';
import { createClient } from '@sanity/client';
import { SITE_URL, publicBlogSlug, ARABIC_ONLY_PAGES } from '@/lib/seo';
import { CASE_STUDIES } from '@/lib/case-studies';

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'ff1dwnu5',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2026-10-12',
  useCdn: true,
});

// Refresh every 10 minutes so new Sanity posts appear without a redeploy.
export const revalidate = 600;

// Google ignores priority/changefreq, and a build-time lastmod on every URL
// teaches it to distrust lastmod, so pages only carry lastmod when it is a
// real edit date (blog posts from Sanity).
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const sitemapEntries: MetadataRoute.Sitemap = [];

  const addLocalizedEntries = (path: string, hasEnglish = true, lastModified?: Date) => {
    const ar = `${SITE_URL}${path}`;
    const en = `${SITE_URL}${path === '' ? '/en' : `/en${path}`}`;
    const alternates = hasEnglish
      ? { languages: { ar, en, 'x-default': ar } }
      : undefined;

    sitemapEntries.push({ url: ar, ...(lastModified ? { lastModified } : {}), ...(alternates ? { alternates } : {}) });
    if (hasEnglish) {
      sitemapEntries.push({ url: en, ...(lastModified ? { lastModified } : {}), alternates });
    }
  };

  // 1. الصفحات الرئيسية الثابتة
  ['', '/contact', '/portfolio', '/pricing', '/blog', '/about', '/media'].forEach((path) =>
    addLocalizedEntries(path)
  );

  // 2. صفحات السيو الجغرافية
  const geoSlugs = [
    'SEOCompanySaudiArabia', 'seocompanyjeddah', 'SEOcompanyinRiyadh',
    'SEOCompanyUAE', 'SEOCompanySharjah', 'SEOCompanyDubai',
    'SEOCompanyKuwait', 'SEOCompanyEgypt', 'SEOCompanyAlexandria',
    'SEOCompanyCairo', 'WebsiteDesignCompanySaudiArabia',
    'WebsiteDesignCompanyRiyadh', 'WebsiteDesignCompanyJeddah',
    'WebsiteDesignCompanyKuwait', 'WebsiteDesignCompanyUAE',
    'WebsiteDesignCompanySharjah', 'WebsiteDesignCompanyDubai',
    'WebsiteDesignCompanyEgypt', 'WebsiteDesignCompanyAlexandria',
    'WebsiteDesignCompanyCairo',
  ];

  // Pages that exist only in Arabic (no /en version)

  geoSlugs.forEach((slug) => addLocalizedEntries(`/${slug}`, !ARABIC_ONLY_PAGES.has(slug)));

  // 3. صفحات الخدمات
  [
    'services/seo', 'services/backlinks', 'services/wordpress-nextjs',
    'services/e-commerce', 'services/android', 'services/content-writing',
    'services/social-media',
  ].forEach((service) => addLocalizedEntries(`/${service}`));

  // دراسات الحالة
  addLocalizedEntries('/case-studies');
  CASE_STUDIES.forEach(({ slug }) => addLocalizedEntries(`/case-studies/${slug}`));

  // 4. المقالات من Sanity (flexiblePage بمسار blog/)
  try {
    const posts = await client.fetch(`*[_type == "flexiblePage" && slug.current match "blog*"] {
      "currentSlug": slug.current,
      _updatedAt
    }`);

    if (posts && Array.isArray(posts)) {
      posts.forEach((post: { currentSlug?: string; _updatedAt: string }) => {
        if (!post.currentSlug) return;
        const rawSlug = post.currentSlug.startsWith('blog/')
          ? post.currentSlug.replace('blog/', '')
          : post.currentSlug;
        if (!rawSlug) return;

        // Sitemap URLs must be percent-encoded (Arabic slugs)
        const encodedSlug = publicBlogSlug(rawSlug).split('/').map(encodeURIComponent).join('/');
        addLocalizedEntries(`/blog/${encodedSlug}`, true, post._updatedAt ? new Date(post._updatedAt) : undefined);
      });
    }
  } catch (error) {
    console.error('Error fetching blog posts for sitemap:', error);
  }

  return sitemapEntries;
}
