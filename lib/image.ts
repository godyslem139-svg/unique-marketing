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

/**
 * Same as sanityImgProps, for <img src="…cdn.sanity.io…"> inside raw HTML pasted in Sanity:
 * compressed src + srcset/sizes, width/height when missing, and loading="lazy"
 * on every image except the first one when `eagerFirst` is set.
 */
export function optimizeImagesInHtml(html: string, { width = 1200, eagerFirst = false } = {}): string {
  let seen = 0
  return html.replace(/<img\b[^>]*>/gi, (tag) => {
    const first = seen++ === 0
    const srcMatch = tag.match(/\ssrc=(["'])(https:\/\/cdn\.sanity\.io\/images\/[^"']+)\1/i)
    const has = (attr: string) => new RegExp(`\\s${attr}=`, "i").test(tag)
    const extra: string[] = []
    let out = tag

    if (srcMatch) {
      const props = sanityImgProps(srcMatch[2].replace(/&amp;/g, "&"), {
        maxWidth: width,
        sizes: "(max-width: 1100px) 100vw, 1000px",
      })
      const esc = (v: string) => v.replace(/&/g, "&amp;")
      out = out.replace(srcMatch[0], ` src="${esc(props.src)}"`)
      if (props.srcSet && !has("srcset")) extra.push(`srcset="${esc(props.srcSet)}"`, `sizes="${props.sizes}"`)
      if (props.width && !has("width") && !has("height")) extra.push(`width="${props.width}"`, `height="${props.height}"`)
    }
    if (!has("loading")) extra.push(`loading="${eagerFirst && first ? "eager" : "lazy"}"`)
    if (!has("decoding")) extra.push(`decoding="async"`)
    if (!extra.length) return out
    return out.replace(/\s*\/?>$/, (end) => ` ${extra.join(" ")}${end.trim() === "/>" ? " />" : ">"}`)
  })
}

/** Original pixel size, read from a Sanity asset URL (…/<hash>-1024x558.png). */
export function sanityImageDimensions(url: string | null | undefined): { width: number; height: number } | null {
  const m = url?.match(/cdn\.sanity\.io\/images\/[^?#]*-(\d+)x(\d+)\.[a-z0-9]+/i)
  return m ? { width: Number(m[1]), height: Number(m[2]) } : null
}

export type SanityImgProps = {
  src: string
  srcSet?: string
  sizes?: string
  width?: number
  height?: number
  loading: "eager" | "lazy"
  decoding: "async"
  fetchPriority?: "high"
}

const SRCSET_WIDTHS = [480, 800, 1200, 1600]

/**
 * <img> attributes for a Sanity image: compressed src, responsive srcSet,
 * width/height (prevents layout shift) and lazy loading below the fold.
 * Non-Sanity URLs only get loading/decoding.
 */
export function sanityImgProps(
  url: string,
  { maxWidth = 1200, sizes = "100vw", priority = false }: { maxWidth?: number; sizes?: string; priority?: boolean } = {}
): SanityImgProps {
  const dims = sanityImageDimensions(url)
  const loading = priority ? ("eager" as const) : ("lazy" as const)
  const base = { loading, decoding: "async" as const, ...(priority ? { fetchPriority: "high" as const } : {}) }
  if (!dims) return { src: optimizedImageUrl(url, maxWidth), ...base }

  const cap = Math.min(maxWidth, dims.width)
  const widths = [...new Set([...SRCSET_WIDTHS.filter((w) => w < cap), cap])]
  return {
    src: optimizedImageUrl(url, cap),
    srcSet: widths.map((w) => `${optimizedImageUrl(url, w)} ${w}w`).join(", "),
    sizes,
    width: cap,
    height: Math.round((dims.height * cap) / dims.width),
    ...base,
  }
}
