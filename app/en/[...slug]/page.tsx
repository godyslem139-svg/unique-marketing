import { client } from '@/sanity/lib/client'
import { PAGE_QUERY } from '@/sanity/lib/queries'
import DynamicPageClient from '@/components/DynamicPageClient'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { pageAlternates } from '@/lib/seo'

type Props = {
  params: Promise<{ slug: string[] }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolvedParams = await params;
  const slugArray = resolvedParams.slug;
  const fullSlug = Array.isArray(slugArray) ? slugArray.join('/') : slugArray;

  const page = await client.fetch(PAGE_QUERY, { slug: fullSlug });

  const title = page?.pageTitle?.ar || page?.pageTitle?.en || fullSlug;
  const description = page?.description || 'شركة سيو متخصصة في تحسين محركات البحث وتسويق المواقع.';

  return {
    title: `${title} | Unique`,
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