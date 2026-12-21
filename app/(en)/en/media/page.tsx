import { pageAlternates } from "@/lib/seo";
import MediaGallery from "@/components/MediaGallery";
import { STATIC_VIDEOS } from "@/lib/media-videos";

// Baked-in list: no network call during the build, and the titles and
// descriptions are in the server HTML. The gallery refreshes it in the browser.
export const revalidate = 3600;

export const metadata = {
  title: "Media & Video Hub | Unique Agency",
  description:
    "Watch exclusive YouTube Shorts, SEO strategies, and web development tutorials from Unique Agency.",
  alternates: pageAlternates("/media", "/en/media", "en"),
};

export default function MediaPageEn() {
  return <MediaGallery initialVideos={STATIC_VIDEOS} />;
}
