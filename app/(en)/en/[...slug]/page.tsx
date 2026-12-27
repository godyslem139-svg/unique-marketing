import { client } from '@/sanity/lib/client'
import { PAGE_QUERY } from '@/sanity/lib/queries'
import DynamicPageClient from '@/components/DynamicPageClient'
import { forLanguage } from '@/lib/page-payload'
import { applyHeroTitleOverride } from '@/lib/hero-overrides'
import CaseStudiesSection from '@/components/CaseStudiesSection'
import { SAUDI_SANITY_PAGES } from '@/lib/case-studies'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { fitTitle, pageAlternates, canonicalizeHosts, SITE_URL } from '@/lib/seo'
import { metadataOverride } from '@/lib/metadata-overrides'
import { pageStaticParams } from '@/lib/static-params'
import { buildCityJsonLd } from '@/lib/city-schema';

// ISR: prerendered at build, served from the edge cache, refreshed at most every 10 minutes.
export const revalidate = 600
export const generateStaticParams = pageStaticParams

type Props = {
  params: Promise<{ slug: string[] }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolvedParams = await params;
  const slugArray = resolvedParams.slug;
  const fullSlug = Array.isArray(slugArray) ? slugArray.join('/') : slugArray;

  const page = canonicalizeHosts(await client.fetch(PAGE_QUERY, { slug: fullSlug }));

  if (!page) {
    return { robots: { index: false, follow: true } };
  }

  const title = page?.seo?.metaTitle?.en || page?.pageTitle?.en || page?.seo?.metaTitle?.ar || page?.pageTitle?.ar || fullSlug;
  // Fill "Meta Description (EN)" in Sanity; the fallback is unique per page and in English.
  const description =
    page?.seo?.metaDescription?.en ||
    `${page?.pageTitle?.en || title}: SEO, web design and digital marketing services from Unique. Request a free consultation today.`;

  const override = metadataOverride(`/en/${fullSlug}`);

  return {
    title: override?.title ?? fitTitle(title, [' | Unique']),
    description: override?.description ?? description,
    alternates: pageAlternates(`/${fullSlug}`, `/en/${fullSlug}`, "en"),
    // Each page names itself; the layout's url is the homepage.
    openGraph: { url: `${SITE_URL}/en/${fullSlug}` },
  };
}

export default async function Page({ params }: Props) {
  const resolvedParams = await params;
  const slugArray = resolvedParams.slug;
  
  // دمج مصفوفة الأجزاء إلى نص واحد (مثل: services/seo)
  const fullSlug = Array.isArray(slugArray) ? slugArray.join('/') : slugArray;

  if (!fullSlug || fullSlug === 'blog' || fullSlug.startsWith('blog/')) {
    notFound();
  }

  const page = canonicalizeHosts(await client.fetch(PAGE_QUERY, { slug: fullSlug }));

  if (!page) {
    notFound();
  }

  return (
    <>
      {(() => {
        const ld = buildCityJsonLd(fullSlug, 'en', page?.pageTitle?.en);
        return ld ? (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }}
          />
        ) : null;
      })()}
      <DynamicPageClient page={applyHeroTitleOverride(forLanguage(page, 'en'), `/en/${fullSlug}`)} />
      {SAUDI_SANITY_PAGES.has(fullSlug) && <CaseStudiesSection lang="en" />}
    </>
  );
}