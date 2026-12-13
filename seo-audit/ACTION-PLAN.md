# Action plan: uniquee-ws.com

Every task lists its priority, surface, effort, dependencies, a verify/falsify check and a leading indicator.

## Quick wins (days 1-7)

| Priority | Task | Surface | Effort | Unblocks / depends on | Verify / falsify | Leading indicator |
|---|---|---|---|---|---|---|
| Critical | Lock down the Vercel staging host; fix SITE_URL in blog JSON-LD | Hosting/DNS | Low | Unblocks: clean Article schema | grep vercel.app on live pages = 0; staging returns 401 | Staging URLs absent from `site:vercel.app uniquee` results |
| High | Fix /en/WebsiteDesignCompanyUAE 404 and apex-host internal links | Codebase/CMS | Low | None | Re-crawl shows 0 × 4xx and 0 redirect hops | GSC 'Not found' count = 0 (once connected) |
| High | Deploy robots.txt with the www Sitemap line (fixes/03) | Codebase/CMS | Low | None | curl robots.txt | Sitemap fetched OK in GSC/Bing |
| High | Deploy 20 title/description rewrites (fixes/04); translate Arabic metadata and H1s on /en/ | Codebase/CMS | Low | None | Crawl: 0 duplicate descriptions, 0 Arabic in /en/ metadata | CTR in GSC by page (baseline once connected) |
| High | One H1 per page (city templates, 3 blog posts); fix the 163-char Saudi title | Codebase/CMS | Low | None | h1_count == 1 everywhere | n/a |
| High | Organization schema: live logo, sameAs, one @id; remove the duplicate entities (fixes/01) | Codebase/CMS | Low | Depends on: TO CONFIRM logo/LinkedIn | Rich Results Test: 0 errors | Logo/knowledge panel appears in brand SERP |
| High | Create Google Business Profile (service-area, Nasr City) and Bing Places; connect GSC + Bing Webmaster | Off-Site Accounts | Low | Unblocks: field data, link data, local pack | Profiles verified | Brand query shows GBP panel |
| Medium | Add the 4 missing pages to the sitemap; use real lastmod; drop priority/changefreq | Codebase/CMS | Low | None | Sitemap = crawl set | GSC indexed/submitted ratio |
| Medium | Replace the personal Gmail with a domain email sitewide (schema, footer, llms.txt) | Codebase/CMS | Low | Depends on: TO CONFIRM email | grep @gmail.com = 0 | n/a |

## Strategic investments (weeks 2-8)

| Priority | Task | Surface | Effort | Unblocks / depends on | Verify / falsify | Leading indicator |
|---|---|---|---|---|---|---|
| High | City pages: enrich the ~25 templated pages with local proof (case studies, local-currency pricing, FAQs from real clients), or consolidate/noindex the ones you can't enrich. No new city pages until done. | Codebase/CMS | High | Depends on: case-study material | Each kept page has ≥60% unique, substantive content and 1 H1; falsified if impressions on city pages stay flat after 8 weeks | Impressions per city URL |
| High | Resolve "شركة سيو" cannibalisation: /SEOCompanyEgypt as the target, homepage as the hub, retarget /blog/seo-company, reconcile USD/EGP pricing | Codebase/CMS | Medium | Depends on: pricing confirmation | One URL ranks for the head term | Average position of /SEOCompanyEgypt |
| High | E-E-A-T: named authors with bios and Person schema, BlogPosting schema, 3-5 case studies with numbers, a reconciled About-page claim set | Codebase/CMS | Medium | Unblocks: AI citability | Every post has an author and a date | Branded and author queries |
| High | Off-site entity: Clutch, GoodFirms, DesignRush, Sortlist and Yellow Pages EG/SA/UAE listings; LinkedIn Company Page; one canonical name; a review-request process | Off-Site Accounts | Medium | Depends on: GBP and name decision | 0 → ≥1 appearances in the 6 grounding queries on 2027-01-05 | Review count per month |
| Medium | Blog hub-and-spoke: 2 pillars (choosing an agency, SEO basics) with ≥3 contextual inlinks per spoke; new Arabic GEO/AEO and web-design clusters | Codebase/CMS | Medium | Depends on: cannibalisation fix | Every post has ≥5 inlinks | Non-brand informational impressions |
| Medium | Performance: correct next/image sizes, explicit dimensions, trimmed RSC payload; measure with PSI and CrUX once a key is added | Codebase/CMS | Medium | Depends on: Google API key | Mobile LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1 | PSI mobile score |
| Medium | Lowercase URL slugs with 301s from the mixed-case URLs; ASCII slug for the CSS blog post | Codebase/CMS | Medium | None | Old URLs 301 in one hop | Crawl errors |
| Medium | Fix bidi isolation of Latin terms in Arabic copy; shorten the /services/seo H1 so its CTA sits above the fold | Codebase/CMS | Low | None | Mobile screenshot shows the CTA above the fold | Contact clicks per session |
| Low | Security headers (CSP, X-Content-Type-Options, frame-ancestors, Referrer-Policy) and HSTS includeSubDomains; og:image per page | Hosting/DNS | Low | None | securityheaders.com grade | n/a |

## 30-day recheck protocol (2027-01-05)

1. Re-run the 6 grounding queries: شركة سيو في مصر; SEO company Egypt; شركة تصميم مواقع في مصر; best SEO agency Saudi Arabia; Unique uniquee-ws; uniquee-ws.com. Success means the site appears in at least 1 of 6.
2. Rich Results Test and validator.schema.org on the homepage, /services/seo and one blog post. Success means 0 errors and no vercel.app URLs.
3. `curl -sI https://marketing-beta-gold-30.vercel.app/` returns 401 or a noindex header.
4. Re-run `/seo audit`. Success means 0 × 4xx, 0 duplicate descriptions, h1_count == 1, and a health score of 68 or more.
5. GSC (once connected): the sitemap is fully processed and the 'Duplicate without user-selected canonical' count is 0.