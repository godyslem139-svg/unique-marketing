import { pageAlternates } from "@/lib/seo";
import MediaGallery from "@/components/MediaGallery";
import { fetchChannelVideos } from "@/lib/youtube";

// The video list and its descriptions are fetched on the server so they are in
// the HTML crawlers get; the client component keeps the player interaction.
export const revalidate = 3600;

export const metadata = {
  title: "مكتبة الميديا والفيديوهات | Unique Agency",
  description: "شاهد أحدث الفيديوهات القصيرة والنصائح التقنية في السيو وتطوير المواقع من وكالة Unique.",
  alternates: pageAlternates("/media", "/en/media", "ar"),
};

export default async function MediaPageAr() {
  const videos = await fetchChannelVideos();
  return <MediaGallery initialVideos={videos} />;
}
