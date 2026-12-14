import { ogAlt, ogSize, renderOgImage } from '@/lib/og-image'
import { blogStaticParams } from '@/lib/static-params'

// The post sets its own openGraph (article dates), which drops the image
// inherited from the parent folder; this restores the same share image.
export const alt = ogAlt
export const size = ogSize
export const contentType = 'image/png'
// Prerender per post (same list as the page) so it is cached, not rendered per request
export const generateStaticParams = blogStaticParams

export default function Image() {
  return renderOgImage()
}
