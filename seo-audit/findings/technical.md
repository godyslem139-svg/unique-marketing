# Technical SEO findings - www.uniquee-ws.com (2026-12-06)
Score: 80/100. Crawl 93 pages, 91x200, 1x404.

Passes: TLS 1.3 valid (61 days left); http->https 308 and apex->www 308, one hop each; hreflang ar/en/x-default reciprocal between / and /en; self-referencing canonicals; viewport; Next.js SSR (content in raw HTML, no CSR dependency); sitemap 87 URLs valid; llms.txt present; real 404 status with noindex.

See technical.json for the full list. Order: High - /en/WebsiteDesignCompanyUAE 404 (14 inlinks). Medium - mixed-case case-sensitive slugs (/SEOCompanyJeddah 404 vs /seocompanyjeddah 200); Arabic percent-encoded blog slug (also on EN); apex links + robots Sitemap on apex + cert lacks apex SAN; 49 images without dimensions; duplicate blog meta descriptions and 2 posts without H1. Low - security headers (CSP, nosniff, frame, HSTS includeSubDomains), no og:image, 404 emits conflicting robots metas. Info - IndexNow absent (/indexnow.txt 404), optional.
Mobile: viewport present; touch targets not measured (source only). INP/LCP not measured (no field data); heavy 417KB HTML and 1920px images are the main risks.
