import { SITE_URL } from '@/lib/seo';

/**
 * City and country landing pages are Sanity pages served by the catch-all route, and
 * they carried only the site-wide LocalBusiness markup — no Service node saying what
 * the page sells, and no breadcrumb. This builds both from the page itself.
 */

const AREA: Record<string, { ar: string; en: string }> = {
  cairo: { ar: 'القاهرة', en: 'Cairo' },
  alexandria: { ar: 'الإسكندرية', en: 'Alexandria' },
  dubai: { ar: 'دبي', en: 'Dubai' },
  kuwait: { ar: 'الكويت', en: 'Kuwait' },
  sharjah: { ar: 'الشارقة', en: 'Sharjah' },
  riyadh: { ar: 'الرياض', en: 'Riyadh' },
  jeddah: { ar: 'جدة', en: 'Jeddah' },
  egypt: { ar: 'مصر', en: 'Egypt' },
  saudiarabia: { ar: 'السعودية', en: 'Saudi Arabia' },
  uae: { ar: 'الإمارات العربية المتحدة', en: 'United Arab Emirates' },
};

const CITY_PAGE = /^(SEOCompany|WebsiteDesignCompany|SEOcompanyin|seocompany)/;

export function isCityPage(slug: string): boolean {
  return CITY_PAGE.test(slug);
}

function areaFor(slug: string) {
  const key = slug.toLowerCase().replace(/[^a-z]/g, '');
  for (const name of Object.keys(AREA)) {
    if (key.endsWith(name)) return AREA[name];
  }
  return null;
}

export function buildCityJsonLd(
  slug: string,
  lang: 'ar' | 'en',
  pageTitle?: string | null,
) {
  if (!isCityPage(slug)) return null;

  const area = areaFor(slug);
  const path = lang === 'en' ? `/en/${slug}` : `/${slug}`;
  const url = `${SITE_URL}${path}`;
  const name = pageTitle?.trim() || (lang === 'en' ? slug : slug);
  const areaName = area ? area[lang] : undefined;

  const service = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${url}#service`,
    name,
    serviceType: name,
    url,
    inLanguage: lang === 'en' ? 'en' : 'ar',
    provider: { '@id': `${SITE_URL}/#organization` },
    ...(areaName
      ? { areaServed: { '@type': 'Place', name: areaName } }
      : {}),
  };

  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    '@id': `${url}#breadcrumb`,
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: lang === 'en' ? 'Home' : 'الرئيسية',
        item: lang === 'en' ? `${SITE_URL}/en` : SITE_URL,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name,
        item: url,
      },
    ],
  };

  return [service, breadcrumb];
}
