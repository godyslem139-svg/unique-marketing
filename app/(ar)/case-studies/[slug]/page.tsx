import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CaseStudyPage from "@/components/CaseStudyPage";
import { CASE_STUDIES, caseStudyPath, getCaseStudy } from "@/lib/case-studies";
import { SITE_URL, pageAlternates } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return CASE_STUDIES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const study = getCaseStudy((await params).slug);
  if (!study) return {};
  return {
    title: study.metaTitle.ar,
    description: study.metaDescription.ar,
    alternates: pageAlternates(caseStudyPath(study.slug, "ar"), caseStudyPath(study.slug, "en"), "ar"),
    openGraph: {
      type: "article",
      title: study.metaTitle.ar,
      description: study.metaDescription.ar,
      url: `${SITE_URL}${caseStudyPath(study.slug, "ar")}`,
      siteName: "UNIQUE Digital Agency",
      locale: "ar_AR",
      images: [study.websiteImage, ...(study.evidence ?? [])].map((img) => ({
        url: `${SITE_URL}${img.src}`,
        width: img.width,
        height: img.height,
        alt: img.alt.ar,
      })),
    },
  };
}

export default async function Page({ params }: Props) {
  const study = getCaseStudy((await params).slug);
  if (!study) notFound();
  return <CaseStudyPage study={study} lang="ar" />;
}
