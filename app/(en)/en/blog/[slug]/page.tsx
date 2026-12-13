import { client } from '@/sanity/lib/client'
import { PAGE_QUERY } from '@/sanity/lib/queries'
import DynamicPageClient from '@/components/DynamicPageClient'
import GeoKeywordsSection from '@/components/GeoKeywordsSection'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { fitTitle, pageAlternates, canonicalizeHosts } from '@/lib/seo'

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolvedParams = await params;
  // فك تشفير الرابط لضمان قراءة الحروف العربية والرموز بشكل صحيح
  const rawSlug = decodeURIComponent(resolvedParams.slug);
  const fullSlug = rawSlug.startsWith('blog/') ? rawSlug : `blog/${rawSlug}`;

  const page = canonicalizeHosts(await client.fetch(PAGE_QUERY, { slug: fullSlug }));

  if (!page) {
    return { robots: { index: false, follow: true } };
  }

  const title = page?.seo?.metaTitle?.en || page?.pageTitle?.en || page?.pageTitle?.ar || 'Detailed Article';
  const description =
    page?.seo?.metaDescription?.en ||
    `${page?.pageTitle?.en || title}: an expert guide from the Unique SEO and digital marketing blog.`;

  return {
    title: fitTitle(title, [' | Unique Blog', ' | Unique']),
    description: description,
    alternates: pageAlternates(`/blog/${rawSlug.replace("blog/", "")}`, `/en/blog/${rawSlug.replace("blog/", "")}`, "en"),
  };
}

export default async function EnBlogPostPage({ params }: Props) {
  const resolvedParams = await params
  // فك تشفير الرابط لضمان قراءة الحروف العربية والرموز بشكل صحيح
  const rawSlug = decodeURIComponent(resolvedParams.slug)
  const fullSlug = rawSlug.startsWith('blog/') ? rawSlug : `blog/${rawSlug}`

  const page = canonicalizeHosts(await client.fetch(PAGE_QUERY, { slug: fullSlug }))

  if (!page) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-black text-white ltr" dir="ltr">
      <div className="max-w-[1050px] mx-auto px-4 md:px-8 py-12">
        <main className="w-full">
          <DynamicPageClient page={page} />
        </main>
      </div>

      <GeoKeywordsSection />
    </div>
  )
}