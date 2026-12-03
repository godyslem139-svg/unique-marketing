/**
 * Sanity CDN images are served at full original size unless asked otherwise.
 * Add width / quality / auto-format params so browsers (and crawlers) get a
 * compressed WebP/AVIF at a sensible size. Non-Sanity URLs are returned as-is.
 */
export function optimizedImageUrl<T extends string | null | undefined>(url: T, width = 1200): T {
  if (!url || !url.includes("cdn.sanity.io/images/")) return url;
  try {
    const u = new URL(url);
    u.searchParams.set("w", String(width));
    u.searchParams.set("fit", "max");
    u.searchParams.set("q", "75");
    u.searchParams.set("auto", "format");
    return u.toString() as T;
  } catch {
    return url;
  }
}

/** Same as optimizedImageUrl, for <img src="…cdn.sanity.io…"> inside raw HTML. */
export function optimizeImagesInHtml(html: string, width = 1200): string {
  return html.replace(
    /(<img\b[^>]*?\ssrc=["'])(https:\/\/cdn\.sanity\.io\/images\/[^"']+)(["'])/gi,
    (_m, pre: string, src: string, post: string) =>
      pre + optimizedImageUrl(src.replace(/&amp;/g, "&"), width).replace(/&/g, "&amp;") + post
  );
}
