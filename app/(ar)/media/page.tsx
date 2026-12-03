import { pageAlternates } from "@/lib/seo";
import MediaGallery from "@/components/MediaGallery";

export const metadata = {
  title: "مكتبة الميديا والفيديوهات | Unique Agency",
  description: "شاهد أحدث الفيديوهات القصيرة والنصائح التقنية في السيو وتطوير المواقع من وكالة Unique.",
  alternates: pageAlternates("/media", "/en/media", "ar"),
};

export default function MediaPageAr() {
  return <MediaGallery />;
}