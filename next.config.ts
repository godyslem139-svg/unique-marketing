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
          // HSTS already arrives from Vercel; this adds the subdomain coverage it lacks.
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), magnetometer=(), gyroscope=()",
          },
          // Third parties the site actually loads: Google Tag Manager and Analytics,
          // Google Fonts, YouTube embeds and their thumbnails, and Sanity's image CDN.
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://www.google-analytics.com https://va.vercel-scripts.com",
              "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
              "img-src 'self' data: blob: https://cdn.sanity.io https://i.ytimg.com https://img.youtube.com https://www.googletagmanager.com https://www.google-analytics.com",
              "font-src 'self' data: https://fonts.gstatic.com",
              "connect-src 'self' https://www.googletagmanager.com https://www.google-analytics.com https://*.analytics.google.com https://vitals.vercel-insights.com https://cdn.sanity.io",
              "frame-src 'self' https://www.youtube.com https://www.youtube-nocookie.com https://www.googletagmanager.com",
              "media-src 'self' blob: https://cdn.sanity.io",
              "object-src 'none'",
              "base-uri 'self'",
              "form-action 'self'",
              "frame-ancestors 'self'",
              "upgrade-insecure-requests",
            ].join("; "),
          },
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
      // The old UpdraftPlus article: the report names it but not its exact slug, so the
      // two spellings the old WordPress site used are covered.
      { source: "/blog/إضافة-updraftplus", destination: "/blog/wordpress-technical-seo", permanent: true },
      { source: "/blog/updraftplus", destination: "/blog/wordpress-technical-seo", permanent: true },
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