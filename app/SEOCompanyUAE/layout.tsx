import type { Metadata } from "next";
import { pageAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "شركة سيو في الإمارات ودبي | خدمات تحسين محركات البحث SEO | Unique",
  description:
    "أقوى شركة سيو في الإمارات ودبي وأبوظبي لتصدر نتائج جوجل و ChatGPT. نقدم السيو التقني، السيو المحلي GMB، سيو المتاجر والعقارات والعيادات بعائد استثمار مضاعف.",
  alternates: pageAlternates("/SEOCompanyUAE", "/en/SEOCompanyUAE", "ar"),
  openGraph: {
    title: "شركة سيو في الإمارات ودبي | خدمات تحسين محركات البحث SEO | Unique",
    url: "https://www.uniquee-ws.com/SEOCompanyUAE",
    siteName: "Unique Agency",
    locale: "ar_AE",
    type: "website",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
