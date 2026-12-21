import { pageAlternates } from "@/lib/seo";
import MediaGallery from "@/components/MediaGallery";
import { fetchChannelVideos } from "@/lib/youtube";

export const revalidate = 3600;

export const metadata = {
  title: "Media & Video Hub | Unique Agency",
  description:
    "Watch exclusive YouTube Shorts, SEO strategies, and web development tutorials from Unique Agency.",
  alternates: pageAlternates("/media", "/en/media", "en"),
};

export default async function MediaPageEn() {
  const videos = await fetchChannelVideos();
  return <MediaGallery initialVideos={videos} />;
}
