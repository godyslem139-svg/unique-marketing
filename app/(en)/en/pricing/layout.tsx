import type { Metadata } from "next";
import { pageAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  // Without this the root layout's homepage url leaks into og:url
  openGraph: { url: "https://www.uniquee-ws.com/en/pricing" },
  title: "SEO & Web Design Pricing Plans | Unique",
  description: "Explore Unique Agency pricing plans for SEO, web design, and social media management, with packages for every business size.",
  alternates: pageAlternates("/pricing", "/en/pricing", "en"),
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
