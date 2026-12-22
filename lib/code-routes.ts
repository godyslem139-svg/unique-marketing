// Pages that exist only as code routes: no Sanity document and not in
// STATIC_PATHS/SERVICE_PATHS in app/sitemap.ts. The sitemap reads this list, and
// scripts/check-sitemap-routes.mjs fails the build when a page route under app/
// is neither here nor backed by a Sanity document, so the sitemap cannot drift
// silently again (five country pages were missing for weeks).
export const CODE_ONLY_PAGES: string[] = [
  'SEOCompanySaudiArabia',
  'SEOCompanyUAE',
  'SEOcompanyinRiyadh',
  'WebsiteDesignCompanyEgypt',
  'seocompanyjeddah',
];
