/** Visible publish / last-updated dates for a blog post, as machine-readable <time> elements. */
export default function PostDates({
  published,
  updated,
  lang,
}: {
  published?: string
  updated?: string
  lang: 'ar' | 'en'
}) {
  if (!published) return null
  const locale = lang === 'ar' ? 'ar-EG' : 'en-US'
  const fmt = (iso: string) =>
    new Date(iso).toLocaleDateString(locale, { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'Africa/Cairo' })
  // Only show "updated" when it falls on a later day than publishing
  const showUpdated = updated && fmt(updated) !== fmt(published)

  return (
    <div className="text-sm text-gray-400 mb-6 flex flex-wrap gap-x-2 text-start">
      <span>
        {lang === 'ar' ? 'نُشر في ' : 'Published '}
        <time dateTime={published}>{fmt(published)}</time>
      </span>
      {showUpdated && (
        <>
          <span aria-hidden="true">·</span>
          <span>
            {lang === 'ar' ? 'آخر تحديث ' : 'Updated '}
            <time dateTime={updated}>{fmt(updated!)}</time>
          </span>
        </>
      )}
    </div>
  )
}
