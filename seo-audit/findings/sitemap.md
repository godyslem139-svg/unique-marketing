# Sitemap findings: uniquee-ws.com (2026-12-06) - Score 72/100

Sitemap: https://www.uniquee-ws.com/sitemap.xml (urlset, valid, 87 URLs, 15.6 KB, 0 duplicates, 0 invalid locs). Declared in robots.txt as apex https://uniquee-ws.com/sitemap.xml (redirects to www; flagged cross_host).

| Check | Result |
|---|---|
| XML validity / size limits | PASS |
| Duplicates | PASS |
| Host consistency | PASS in file (all www); WARN robots.txt declares apex URL |
| Non-200 in sitemap | PASS: all 87 crawled 200 |
| Canonical match | PASS: all 87 self-canonical (matched crawl) |
| Missing from sitemap (crawled, indexable) | FAIL: /media, /en/media, /services/social-media, /en/services/social-media |
| Extra/404 | /en/WebsiteDesignCompanyUAE (404) is not in sitemap, but AR /WebsiteDesignCompanyUAE is; 14 internal links point to the 404 |
| lastmod | WARN: valid W3C, but 63/87 (72%) share 2026-12-03T12:45:02.171Z (build timestamp, not real edits); 24 have genuine dates (oldest 2026-10-14) |
| priority/changefreq | INFO: 87 entries carry both (174 tags); ignored by Google, removable |
| hreflang alternates | FAIL: no xhtml:link alternates in sitemap, and no hreflang link tags on the homepage. AR/EN pairs (/x and /en/x) are not declared |
| Location quality gate | WARNING: 39 location URLs in sitemap (~40 AR+EN). Require 60%+ unique content. Egypt/UAE/SaudiArabia/Riyadh/Jeddah pages are rich; Alexandria/Cairo/Dubai/Kuwait/Sharjah and most WebsiteDesign city pages are templated (450-1300 words, multiple H1). Below the 50 hard-stop. |

Crawl vs sitemap: 93 crawled = 87 sitemap + 6 extras (apex https://uniquee-ws.com/contact link, 4 media/social-media pages, 1 404). The 2 Arabic-slug blog posts differ only by percent-encoding (sitemap encoded, crawl decoded); the EN one is flagged orphan.

## Recommendations
1. Add hreflang (ar/en/x-default) via xhtml:link in sitemap and/or page head.
2. Fix or remove links to /en/WebsiteDesignCompanyUAE (create page or 301).
3. Add /media and /services/social-media (AR+EN) if indexable.
4. Use real per-page lastmod; drop priority/changefreq.
5. Change robots.txt Sitemap to https://www.uniquee-ws.com/sitemap.xml; fix apex internal links.
6. Consolidate or enrich templated city pages (60%+ unique) before adding more.
