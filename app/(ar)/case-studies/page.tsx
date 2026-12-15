import type { Metadata } from "next";
import CaseStudiesSection from "@/components/CaseStudiesSection";
import { SITE_URL, pageAlternates } from "@/lib/seo";

const title = "دراسات حالة سيو وتصميم مواقع لعملائنا | Unique";
const description =
  "دراسات حالة من عملاء Unique: المشكلة، وما نفذناه في الموقع والسيو وخرائط جوجل، والأرقام قبل وبعد من تقارير جوجل.";

export const metadata: Metadata = {
  title,
  description,
  alternates: pageAlternates("/case-studies", "/en/case-studies", "ar"),
  openGraph: {
    type: "website",
    title,
    description,
    url: `${SITE_URL}/case-studies`,
    siteName: "UNIQUE Digital Agency",
    locale: "ar_AR",
    images: [{ url: `${SITE_URL}/og-image.png`, width: 1200, height: 630, alt: "UNIQUE Digital Agency" }],
  },
};

export default function CaseStudiesPage() {
  return <CaseStudiesSection lang="ar" isPage />;
}
