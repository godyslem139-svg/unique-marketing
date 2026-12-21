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
    const ar = typeof section.htmlAr === 'string' ? section.htmlAr : ''
    const en = typeof section.htmlEn === 'string' ? section.htmlEn : ''
    if (lang === 'ar') return ar.trim() ? { ...section, htmlEn: undefined } : section
    return en.trim() ? { ...section, htmlAr: undefined } : section
  })

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return { ...(page as any), sections: trimmed } as T
}
