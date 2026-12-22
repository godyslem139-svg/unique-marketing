import type { Metadata } from "next";
import { pageAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  // Without this the root layout's homepage url leaks into og:url
  openGraph: { url: "https://www.uniquee-ws.com/about" },
  title: "من نحن | وكالة Unique للتسويق الرقمي والسيو",
  description: "تعرف على وكالة Unique: فريق متخصص في السيو وتصميم وبرمجة المواقع والتسويق الرقمي لمساعدة الشركات على النمو.",
  alternates: pageAlternates("/about", "/en/about", "ar"),
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
