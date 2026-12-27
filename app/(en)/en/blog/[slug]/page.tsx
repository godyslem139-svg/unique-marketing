import DynamicPageClient from '@/components/DynamicPageClient'
import { forLanguage } from '@/lib/page-payload'
import PostDates from '@/components/PostDates'
import GeoKeywordsSection from '@/components/GeoKeywordsSection'
import { notFound, permanentRedirect } from 'next/navigation'
import type { Metadata } from 'next'
import { fitTitle, pageAlternates } from '@/lib/seo'
import { fetchBlogPost, aliasRedirectSlug, blogPostingJsonLd, stripEmbeddedArticleSchema } from '@/lib/blog'
import { metadataOverride } from '@/lib/metadata-overrides'
import { blogStaticParams } from '@/lib/static-params'
import RelatedLinks from '@/components/RelatedLinks'

// ISR: prerendered at build, served from the edge cache, refreshed at most every 10 minutes.
export const revalidate = 600
export const generateStaticParams = blogStaticParams

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolvedParams = await params;
  // فك تشفير الرابط لضمان قراءة الحروف العربية والرموز بشكل صحيح
  const rawSlug = decodeURIComponent(resolvedParams.slug);

  const page = await fetchBlogPost(rawSlug);

  if (!page) {
    return { robots: { index: false, follow: true } };
  }

  const title = page?.seo?.metaTitle?.en || page?.pageTitle?.en || page?.pageTitle?.ar || 'Detailed Article';
  const description =
    page?.seo?.metaDescription?.en ||
    `${page?.pageTitle?.en || title}: an expert guide from the Unique SEO and digital marketing blog.`;

  const override = metadataOverride(`/en/blog/${rawSlug.replace('blog/', '')}`);

  return {
    title: override?.title ?? fitTitle(title, [' | Unique Blog', ' | Unique']),
    description: override?.description ?? description,
    alternates: pageAlternates(`/blog/${rawSlug.replace("blog/", "")}`, `/en/blog/${rawSlug.replace("blog/", "")}`, "en"),
    openGraph: {
      type: 'article',
      title: override?.title ?? title,
      description: override?.description ?? description,
      url: `/en/blog/${rawSlug.replace('blog/', '').split('/').map(encodeURIComponent).join('/')}`,
      siteName: 'UNIQUE Digital Agency',
      locale: 'en_US',
      publishedTime: page?._createdAt,
      modifiedTime: page?._updatedAt || page?._createdAt,
    },
  };
}

export default async function EnBlogPostPage({ params }: Props) {
  const resolvedParams = await params
  // فك تشفير الرابط لضمان قراءة الحروف العربية والرموز بشكل صحيح
  const rawSlug = decodeURIComponent(resolvedParams.slug)

  const aliasTarget = aliasRedirectSlug(rawSlug)
  if (aliasTarget) permanentRedirect(`/en/blog/${aliasTarget}`)

  // A pasted Article JSON-LD in the body would compete with the one emitted below
  const page = stripEmbeddedArticleSchema(await fetchBlogPost(rawSlug))

  if (!page) {
    notFound()
  }

  const articleSchema = blogPostingJsonLd(
    page,
    `/en/blog/${rawSlug.replace(/^blog\//, '').split('/').map(encodeURIComponent).join('/')}`,
    'en',
    page?.sections?.find((section: { _type?: string }) => section?._type === 'heroSection')?.bgImageEnUrl ||
      page?.sections?.find((section: { _type?: string }) => section?._type === 'heroSection')?.bgImageUrl ||
      null
  )

  return (
    <div className="min-h-screen bg-black text-white ltr" dir="ltr">
      {articleSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema).replace(/</g, '\\u003c') }}
        />
      )}
      <div className="max-w-[1050px] mx-auto px-4 md:px-8 py-12">
        <main className="w-full">
          <PostDates published={page?._createdAt} updated={page?._updatedAt} lang="en" />
          <DynamicPageClient page={forLanguage(page, 'en')} hideHeroImage />
          <RelatedLinks lang="en" />
        </main>
      </div>

      <GeoKeywordsSection />
    </div>
  )
}