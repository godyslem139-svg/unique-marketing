import { client } from '@/sanity/lib/client'
import { SITE_URL, publicBlogSlug } from '@/lib/seo'

type FeedPost = {
  slug?: string
  pageTitle?: { ar?: string; en?: string }
  seo?: { metaTitle?: { ar?: string; en?: string }; metaDescription?: { ar?: string; en?: string } }
  _createdAt?: string
  _updatedAt?: string
}

const FEED_QUERY = `*[_type == "flexiblePage" && slug.current match "blog*"] | order(_createdAt desc)[0...50]{
  "slug": slug.current, pageTitle, seo, _createdAt, _updatedAt
}`

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/** RSS 2.0 feed of the blog in one language (linked from every page's <head>). */
export async function blogFeed(lang: 'ar' | 'en'): Promise<Response> {
  const posts: FeedPost[] = await client.fetch(FEED_QUERY).catch(() => [])
  const prefix = lang === 'en' ? '/en' : ''
  const feedUrl = `${SITE_URL}${prefix}/feed.xml`
  const other = lang === 'en' ? 'ar' : 'en'

  const items = posts
    .filter((p) => p.slug?.startsWith('blog/'))
    .map((p) => {
      const slug = publicBlogSlug(p.slug!.slice('blog/'.length))
      const url = `${SITE_URL}${prefix}/blog/${slug.split('/').map(encodeURIComponent).join('/')}`
      const title =
        p.seo?.metaTitle?.[lang] || p.pageTitle?.[lang] || p.pageTitle?.[other] || slug
      const description = p.seo?.metaDescription?.[lang] || p.seo?.metaDescription?.[other] || ''
      return `    <item>
      <title>${esc(title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      ${description ? `<description>${esc(description)}</description>` : ''}
      ${p._createdAt ? `<pubDate>${new Date(p._createdAt).toUTCString()}</pubDate>` : ''}
    </item>`
    })

  const lastBuild = posts.map((p) => p._updatedAt || p._createdAt).filter(Boolean).sort().pop()
  const channelTitle = lang === 'en' ? 'UNIQUE Digital Agency Blog' : 'مدونة UNIQUE Digital Agency'
  const channelDesc =
    lang === 'en'
      ? 'SEO, web design and digital marketing articles from UNIQUE Digital Agency.'
      : 'مقالات السيو وتصميم المواقع والتسويق الرقمي من UNIQUE Digital Agency.'

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(channelTitle)}</title>
    <link>${SITE_URL}${prefix}/blog</link>
    <description>${esc(channelDesc)}</description>
    <language>${lang}</language>
    <atom:link href="${feedUrl}" rel="self" type="application/rss+xml" />
    ${lastBuild ? `<lastBuildDate>${new Date(lastBuild).toUTCString()}</lastBuildDate>` : ''}
${items.join('\n')}
  </channel>
</rss>
`
  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, s-maxage=600, stale-while-revalidate=86400',
    },
  })
}
