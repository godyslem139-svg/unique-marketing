import type { Metadata } from "next";
import { pageAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "SEO & Web Design Pricing Plans | Unique",
  description: "Explore Unique Agency pricing plans for SEO, web design, and social media management, with packages for every business size.",
  alternates: pageAlternates("/pricing", "/en/pricing", "en"),
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
