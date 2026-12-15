import type { Metadata } from "next";
import CaseStudiesSection from "@/components/CaseStudiesSection";
import { SITE_URL, pageAlternates } from "@/lib/seo";

const title = "SEO & Web Design Case Studies | Unique";
const description =
  "Case studies from Unique clients: the problem, what we did on the website, SEO and Google Maps, and before-and-after numbers from Google reports.";

export const metadata: Metadata = {
  title,
  description,
  alternates: pageAlternates("/case-studies", "/en/case-studies", "en"),
  openGraph: {
    type: "website",
    title,
    description,
    url: `${SITE_URL}/en/case-studies`,
    siteName: "UNIQUE Digital Agency",
    locale: "en_US",
    images: [{ url: `${SITE_URL}/og-image.png`, width: 1200, height: 630, alt: "UNIQUE Digital Agency" }],
  },
};

export default function CaseStudiesPage() {
  return <CaseStudiesSection lang="en" isPage />;
}
