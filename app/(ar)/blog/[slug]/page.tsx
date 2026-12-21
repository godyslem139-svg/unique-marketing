import { sanityImgProps } from '@/lib/image'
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

// ISR: prerendered at build, served from the edge cache, refreshed at most every 10 minutes.
export const revalidate = 600
export const generateStaticParams = blogStaticParams

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolvedParams = await params;
  const rawSlug = decodeURIComponent(resolvedParams.slug);

  const page = await fetchBlogPost(rawSlug);

  if (!page) {
    return { robots: { index: false, follow: true } };
  }

  const title = page?.seo?.metaTitle?.ar || page?.pageTitle?.ar || page?.pageTitle?.en || 'مقال تفصيلي';
  const description =
    page?.seo?.metaDescription?.ar ||
    `${page?.pageTitle?.ar || title}: دليل عملي من مدونة Unique للسيو والتسويق الرقمي.`;

  const override = metadataOverride(`/blog/${rawSlug.replace('blog/', '')}`);

  return {
    title: override?.title ?? fitTitle(title, [' | مدونة Unique', ' | Unique']),
    description: override?.description ?? description,
    alternates: pageAlternates(`/blog/${rawSlug.replace("blog/", "")}`, `/en/blog/${rawSlug.replace("blog/", "")}`, "ar"),
    openGraph: {
      type: 'article',
      title: override?.title ?? title,
      description: override?.description ?? description,
      url: `/blog/${rawSlug.replace('blog/', '').split('/').map(encodeURIComponent).join('/')}`,
      siteName: 'UNIQUE Digital Agency',
      locale: 'ar_AR',
      publishedTime: page?._createdAt,
      modifiedTime: page?._updatedAt || page?._createdAt,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const resolvedParams = await params
  const rawSlug = decodeURIComponent(resolvedParams.slug)

  const aliasTarget = aliasRedirectSlug(rawSlug)
  if (aliasTarget) permanentRedirect(`/blog/${aliasTarget}`)

  // A pasted Article JSON-LD in the body would compete with the one emitted below
  const page = stripEmbeddedArticleSchema(await fetchBlogPost(rawSlug))

  if (!page) {
    notFound()
  }

  // استخراج رابط الصورة البارزة في حال كانت ممررة من خارج مكون DynamicPageClient
  const featuredImageUrl =
    page?.mainImage?.asset?.url ||
    page?.image?.asset?.url ||
    page?.featuredImage?.asset?.url ||
    page?.ogImage?.asset?.url ||
    page?.sections?.find((section: { _type?: string }) => section?._type === 'heroSection')?.bgImageUrl ||
    null;

  const articleSchema = blogPostingJsonLd(
    page,
    `/blog/${rawSlug.replace(/^blog\//, '').split('/').map(encodeURIComponent).join('/')}`,
    'ar',
    featuredImageUrl
  )

  return (
    <div className="min-h-screen bg-[#000000] text-white rtl py-10 md:py-16" dir="rtl">
      {articleSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema).replace(/</g, '\\u003c') }}
        />
      )}
      {/* الحاوية الرئيسية للمقال بدون أي شريط أو سكشن جانبي */}
      <div className="max-w-[1050px] mx-auto px-4 sm:px-6 lg:px-8">
        <main className="w-full">
          <article className="bg-[#080B12] border border-neutral-800/90 rounded-3xl overflow-hidden shadow-[0_0_60px_rgba(37,99,235,0.07)]">
            {/* الصورة العلوية داخل المستطيل (إذا لم تكن مدمجة مسبقاً داخل DynamicPageClient) */}
            {featuredImageUrl && (
              <div className="p-4 sm:p-6 pb-0">
                <div className="w-full h-[240px] sm:h-[360px] md:h-[440px] relative overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-950">
                  <img
                    {...sanityImgProps(featuredImageUrl, { maxWidth: 1200, sizes: '(max-width: 1050px) 100vw, 1000px', priority: true })}
                    alt={page?.pageTitle?.ar || 'صورة المقال'}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            )}

            {/* محتوى المقال المنسق داخل المستطيل */}
            <div
              className="p-6 sm:p-10 md:p-12 
                [&_img]:w-full [&_img]:max-h-[450px] [&_img]:object-cover [&_img]:rounded-2xl [&_img]:mb-8 [&_img]:border [&_img]:border-neutral-800
                [&_h1]:text-2xl sm:[&_h1]:text-3xl md:[&_h1]:text-4xl [&_h1]:font-black [&_h1]:text-white [&_h1]:mb-6 [&_h1]:leading-snug
                [&_h2]:text-xl sm:[&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-cyan-400 [&_h2]:mt-10 [&_h2]:mb-4 [&_h2]:pb-3 [&_h2]:border-b [&_h2]:border-neutral-800/80
                [&_h3]:text-lg sm:[&_h3]:text-xl [&_h3]:font-bold [&_h3]:text-blue-300 [&_h3]:mt-8 [&_h3]:mb-3
                [&_p]:text-gray-300 [&_p]:leading-loose [&_p]:text-base sm:[&_p]:text-lg [&_p]:mb-5
                [&_ul]:space-y-2.5 [&_ul]:mb-6 [&_ul]:pr-5 [&_ul]:list-disc [&_li]:text-gray-300 [&_li]:leading-relaxed
                [&_a]:text-blue-400 hover:[&_a]:text-cyan-300 [&_a]:underline [&_a]:underline-offset-4 transition-colors
                [&_hr]:border-neutral-800 [&_hr]:my-8"
            >
              <PostDates published={page?._createdAt} updated={page?._updatedAt} lang="ar" />
              <DynamicPageClient page={forLanguage(page, 'ar')} />
            </div>
          </article>
        </main>
      </div>

      <div className="mt-16">
        <GeoKeywordsSection />
      </div>
    </div>
  )
}