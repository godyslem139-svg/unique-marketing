import { client } from '@/sanity/lib/client'
import { PAGE_QUERY } from '@/sanity/lib/queries'
import { BLOG_SLUG_ALIASES, canonicalizeHosts, publicBlogSlug } from '@/lib/seo'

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
