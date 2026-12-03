import { pageAlternates } from "@/lib/seo";
import MediaGallery from "@/components/MediaGallery";

export const metadata = {
  title: "Media & Video Hub | Unique Agency",
  description:
    "Watch exclusive YouTube Shorts, SEO strategies, and web development tutorials from Unique Agency.",
  alternates: pageAlternates("/media", "/en/media", "en"),
};

export default function MediaPageEn() {
  return <MediaGallery />;
}