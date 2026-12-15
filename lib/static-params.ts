import { client } from '@/sanity/lib/client'
import { publicBlogSlug } from '@/lib/seo'

/**
 * Lists the Sanity pages to prerender at build time so their routes use ISR
 * (cached at the edge, refreshed in the background) instead of rendering
 * on every request. Pages added in Sanity later still render on first visit,
 * then get cached too.
 */

// Folders that already have their own route; the catch-all must not claim them.
const DEDICATED_ROUTES = new Set([
  'SEOCompanyEgypt', 'SEOCompanySaudiArabia', 'SEOCompanyUAE', 'SEOcompanyinRiyadh',
  'WebsiteDesignCompanyEgypt', 'WebsiteDesignCompanyUAE', 'seocompanyjeddah',
  'about', 'blog', 'case-studies', 'contact', 'media', 'portfolio', 'pricing', 'services', 'studio', 'en',
])

async function sanitySlugs(): Promise<string[]> {
  try {
    const slugs: (string | null)[] = await client.fetch(`*[_type == "flexiblePage" && defined(slug.current)].slug.current`)
    return slugs.filter((s): s is string => Boolean(s?.trim())).map((s) => s.trim().replace(/^\/+|\/+$/g, ''))
  } catch {
    return [] // Sanity down at build time: every page still renders on demand
  }
}

/** Params for app/(…)/blog/[slug]: the public slug of every blog post. */
export async function blogStaticParams(): Promise<{ slug: string }[]> {
  const slugs = (await sanitySlugs())
    .filter((s) => s.startsWith('blog/'))
    .map((s) => publicBlogSlug(s.slice('blog/'.length)))
    .filter((s) => s && !s.includes('/'))
  return [...new Set(slugs)].map((slug) => ({ slug }))
}

/** Params for app/(…)/[...slug]: every non-blog Sanity page without a dedicated route. */
export async function pageStaticParams(): Promise<{ slug: string[] }[]> {
  return (await sanitySlugs())
    .filter((s) => !s.startsWith('blog') && !DEDICATED_ROUTES.has(s.split('/')[0]))
    .map((s) => ({ slug: s.split('/') }))
}
