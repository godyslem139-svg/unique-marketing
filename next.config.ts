import type { NextConfig } from "next";
import { legacyRedirects } from "./lib/legacy-redirects";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    // Default largest size is 3840px; next/image puts it in `src`, which crawlers download.
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
  },
  async headers() {
    // Preview and development deployments serve the same content as production on a
    // *.vercel.app host. Keep them out of the index; production is unaffected because
    // VERCEL_ENV is only "preview"/"development" there.
    const nonProductionDeployment =
      process.env.VERCEL_ENV === "preview" || process.env.VERCEL_ENV === "development";
    return [
      {
        source: "/:path*",
        headers: [
          ...(nonProductionDeployment
            ? [{ key: "X-Robots-Tag", value: "noindex, nofollow" }]
            : []),
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      // Production copies on *.vercel.app duplicate the real site. Preview builds are left alone.
      ...(process.env.VERCEL_ENV === "production"
        ? [
            {
              source: "/:path((?!api/).*)",
              has: [{ type: "host" as const, value: ".*\\.vercel\\.app" }],
              destination: "https://www.uniquee-ws.com/:path",
              permanent: true,
            },
          ]
        : []),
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
      // The English UAE web-design page still does not exist, but the English Dubai web-design
      // page does, so the old UAE web-design URL goes there instead of to the SEO page.
      { source: "/en/WebsiteDesignCompanyUAE", destination: "/en/WebsiteDesignCompanyDubai", permanent: true },
      // Old blog slugs that articles linked to (404 in the second audit)
      ...["", "/en"].flatMap((p) => [
        { source: `${p}/blog/how-seo-company-works`, destination: `${p}/blog/how-an-seo-agency-works-stages-from-audit-to-ranking`, permanent: true },
        { source: `${p}/blog/monthly-seo-report-guide`, destination: `${p}/blog/seo-reports-what-to-receive-monthly`, permanent: true },
      ]),
      { source: "/services/mobile-apps", destination: "/services/android", permanent: true },
      { source: "/en/services/mobile-apps", destination: "/en/services/android", permanent: true },
      {
        source: encodeURI('/blog/أفضل-شركة-سيو'),
        destination: '/SEOCompanyEgypt',
        permanent: true,
      },
      {
        source: encodeURI('/blog/أفضل-شركة-سيو-بالسعودية'),
        destination: '/SEOCompanySaudiArabia',
        permanent: true,
      },
      {
        source: encodeURI('/blog/افضل-شركة-سيو'),
        destination: '/',
        permanent: true,
      },
      {
        source: encodeURI('/blog/افضل-شركة-سيو-فى-الامارات'),
        destination: '/SEOCompanyUAE',
        permanent: true,
      },
      // The city pages are CamelCase routes, so a lowercase link to one 404s. Redirect the
      // lowercase form to the canonical URL; the canonical URLs themselves are untouched.
      ...[
        "SEOCompanyAlexandria", "SEOCompanyCairo", "SEOCompanyDubai", "SEOCompanyEgypt",
        "SEOCompanyKuwait", "SEOCompanySaudiArabia", "SEOCompanySharjah", "SEOCompanyUAE",
        "SEOcompanyinRiyadh", "WebsiteDesignCompanyAlexandria", "WebsiteDesignCompanyCairo",
        "WebsiteDesignCompanyDubai", "WebsiteDesignCompanyEgypt", "WebsiteDesignCompanyJeddah",
        "WebsiteDesignCompanyKuwait", "WebsiteDesignCompanyRiyadh", "WebsiteDesignCompanySaudiArabia",
        "WebsiteDesignCompanySharjah", "WebsiteDesignCompanyUAE",
      ].flatMap((slug) => [
        { source: `/${slug.toLowerCase()}`, destination: `/${slug}`, permanent: true },
        { source: `/en/${slug.toLowerCase()}`, destination: `/en/${slug}`, permanent: true },
      ]),
      // Old about URL still linked from the web.
      { source: "/aboutus", destination: "/about", permanent: true },
      { source: "/en/aboutus", destination: "/en/about", permanent: true },
      // Old WordPress URLs still crawled by Google (Search Console 404 export).
      // Explicit list, so it can never catch a live page.
      ...legacyRedirects(),
    ];
  },
};

export default nextConfig;