import type { Metadata } from "next";
import { pageAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  // Without this the root layout's homepage url leaks into og:url
  openGraph: { url: "https://www.uniquee-ws.com/contact" },
  title: "تواصل معنا | Unique لخدمات السيو وتصميم المواقع",
  description: "تواصل مع وكالة Unique للحصول على استشارة مجانية في السيو وتصميم المواقع والتسويق الرقمي في مصر والسعودية والإمارات.",
  alternates: pageAlternates("/contact", "/en/contact", "ar"),
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
