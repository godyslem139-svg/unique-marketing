import { client } from '@/sanity/lib/client'
import { PAGE_QUERY } from '@/sanity/lib/queries'
import DynamicPageClient from '@/components/DynamicPageClient'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { fitTitle, pageAlternates } from '@/lib/seo'

type Props = {
  params: Promise<{ slug: string[] }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolvedParams = await params;
  const slugArray = resolvedParams.slug;
  const fullSlug = Array.isArray(slugArray) ? slugArray.join('/') : slugArray;

  const page = await client.fetch(PAGE_QUERY, { slug: fullSlug });

  if (!page) {
    return { robots: { index: false, follow: true } };
  }

  const title = page?.seo?.metaTitle?.en || page?.pageTitle?.en || page?.seo?.metaTitle?.ar || page?.pageTitle?.ar || fullSlug;
  const description = page?.description || 'شركة سيو متخصصة في تحسين محركات البحث وتسويق المواقع.';

  return {
    title: fitTitle(title, [' | Unique']),
    description: description,
    alternates: pageAlternates(`/${fullSlug}`, `/en/${fullSlug}`, "en"),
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

  const page = await client.fetch(PAGE_QUERY, { slug: fullSlug });

  if (!page) {
    notFound();
  }

  return <DynamicPageClient page={page} />;
}