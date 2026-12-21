/**
 * Trim a flexiblePage document to the language the current route renders.
 *
 * PAGE_QUERY pulls every section with `...`, so each section carries both htmlAr and
 * htmlEn — the whole article body twice. DynamicPageClient is a client component, so
 * whatever it receives is serialized into the page payload sent to the browser, even
 * the half it will never render on this route. Dropping the unreachable half halves
 * the body bytes in that payload without changing what is displayed.
 *
 * The renderer falls back to the other language when the preferred body is empty, so
 * a body is only dropped when the one that would be used is actually present.
 */
export function forLanguage<T>(page: T, lang: 'ar' | 'en'): T {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const sections = (page as any)?.sections
  if (!Array.isArray(sections)) return page

  const trimmed = sections.map((section) => {
    if (!section || (typeof section.htmlAr !== 'string' && typeof section.htmlEn !== 'string')) return section
    const ar = typeof section.htmlAr === 'string' ? stripPastedScripts(section.htmlAr) : ''
    const en = typeof section.htmlEn === 'string' ? stripPastedScripts(section.htmlEn) : ''
    if (lang === 'ar') return ar.trim() ? { ...section, htmlAr: ar, htmlEn: undefined } : { ...section, htmlAr: ar, htmlEn: en }
    return en.trim() ? { ...section, htmlAr: undefined, htmlEn: en } : { ...section, htmlAr: ar, htmlEn: en }
  })

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return { ...(page as any), sections: trimmed } as T
}

// Some Sanity bodies are whole standalone pages pasted in: they bring the Tailwind CDN,
// inline widgets and their own JSON-LD. A <script> pasted into a CMS field is executable
// code running on the site, so all of them are dropped here, before the document reaches
// the client component (and so before it is serialized into the page payload), except the
// one allowlisted CDN below. JSON-LD data stays unless it claims to be the page's Article,
// which the route emits itself.
const ARTICLE_SCHEMA_TYPE = /"@type"\s*:\s*"(?:BlogPosting|Article|NewsArticle)"/i

// The one external script allowed through: it is what styles a pasted section if it
// appears in the body. In practice it never does today - those bodies carry it inside
// the pasted <head>, which sanitizeEmbeddedHtml strips - so this is a guard, not a load.
const ALLOWED_SCRIPT_SRC = /^https:\/\/cdn\.tailwindcss\.com\//i

export function stripPastedScripts(html: string): string {
  return html
    .replace(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi, (block: string, attrs: string, body: string) => {
      const src = /src=["']([^"']+)["']/i.exec(attrs)?.[1] ?? ''
      if (src) return ALLOWED_SCRIPT_SRC.test(src) ? block : ''
      if (/type=["']application\/ld\+json["']/i.test(attrs)) {
        return ARTICLE_SCHEMA_TYPE.test(body) ? '' : block
      }
      return ''
    })
    .replace(/<script\b[^>]*\/>/gi, '')
    .replace(/\son[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '')
}
