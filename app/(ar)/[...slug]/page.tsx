import { client } from '@/sanity/lib/client'
import { PAGE_QUERY } from '@/sanity/lib/queries'
import DynamicPageClient from '@/components/DynamicPageClient'
import { forLanguage } from '@/lib/page-payload'
import CaseStudiesSection from '@/components/CaseStudiesSection'
import { SAUDI_SANITY_PAGES } from '@/lib/case-studies'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { pageAlternates, canonicalizeHosts, SITE_URL } from '@/lib/seo'
import { metadataOverride } from '@/lib/metadata-overrides'
import { applyHeroTitleOverride } from '@/lib/hero-overrides'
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

  // قراءة حقول السيو من داخل كائن seo (هذا المسار عربي فقط؛ الإنجليزي في /en)
  const title = page?.seo?.metaTitle?.ar || page?.pageTitle?.ar || fullSlug;

  const description =
    page?.seo?.metaDescription?.ar ||
    `${page?.pageTitle?.ar || title}: خدمات سيو وتصميم مواقع وتسويق رقمي من Unique. اطلب استشارة مجانية الآن.`;

  const override = metadataOverride(`/${fullSlug}`);

  return {
    title: override?.title ?? title,
    description: override?.description ?? description,
    alternates: pageAlternates(`/${fullSlug}`, `/en/${fullSlug}`, "ar"),
    // Each page names itself; the layout's url is the homepage.
    openGraph: { url: `${SITE_URL}/${fullSlug}` },
  };
}

export default async function Page({ params }: Props) {
  const resolvedParams = await params;
  const slugArray = resolvedParams.slug;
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
        const ld = buildCityJsonLd(fullSlug, 'ar', page?.pageTitle?.ar);
        return ld ? (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }}
          />
        ) : null;
      })()}
      <DynamicPageClient page={applyHeroTitleOverride(forLanguage(page, 'ar'), `/${fullSlug}`)} />
      {SAUDI_SANITY_PAGES.has(fullSlug) && <CaseStudiesSection lang="ar" />}
    </>
  );
}