import { client } from '@/sanity/lib/client'
import { PAGE_QUERY } from '@/sanity/lib/queries'
import { BLOG_SLUG_ALIASES, SITE_URL, canonicalizeHosts, publicBlogSlug } from '@/lib/seo'

// Some posts carry their own Article/BlogPosting JSON-LD inside raw HTML pasted into Sanity.
const HAS_ARTICLE_SCHEMA = /\\?"@type\\?"\s*:\s*\\?"(?:BlogPosting|Article|NewsArticle)\\?"/

/**
 * BlogPosting JSON-LD for a post, linked to the site-wide Organization node.
 * Returns null when the post already embeds its own Article markup.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function blogPostingJsonLd(page: any, path: string, lang: 'ar' | 'en', imageUrl?: string | null) {
  // Only markup that survives sanitizeEmbeddedHtml (body content, no <head>) reaches the page.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const renderedHtml = (page?.sections ?? []).flatMap((s: any) => [s?.htmlAr, s?.htmlEn])
    .filter((h: unknown): h is string => typeof h === 'string')
    .map((h: string) => (h.match(/<body[^>]*>([\s\S]*?)<\/body>/i)?.[1] ?? h).replace(/<head[^>]*>[\s\S]*?<\/head>/gi, ''))
    .join('\n')
  if (HAS_ARTICLE_SCHEMA.test(renderedHtml)) return null
  const url = `${SITE_URL}${path}`
  const headline =
    (lang === 'en'
      ? page?.seo?.metaTitle?.en || page?.pageTitle?.en
      : page?.seo?.metaTitle?.ar || page?.pageTitle?.ar) ||
    page?.pageTitle?.ar ||
    page?.pageTitle?.en
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${url}#article`,
    headline: headline ? String(headline).slice(0, 110) : undefined,
    description:
      (lang === 'en' ? page?.seo?.metaDescription?.en : page?.seo?.metaDescription?.ar) || undefined,
    inLanguage: lang,
    url,
    mainEntityOfPage: url,
    image: imageUrl || `${SITE_URL}/logo.webp`,
    datePublished: page?._createdAt,
    dateModified: page?._updatedAt || page?._createdAt,
    author: { '@id': `${SITE_URL}/#organization` },
    publisher: { '@id': `${SITE_URL}/#organization` },
  }
}

/** Fetches a blog post by its public slug, falling back to a known malformed Sanity slug. */
export async function fetchBlogPost(rawSlug: string) {
  const slug = rawSlug.replace(/^blog\//, '')
  const page = await client.fetch(PAGE_QUERY, { slug: `blog/${slug}` })
  const stored = BLOG_SLUG_ALIASES[slug]
  if (page || !stored) return canonicalizeHosts(page)
  return canonicalizeHosts(await client.fetch(PAGE_QUERY, { slug: `blog/${stored}` }))
}

/** The short public slug when `rawSlug` is a malformed stored slug that should redirect, else null. */
export function aliasRedirectSlug(rawSlug: string): string | null {
  const slug = rawSlug.replace(/^blog\//, '')
  const pub = publicBlogSlug(slug)
  return pub !== slug ? pub : null
}
