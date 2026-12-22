import type { Metadata } from "next";
import { pageAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  // Without this the root layout's homepage url leaks into og:url
  openGraph: { url: "https://www.uniquee-ws.com/en/contact" },
  title: "Contact Us | Unique SEO & Web Design Agency",
  description: "Get in touch with Unique Agency for a free consultation on SEO, web design, and digital marketing in Egypt, Saudi Arabia, and the UAE.",
  alternates: pageAlternates("/contact", "/en/contact", "en"),
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
