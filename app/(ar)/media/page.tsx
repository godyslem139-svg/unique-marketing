import { pageAlternates } from "@/lib/seo";
import MediaGallery from "@/components/MediaGallery";
import { STATIC_VIDEOS } from "@/lib/media-videos";

// The list is baked in, so this page never makes a network call while it is
// built: titles and descriptions are in the HTML crawlers get. The gallery asks
// /api/youtube for the live list in the browser and replaces it when it can.
export const revalidate = 3600;

export const metadata = {
  // Without this the root layout's homepage url leaks into og:url
  openGraph: { url: "https://www.uniquee-ws.com/media" },
  title: "مكتبة الميديا والفيديوهات | Unique Agency",
  description: "شاهد أحدث الفيديوهات القصيرة والنصائح التقنية في السيو وتطوير المواقع من وكالة Unique.",
  alternates: pageAlternates("/media", "/en/media", "ar"),
};

export default function MediaPageAr() {
  return <MediaGallery initialVideos={STATIC_VIDEOS} />;
}
