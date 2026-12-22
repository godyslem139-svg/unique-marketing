import type { Metadata } from "next";
import { pageAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  // Without this the root layout's homepage url leaks into og:url
  openGraph: { url: "https://www.uniquee-ws.com/en/about" },
  title: "About Us | Unique Digital Marketing & SEO Agency",
  description: "Meet Unique Agency: a team specialized in SEO, web design and development, and digital marketing that helps businesses grow.",
  alternates: pageAlternates("/about", "/en/about", "en"),
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
