import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    // Default largest size is 3840px; next/image puts it in `src`, which crawlers download.
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
  },
  async redirects() {
    return [
      // Old short URLs that were used in canonical/hreflang tags but never existed as routes
      ...[
        ["riyadh-seo", "SEOcompanyinRiyadh"],
        ["jeddah-seo", "seocompanyjeddah"],
        ["saudi-seo", "SEOCompanySaudiArabia"],
        ["uae-seo", "SEOCompanyUAE"],
        ["seo-company-uae", "SEOCompanyUAE"],
        ["uae-web-design", "WebsiteDesignCompanyUAE"],
        ["egypt-seo", "SEOCompanyEgypt"],
        ["egypt-web-design", "WebsiteDesignCompanyEgypt"],
      ].flatMap(([from, to]) => [
        { source: `/${from}`, destination: `/${to}`, permanent: true },
        { source: `/en/${from}`, destination: `/en/${to}`, permanent: true },
      ]),
      // The UAE web-design page exists only in Arabic; the English URL was linked sitewide and returned 404
      { source: "/en/WebsiteDesignCompanyUAE", destination: "/WebsiteDesignCompanyUAE", permanent: true },
      // Routes are case-sensitive; send the mixed-case spelling to the real lowercase route
      { source: "/SEOCompanyJeddah", destination: "/seocompanyjeddah", permanent: true },
      { source: "/en/SEOCompanyJeddah", destination: "/en/seocompanyjeddah", permanent: true },
      { source: "/services/mobile-apps", destination: "/services/android", permanent: true },
      { source: "/en/services/mobile-apps", destination: "/en/services/android", permanent: true },
      {
        source: '/blog/أفضل-شركة-سيو',
        destination: '/SEOCompanyEgypt',
        permanent: true,
      },
      {
        source: '/blog/أفضل-شركة-سيو-بالسعودية',
        destination: '/SEOCompanySaudiArabia',
        permanent: true,
      },
      {
        source: '/blog/افضل-شركة-سيو',
        destination: '/',
        permanent: true,
      },
      {
        source: '/blog/افضل-شركة-سيو-فى-الامارات',
        destination: '/SEOCompanyUAE',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;