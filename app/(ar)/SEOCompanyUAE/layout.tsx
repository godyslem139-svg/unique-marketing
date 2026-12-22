import type { Metadata } from "next";
import { pageAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "شركة سيو في الإمارات | تحسين محركات البحث | Unique",
  description:
    "شركة سيو في الإمارات وأبوظبي لتصدر نتائج جوجل و ChatGPT. نقدم السيو التقني، السيو المحلي GMB، سيو المتاجر والعقارات والعيادات، مع تقارير شهرية تقيس ما تحقق.",
  alternates: pageAlternates("/SEOCompanyUAE", "/en/SEOCompanyUAE", "ar"),
  openGraph: {
    images: [{ url: "https://www.uniquee-ws.com/og-image.png", width: 1200, height: 630, alt: "UNIQUE Digital Agency" }],
    title: "شركة سيو في الإمارات | تحسين محركات البحث | Unique",
    url: "https://www.uniquee-ws.com/SEOCompanyUAE",
    siteName: "Unique Agency",
    locale: "ar_AE",
    type: "website",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
