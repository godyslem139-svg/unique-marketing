import type { Metadata } from "next";
import { pageAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  // Without this the root layout's homepage url leaks into og:url
  openGraph: { url: "https://www.uniquee-ws.com/pricing" },
  title: "أسعار باقات السيو وتصميم المواقع | Unique",
  description: "تعرف على أسعار وباقات وكالة Unique في السيو وتصميم المواقع وإدارة السوشيال ميديا بخطط تناسب كل الأنشطة.",
  alternates: pageAlternates("/pricing", "/en/pricing", "ar"),
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
