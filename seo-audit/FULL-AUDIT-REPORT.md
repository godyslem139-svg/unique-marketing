# SEO Audit: uniquee-ws.com

Audit date: 2026-12-06 · Canonical URL: https://www.uniquee-ws.com/ · Business type: Agency (SEO / web design) with local service-area signals (Cairo HQ, Egypt + Gulf city pages)

## 1. Executive verdict

**SEO Health Score: 59/100.** The technical base is solid: the site is server-rendered Next.js with clean redirects, canonicals and hreflang. Two things hold it back. Search engines and AI assistants find almost nothing about the brand off-site, and the large set of city pages is mostly thin. None of the 6 AI-search checks surfaced the site, and the domain is missing from the Common Crawl link graph. About 25 templated city pages target Gulf cities with no local proof, and 37 pages share 3 meta descriptions.

**Biggest lever:** build off-site entity signals: a Google Business Profile, Clutch, GoodFirms and DesignRush profiles, one consistent brand name with `sameAs`, and reviews. Pair this with proof on the money pages: case studies, named authors and results.

**Top blockers:**
1. A public, indexable Vercel staging copy (`marketing-beta-gold-30.vercel.app`) is referenced as canonical, url and author in the live blog JSON-LD.
2. Doorway-pattern risk: 39 location URLs, about 25 of them thin templates for cities with no presence. The 60%+ unique-content gate applies.
3. Cannibalisation and metadata duplication around the head term "شركة سيو". Arabic metadata also appears on English pages.

## 2. Coverage and data limitations

| Item | Value |
|---|---|
| Pages crawled | 93 (92 × 200, 1 × 404; crawl complete, 0 errors) |
| Sitemap URLs | 87 (4 indexable pages missing from sitemap) |
| Tools used | render_page, crawl_site, sitemap_discovery, keyword_discover, transport_check, page_checks, content_quality, agentic_check, agent_ux_check, commoncrawl_graph, Playwright screenshots, WebSearch, curl spot-checks |
| Unavailable | GSC, GA4, CrUX, PageSpeed Insights (HTTP 429, no key), DataForSEO, Moz, Bing Webmaster, Lighthouse lab run (performance agent did not finish) |

- No GSC/GA4/CrUX credentials: no traffic, indexation or field Core Web Vitals data.
- Performance subagent did not finish and keyless PSI returned 429: Performance score (60) is an estimate from source inspection, not a measurement.
- Backlinks Tier 0 only: no referring-domain or anchor data.
- SERP observations come from WebSearch snippets (no ordered top 10, PAA hidden); keyword volumes are null.
- Crawl capped at 100 pages; 93 crawled, crawl complete with 0 errors.

## 3. Weighted score breakdown

| Category | Weight | Score | Weighted | Takeaway |
|---|---|---|---|---|
| Technical SEO | 22% | 75 | 16.5 | Strong base; staging leak, 404, URL casing, apex links |
| Content Quality | 23% | 52 | 12.0 | Thin templated city pages, no authors or proof, contradictory claims |
| On-Page SEO | 20% | 55 | 11.0 | Duplicate descriptions, H1 issues, cannibalisation, Arabic text on EN pages |
| Schema / Structured Data | 10% | 52 | 5.2 | 404 logo, staging URLs in blog schema, fragmented entities, no sameAs |
| Performance (CWV) | 10% | 60 | 6.0 | ESTIMATED, not measured: oversized images, 417 KB HTML |
| AI Search Readiness | 10% | 60 | 6.0 | Crawlers allowed, llms.txt OK; 0/6 grounding visibility |
| Images | 5% | 55 | 2.8 | Alt OK; logo 404, no og:image, no dimensions |
| **Total** | 100% | | **59** | |

Supplementary, not weighted: Local SEO 41/100, Sitemap 72/100, Agent-UX 96/100. The SXO gap score is about 57-58 on the money pages. Backlinks returned INSUFFICIENT DATA.

## 4. Keyword opportunities and questions

_Source: WebSearch fallback. Volume, difficulty and position are unmeasured, so they are null._

| Keyword | Cluster | Intent | Est. difficulty | Opportunity | Action | Target |
|---|---|---|---|---|---|---|
| شركة سيو في مصر | SEO agency - Egypt | commercial | High (Clutch ~148 Egypt listings, direct | Medium | Differentiate /SEOCompanyEgypt with proof (cases, pricing ranges); fix single H1/title | /SEOCompanyEgypt |
| شركة سيو في القاهرة | SEO agency - Egypt | commercial | High | Medium | Rewrite templated Cairo page to 60%+ unique content (districts, Nasr City office, cases) | /SEOCompanyCairo |
| شركة سيو في الإسكندرية | SEO agency - Egypt | commercial | Medium | High | Expand Alexandria page with local proof; interlink from Egypt hub | /SEOCompanyAlexandria |
| أفضل شركة تحسين محركات البحث في السعودية | SEO agency - KSA | commercial | High (self-promo listicles + SEO Sherpa, | Medium | Strengthen KSA/Riyadh/Jeddah pages with Saudi cases, Arabic reviews; one primary page per  | /SEOCompanySaudiArabia |
| شركة سيو في الرياض | SEO agency - KSA | commercial | High | Medium | Keep rich page; add case study and internal links from KSA hub | /SEOcompanyinRiyadh |
| شركة سيو في جدة | SEO agency - KSA | commercial | Medium | High | Standardise URL casing (/seocompanyjeddah); add case/proof | /seocompanyjeddah |
| SEO company Dubai | SEO agency - UAE | commercial | Very high (Clutch 20+ pages of Dubai age | Low | Do not chase head term; target Arabic + niche (Arabic SEO Dubai) instead; deepen Dubai pag | /en/SEOCompanyDubai |
| شركة سيو في الكويت | SEO agency - Kuwait | commercial | Medium (unverified) | High | Deepen thin Kuwait page; add Kuwait-specific FAQs/cases | /SEOCompanyKuwait |
| شركة تصميم مواقع في القاهرة | Web design | commercial | High (Yellow Pages, Clutch, Alex Up, Hol | Medium | Rewrite templated page; add portfolio proof and pricing ranges | /WebsiteDesignCompanyCairo |
| شركة تصميم مواقع في السعودية | Web design | commercial | High | Medium | Fix 163-char title; differentiate from Riyadh/Jeddah pages | /WebsiteDesignCompanySaudiArabia |
| Web design company UAE | Web design | commercial | High | Medium | Fix 404 /en/WebsiteDesignCompanyUAE first (14 inlinks) | /en/WebsiteDesignCompanyUAE |
| تصميم متجر إلكتروني (سلة / زد / ووردبريس) | E-commerce | commercial/transactional | Medium-high (Khamsat freelancer pages do | High | Create Gulf e-commerce service page + comparison post (Salla vs Zid vs WooCommerce) | NEW /services/ecommerce or blog |
| أسعار خدمات السيو / كم تكلفة السيو | SEO pricing | commercial investigation | Medium (results mostly foreign USD pages | High | Add EGP/SAR/AED ranges and package table to pricing post; keep primary target | /blog/seo-pricing |
| ما هو السيو SEO | SEO basics | informational | Very high (generic head term) | Low | Keep as basics spoke; add definitions + internal links; do not target head term alone | /blog/what-seo |
| كيف تختار شركة سيو موثوقة | Choosing agency | commercial investigation | Medium | High | Make pillar-quality; add H1/meta; link to city pages | /blog/trusted-seo-company |
| أسئلة تسأل لشركة السيو قبل التعاقد | Choosing agency | commercial investigation | Low-medium | High | Unique meta; link to trusted-seo-company and contact | /blog/questions-to-ask-seo-agency |
| السيو أم الإعلانات المدفوعة (SEO vs PPC) | SEO vs paid | commercial investigation | Medium-high (global content dominates in | High | Expand is-seo-right post or create dedicated Arabic SEO-vs-Ads post with timelines | /blog/is-seo-right-for-your-business |
| تحسين الظهور في ذكاء اصطناعي GEO / AEO بالعربي | AI search | informational/commercial | Medium (Gulf agencies like RankRush, Web | High | New pillar post + service page; the site already mentions 'ai search' (9 pages) | NEW /blog/geo-aeo-arabic-guide |
| بحث الكلمات المفتاحية بالعربي | SEO basics | informational | Medium | Medium | Fix missing H1; link from what-seo and services/seo | /blog/keyword-research-claude-semrush-guide |
| تصميم موقع باستخدام CSS | Web design (off-core) | informational | High (tutorial sites) | Low | Low fit with agency intent; keep but link to web-design service or consolidate | /blog/%D8%AA%D8%B5%D9%85%D9%8A%D9%85-%D9%85%D9%88%D9%82%D8%B9-%D8%A7%D9%84%D9%83%D8%AA%D8%B1%D9%88%D9%86%D9%8A-%D8%A8%D9%84%D8%BA%D8%A9-css |
| SEO agency services what does an SEO company do | SEO agency (EN) | informational/commercial | Medium | Medium | Expand thin post (925 words) and de-duplicate from seo-company | /en/blog/seo-agency-services |
| SEO company vs freelancer | Choosing agency (EN) | commercial investigation | Medium | High | Add comparison table; link into hub | /en/blog/seo-company-vs-freelancer |
| SEO company in Egypt | SEO agency - Egypt (EN) | commercial | High | Medium | Create/strengthen EN Egypt page parity (AR SEOCompanyEgypt exists; EN appears limited) | /en/SEOCompanyEgypt |
| باك لينك / بناء الروابط شركة | Backlinks | commercial | Medium-high | Medium | No dedicated content seen in blog; build service explainer | NEW /services/backlinks or blog |

**Questions** (Question-mining fallback (live Google PAA box hidden in WebSearch))

| Question | Type | Stage | Answered on site | Target |
|---|---|---|---|---|
| كم تكلفة خدمات السيو في مصر والخليج؟ | inferred_question | consideration | partial (blog/seo-pricing; no EGP/SAR/AED check) | /blog/seo-pricing |
| كم يستغرق ظهور نتائج السيو؟ | inferred_question | consideration | partial | /blog/is-seo-right-for-your-business |
| ما الفرق بين السيو والإعلانات المدفوعة؟ | inferred_question | consideration | partial | /blog/is-seo-right-for-your-business |
| كيف أختار شركة سيو موثوقة؟ | inferred_question | decision | yes | /blog/trusted-seo-company |
| هل أحتاج شركة سيو أم مستقل؟ | inferred_question | consideration | yes | /blog/seo-company-vs-freelancer |
| ما هو السيو وكيف يعمل؟ | inferred_question | awareness | yes | /blog/what-seo |
| كيف أظهر في إجابات ChatGPT وAI Overviews؟ | inferred_question | awareness | no | NEW GEO/AEO guide |
| ما الفرق بين SEO وGEO وAEO؟ | inferred_question | awareness | no | NEW GEO/AEO guide |
| كم تكلفة تصميم متجر إلكتروني؟ | inferred_question | consideration | no | NEW e-commerce page |
| سلة أم زد أم ووردبريس لمتجري؟ | autocomplete_or_forum | consideration | no | NEW comparison post |
| كيف أعرف أن شركة السيو تنفذ ما وعدت به؟ (أخطاء التعاقد) | inferred_question | decision | yes | /blog/common-mistakes-hiring-seo-agency |
| كيف يتم بحث الكلمات المفتاحية للمواقع العربية؟ | inferred_question | awareness | yes | /blog/keyword-research-claude-semrush-guide |

## 5. Competitor snapshot and content gaps

Selection: Organic results seen on WebSearch for 'أفضل شركة تحسين محركات البحث في السعودية', 'شركة سيو في مصر', 'شركة تصميم مواقع في القاهرة' and GEO/AEO queries; observations come from search snippets only (competitor pages not fetched, so depth/schema not verified).

Competitors: SEO Sherpa (seosherpa.com), Holool2030 (holool2030.com), RankRush KSA (rankrushksa.com)

| Gap | Type | Stage | Format | Priority | Effort |
|---|---|---|---|---|---|
| GEO/AEO (AI search visibility) in Arabic | competitor/format gap | awareness-consideration | pillar guide + service page | High | Medium |
| Industry SEO verticals (real estate, clinics, e-commerce, shipping) | topic gap | consideration | service-vertical landing pages | High | High |
| Local-currency SEO pricing (EGP/SAR/AED) and packages | commercial gap | consideration-decision | expanded pricing page + table | High | Low |
| Case studies and portfolio proof | trust/E-E-A-T gap | decision | 3-5 case studies with metrics | High | Medium |
| E-commerce store design (Salla/Zid/WooCommerce) for Gulf | topic gap | consideration | service page + comparison post | Medium | Medium |
| Backlinks / link building explainer | service-content gap | awareness | guide + service page | Medium | Low |
| Technical/local SEO for Arabic (RTL, hreflang, Google Business Profile) | topic gap | awareness | guides | Medium | Medium |
| SEO vs paid ads decision content (AR) | comparison gap | consideration | dedicated post | Medium | Low |
| Web design cluster content (WordPress vs Next.js, cost, timeline) | topic gap | consideration | 3 posts | Medium | Medium |
| Unique meta descriptions/H1 on all 24 posts | on-page | all | fix templates | High | Low |

## 6. AI search, agent readiness and entity consistency

- **Crawlers:** robots.txt allows everything, so every AI search, training and user agent is permitted. There is no Content-Signal line. The `Sitemap:` line points at the apex host.
- **llms.txt:** present, about 10 KB and well-formed. It publishes a personal Gmail address, and two blog links in it redirect.
- **Agent readiness:** the Lighthouse Agentic fraction is unavailable because PSI returned 429. The agent-UX heuristic scores 96/100. Markdown delivery, WebMCP and `/.well-known` files are absent, and those are optional.
- **Search & Entity Grounding Check (WebSearch Proxy), 2026-12-06:** 6 queries; the site appeared in 0 and was cited in 0. Brand queries resolved to unrelated technical 'unique' terms. Category queries were dominated by clutch.co, goodfirms.co, themanifest.com, techbehemoths.com, designrush.com. Recheck on 2027-01-05.
- **Off-site entity:** the name appears as Unique, UNIQUE, Unique Agency and UNIQUE Digital Agency. Handles differ across Facebook, Instagram and YouTube. LinkedIn links to a personal `/in/` profile. There is no GBP and no directory listings. The Organization schema has no `sameAs`.

## 7. Top copy-paste fixes

1. **Lock down staging.** Turn on Vercel Deployment Protection, or send `X-Robots-Tag: noindex` on `*.vercel.app`. Set the production `SITE_URL` so the blog JSON-LD uses `https://www.uniquee-ws.com`.
2. **robots.txt** (`fixes/03-robots-or-llms.txt`):
```
User-agent: *
Allow: /
Sitemap: https://www.uniquee-ws.com/sitemap.xml
```
3. **Organization schema** (`fixes/01-organization-schema.jsonld`): a live logo URL, one `@id`, and the `sameAs` Facebook, Instagram and YouTube profiles. The personal Gmail address and the guessed geo point are removed.
4. **Metadata:** 20 rewritten titles and descriptions in `fixes/04-titles-and-descriptions.csv`.
5. **The 404:** create `/en/WebsiteDesignCompanyUAE`, or 301 it to the closest English UAE page. Also change the apex-host internal links (`uniquee-ws.com/contact`) to `www`.

## 8. Category findings

### Technical SEO: 75/100

**What works:** HTTPS (TLS 1.3); http→https and apex→www are single 308 hops; Server-rendered HTML with full content and JSON-LD; Self-referencing canonicals; reciprocal hreflang ar/en/x-default on the homepage (verified); Real 404 with noindex for unknown URLs; Valid 87-URL sitemap, all 200 and self-canonical

| Severity | Finding | Recommendation | Effort | Surface |
|---|---|---|---|---|
| High | **Staging deployment publicly indexable and referenced by live blog schema**. https://marketing-beta-gold-30.vercel.app/ returns HTTP 200, self-canonicalises to the vercel host and emits conflicting robots metas ('noindex' and 'index, follow'). Live blog posts (e.g. /blog/seo-pricing) embed Article/Breadcrumb JSON-LD whose url, mainEnti | Protect the Vercel preview (Vercel Deployment Protection or X-Robots-Tag: noindex on non-production hosts) and set the production site URL env var so all JSON-LD/canonicals use https://www.uniquee-ws.com. | Low | Hosting/DNS |
| High | **/en/WebsiteDesignCompanyUAE returns 404 with 14 internal inlinks**. curl 404; AR counterpart exists; crawl-summary status 404 x1 | Create the EN page or 301/remove the 14 links and sitemap/hreflang references. | Medium | Codebase/CMS |
| High | **No hreflang alternates for AR/EN pairs**. No hreflang alternates for AR/EN pairs | See findings/sitemap.md. | Low | Codebase/CMS |
| High | **/en/WebsiteDesignCompanyUAE 404 with 14 inlinks**. /en/WebsiteDesignCompanyUAE 404 with 14 inlinks | See findings/sitemap.md. | Low | Codebase/CMS |
| Medium | **Case-sensitive, inconsistently cased URLs**. /seocompanyjeddah 200 but /SEOCompanyJeddah 404; sitemap mixes /SEOCompanyUAE, /SEOcompanyinRiyadh, /seocompanyjeddah | Move to lowercase kebab-case slugs, 301 old and case variants (middleware lowercase redirect). | Medium | Codebase/CMS |
| Medium | **Arabic percent-encoded blog slug (also under /en/blog)**. /blog/%D8%AA%D8%B5%D9%85... (and /en/blog/ same Arabic slug) | Use a short Latin or transliterated slug; EN version needs an English slug; 301 the old one. | Medium | Codebase/CMS |
| Medium | **Internal links and robots Sitemap line point to apex host**. crawl: uniquee-ws.com/contact -> 308 -> www; robots.txt Sitemap: https://uniquee-ws.com/sitemap.xml; cert covers only www (covers_sibling=false) | Use www absolute URLs in links and robots.txt; add apex to cert SAN or keep redirect at edge (apex 308 works now). | Medium | Codebase/CMS |
| Medium | **49/49 images lack width/height (CLS risk); 417KB homepage HTML, 5042 words**. page_checks images-missing-dimensions; /_next/image w=1920 for all | Add width/height or fill+sizes; priority on LCP image; use smaller w via sizes. | Medium | Codebase/CMS |
| Medium | **Blog meta descriptions duplicated across 24 posts; 2 posts with 0 H1**. crawl-summary duplicate_descriptions | Per-post generateMetadata description; add H1 to seo-company and keyword-research posts. | Medium | Codebase/CMS |
| Medium | **4 crawled pages missing from sitemap**. 4 crawled pages missing from sitemap | See findings/sitemap.md. | Low | Codebase/CMS |
| Medium | **Location pages templated; 60% unique gate**. Location pages templated; 60% unique gate | See findings/sitemap.md. | Low | Codebase/CMS |
| Low | **Missing og:image**. page_checks missing-og-image | Add 1200x630 og:image per page. | Low | Codebase/CMS |
| Low | **Security headers missing: CSP, X-Content-Type-Options, X-Frame-Options/frame-ancestors; HSTS lacks includeSubDomains/preload; no Referrer/Permissions-Policy**. transport_check.py | Set in next.config headers(). | Low | Hosting/DNS |
| Low | **404 page emits both noindex and 'index, follow' robots metas**. curl /nonexistent-xyz: 404 status, meta robots noindex plus index, follow | Remove the default index meta from not-found rendering (status 404 already protects). | Low | Codebase/CMS |
| Low | **Canonical for homepage has no trailing slash and /en/ 308s to /en**. canonical https://www.uniquee-ws.com; consistent with sitemap | None needed; keep consistent. | Low | Codebase/CMS |
| Low | **lastmod 72% identical build timestamp**. lastmod 72% identical build timestamp | See findings/sitemap.md. | Low | Codebase/CMS |
| Low | **robots.txt sitemap on apex host**. robots.txt sitemap on apex host | See findings/sitemap.md. | Low | Codebase/CMS |
| Info | **IndexNow not implemented**. /indexnow.txt 404 | Optional for Bing/Yandex/Naver: host key file and ping on publish. Google ignores it. | Low | Codebase/CMS |
| Info | **Passes**. TLS1.3 valid 61 days to expiry (renewal auto); http->https 308 one hop; apex->www 308 one hop; hreflang ar/en/x-default reciprocal on / and /en; self canonicals; viewport OK; SSR HTML contains full content (5042 words, JSON-LD valid); sitemap 87 URLs valid; ll | - | Low | Codebase/CMS |
| Info | **priority/changefreq present**. priority/changefreq present | See findings/sitemap.md. | Low | Codebase/CMS |

### Content Quality: 52/100

**What works:** Flagship pages (Egypt, UAE, Saudi, Riyadh, Jeddah) are deep (4,000-5,400 words); Templated city pages pass the 60% wording-uniqueness gate (91-99% unique 5-grams); Specific pricing published on service and Egypt pages

| Severity | Finding | Recommendation | Effort | Surface |
|---|---|---|---|---|
| Critical | **Doorway-page risk: ~25 templated city pages (450-1300 words) for cities without physical…**. Doorway-page risk: ~25 templated city pages (450-1300 words) for cities without physical presence | Consolidate/noindex or enrich with unique local content; do not imply offices | Medium | Codebase/CMS |
| Critical | **No GBP signals (no Maps embed/link/review widget)**. No GBP signals (no Maps embed/link/review widget) | Create/verify GBP, add link and hasMap | Medium | Off-Site Accounts |
| High | **37 pages share 3 descriptions: 13 EN city pages carry the Arabic SEO-agency description…**. 37 pages share 3 descriptions: 13 EN city pages carry the Arabic SEO-agency description 'شركة سيو متخصصة...' (including EN web design pages), 12 AR + 12 EN blog posts share one generic description each | Unique descriptions; see metadata-rows.csv | Medium | Codebase/CMS |
| High | **EN pages contain Arabic: 13 meta descriptions, en/WebsiteDesignCompanyKuwait H1 in…**. EN pages contain Arabic: 13 meta descriptions, en/WebsiteDesignCompanyKuwait H1 in Arabic, en/blog/seo-agency-services H1 in Arabic | Translate/localize | Medium | Codebase/CMS |
| High | **Contact (62/65 words), media (35/38), portfolio (166/160) are thin; portfolio has no…**. Contact (62/65 words), media (35/38), portfolio (166/160) are thin; portfolio has no named client, case study or result | Add case studies with named clients/metrics, testimonials, contact form details, office hours, map; media needs transcripts/captions | Medium | Codebase/CMS |
| High | **No named author, bio, credentials or dates on any blog post; no Article/BlogPosting or…**. No named author, bio, credentials or dates on any blog post; no Article/BlogPosting or Person schema; author meta = 'UNIQUE Digital Agency'; About page has no team names/photos; claims (15+ years since 2011, 850+ projects, 99% satisfaction, 1,200 keywords) uns | Named expert authors with bios, datePublished/dateModified, reviewer, verifiable case studies | Medium | Codebase/CMS |
| High | **Stats conflict: About says 99% satisfaction and 850+ projects; /SEOCompanyCairo says 98%…**. Stats conflict: About says 99% satisfaction and 850+ projects; /SEOCompanyCairo says 98% satisfaction and +150 first-page sites, +300% traffic (unsourced); home/about 'Egypt-Gulf' vs per-city identical claims | Single source of truth for claims; cite evidence | Medium | Codebase/CMS |
| High | **Incomplete address (no street) and geo 30.0444,31.2357 is central Cairo, 4 decimals**. Incomplete address (no street) and geo 30.0444,31.2357 is central Cairo, 4 decimals | Full address, 5-decimal accurate geo | Medium | Codebase/CMS |
| High | **Gmail address in schema on all pages; second WhatsApp number not in schema**. Gmail address in schema on all pages; second WhatsApp number not in schema | Domain email; add to contactPoint | Medium | Codebase/CMS |
| High | **No aggregateRating/reviews/third-party review profiles**. No aggregateRating/reviews/third-party review profiles | Build Google, Clutch, Trustpilot reviews | Medium | Off-Site Accounts |
| Medium | **~24 templated city pages (450-1300 words) are lexically unique but generic: same section…**. ~24 templated city pages (450-1300 words) are lexically unique but generic: same section skeleton, emoji bullets, no local case studies, addresses, client names or market data; 14 inlinks each (footer only). Flagship pages (Egypt/UAE/KSA/Riyadh/Jeddah) 4000-55 | Consolidate weak Cairo/Alexandria/Dubai/Sharjah/Kuwait pages or add 800+ words local proof each; do not add more city pages | Medium | Codebase/CMS |
| Medium | **Templated city pages have 2-5 H1s (SEOCompanySharjah 5, WD Sharjah 5, WD…**. Templated city pages have 2-5 H1s (SEOCompanySharjah 5, WD Sharjah 5, WD Cairo/Dubai/Kuwait 4); blog seo-company, keyword-research-claude-semrush-guide and CSS design post have 0 H1 (AR+EN); en/blog/seo-agency-services H1 in wrong language | Exactly one H1 per page | Medium | Codebase/CMS |
| Medium | **/WebsiteDesignCompanySaudiArabia title is 163 chars and identical to its meta…**. /WebsiteDesignCompanySaudiArabia title is 163 chars and identical to its meta description; 13 SEO/WD AR city titles share suffix 'تصدر نتائج بحث جوجل وزيادة المبيعات'; EN WD city titles 66-74 chars (truncated); en/blog/is-seo-right title 94 chars; Arabic title | Rewrite, keep <=60 chars | Medium | Codebase/CMS |
| Medium | **12 posts per language, 925-3800 words, but 'seo-agency-services' (942) and 'what-seo'…**. 12 posts per language, 925-3800 words, but 'seo-agency-services' (942) and 'what-seo' (1072) are short for head terms; blog inlinks 1-6 (near-orphans), a CSS tutorial and Claude/Semrush guide are off-topic for service-buying intent; topical overlap/cannibalisa | Merge overlapping posts, add internal links from service/city pages, add first-hand data | Medium | Codebase/CMS |
| Medium | **/en/WebsiteDesignCompanyUAE returns 404 (14 inlinks) while AR counterpart exists**. /en/WebsiteDesignCompanyUAE returns 404 (14 inlinks) while AR counterpart exists | Restore or 301 | Medium | Codebase/CMS |
| Medium | **No sameAs, openingHoursSpecification; city pages share identical schema without…**. No sameAs, openingHoursSpecification; city pages share identical schema without areaServed city | Add them | Medium | Codebase/CMS |
| Medium | **404 /en/WebsiteDesignCompanyUAE; 163-char AR title; inconsistent slugs**. 404 /en/WebsiteDesignCompanyUAE; 163-char AR title; inconsistent slugs | Fix | Medium | Codebase/CMS |
| Medium | **Citations unverified**. Citations unverified | Build regional directories | Medium | Codebase/CMS |
| Low | **Strong: FAQ sections, question headings, answer-first lists, service pages 1800-2300…**. Strong: FAQ sections, question headings, answer-first lists, service pages 1800-2300 words. Weak: no dated/sourced statistics, no named entities/authors, no llms.txt evaluated here, claims unattributed | Add citations, definitions, dated stats, author entities | Medium | Codebase/CMS |
| Info | **FAQPage on many pages: rich results retired May 2026; keep only for content value**. FAQPage on many pages: rich results retired May 2026; keep only for content value |  | Medium | Codebase/CMS |
| Info | **Services pages (1800-2300 words) meet the 800-word floor; pricing pages (934-959 words)…**. Services pages (1800-2300 words) meet the 800-word floor; pricing pages (934-959 words) fine; homepage 4994 words |  | Medium | Codebase/CMS |
| Info | **FAQPage rich results retired May 2026**. FAQPage rich results retired May 2026 | none | Medium | Codebase/CMS |

### On-Page SEO: 55/100

**What works:** Titles mostly 45-60 chars; Clear URL-level service and city targeting; Full AR/EN parity

| Severity | Finding | Recommendation | Effort | Surface |
|---|---|---|---|---|
| High | **Keyword cannibalisation for 'شركة سيو' across 4 URLs**. /, /services/seo, /SEOCompanyEgypt and /blog/seo-company all target 'شركة سيو'. /blog/seo-company is informational, has no H1 and only 2 inlinks; /services/seo prices in USD ($250/mo) while /SEOCompanyEgypt prices in EGP (from 7,500). | Make /SEOCompanyEgypt the single commercial target; homepage = brand hub with keyword H1 linking to it; retarget /blog/seo-company to 'how to choose an SEO company'; differentiate /services/seo as methodology page and re | Medium | Codebase/CMS |
| High | **37 pages share only 3 meta descriptions**. 12 AR + 12 EN blog posts share one generic description per language; 13 EN city pages carry the Arabic SEO-agency description. | Write unique descriptions; 20 ready rows in fixes/04-titles-and-descriptions.csv. | Low | Codebase/CMS |
| High | **Arabic text on English pages**. 13 EN meta descriptions plus the H1 on /en/WebsiteDesignCompanyKuwait and /en/blog/seo-agency-services are in Arabic. | Translate EN metadata/H1s; add a build-time check that /en/* metadata contains no Arabic script. | Low | Codebase/CMS |
| High | **Broken internal link target /en/WebsiteDesignCompanyUAE (404, 14 inlinks)**. Linked from 14 pages; AR equivalent exists. | Create the EN page or 301 to /en/WebsiteDesignCompanyEgypt-equivalent UAE page; fix nav link. | Low | Codebase/CMS |
| Medium | **Multiple H1s on templated city pages; 0 H1 on 3 blog posts**. Templated SEOCompany/WebsiteDesignCompany city pages carry 2-5 H1s; /blog/seo-company and /blog/keyword-research-claude-semrush-guide (AR+EN) have none. | One descriptive H1 per page; demote section headings to H2. | Low | Codebase/CMS |
| Medium | **Blog posts are near-orphans (1-6 inlinks)**. Blog posts receive 1-6 internal links versus 44-52 for nav pages. | Build hub-and-spoke clusters (findings/cluster.md): each spoke ≥3 contextual inlinks + pillar link both ways. | Medium | Codebase/CMS |
| Medium | **Title issues on WebsiteDesignCompanySaudiArabia and templated city pages**. AR /WebsiteDesignCompanySaudiArabia title is 163 chars and identical to its description; templated city pages share the suffix 'تصدر نتائج بحث جوجل وزيادة المبيعات'. | Rewrite titles to ≤60 chars with unique value proposition per city. | Low | Codebase/CMS |

### Schema / Structured Data: 52/100

**What works:** Valid @context, absolute URLs, ISO dates; ProfessionalService type with consistent phone/address; BreadcrumbList and Service on rich pages

| Severity | Finding | Recommendation | Effort | Surface |
|---|---|---|---|---|
| Critical | **Logo/image https://www.uniquee-ws.com/logo.png returns 404 (live asset /logo.webp)**. Logo/image https://www.uniquee-ws.com/logo.png returns 404 (live asset /logo.webp) | See fixes/01-organization-schema.jsonld, fixes/02-page-schema.jsonld and findings/schema.md. | Low | Codebase/CMS |
| Critical | **No Article/BlogPosting in DOM on blog posts; Article JSON-LD exists only in RSC payload…**. No Article/BlogPosting in DOM on blog posts; Article JSON-LD exists only in RSC payload string with staging domain marketing-beta-gold-30.vercel.app (canonical, author url, @id) | See fixes/01-organization-schema.jsonld, fixes/02-page-schema.jsonld and findings/schema.md. | Low | Codebase/CMS |
| High | **Duplicate/unlinked entities: second ProfessionalService on Egypt page, bare Organization…**. Duplicate/unlinked entities: second ProfessionalService on Egypt page, bare Organization provider on Service | See fixes/01-organization-schema.jsonld, fixes/02-page-schema.jsonld and findings/schema.md. | Low | Codebase/CMS |
| High | **Organization has no sameAs despite social links**. Organization has no sameAs despite social links | See fixes/01-organization-schema.jsonld, fixes/02-page-schema.jsonld and findings/schema.md. | Low | Codebase/CMS |
| Medium | **Templated location pages lack BreadcrumbList/Service; geo generic Cairo; personal Gmail…**. Templated location pages lack BreadcrumbList/Service; geo generic Cairo; personal Gmail in schema; unverifiable priceRange | See fixes/01-organization-schema.jsonld, fixes/02-page-schema.jsonld and findings/schema.md. | Low | Codebase/CMS |
| Medium | **Identical full entity graph repeated on all ~87 pages**. Identical full entity graph repeated on all ~87 pages | See fixes/01-organization-schema.jsonld, fixes/02-page-schema.jsonld and findings/schema.md. | Low | Codebase/CMS |
| Info | **FAQPage present on location/service pages; no Google rich result since 2026-05-07**. FAQPage present on location/service pages; no Google rich result since 2026-05-07 | See fixes/01-organization-schema.jsonld, fixes/02-page-schema.jsonld and findings/schema.md. | Low | Codebase/CMS |

### Performance (CWV): 60/100

**What works:** TTFB 0.55 s on homepage (single sample); Static Next.js assets with immutable caching; Fonts preloaded

| Severity | Finding | Recommendation | Effort | Surface |
|---|---|---|---|---|
| Medium | **All 49 homepage images lack width/height; images requested at w=1920-3840**. next/image used with fill + sizes='100vw', so the logo (80px display) is fetched at w=3840 and content images at w=1920. CLS and LCP risk. | Set accurate sizes (e.g. sizes='80px' for logo) and explicit dimensions/aspect-ratio boxes. | Low | Codebase/CMS |
| Medium | **Homepage HTML is 417 KB (RSC payload)**. TTFB 0.55 s, but the document carries the full RSC payload for ~5,000 words plus 12 script tags. | Trim duplicated JSON-LD/RSC payload, lazy-load below-fold sections. | Medium | Codebase/CMS |
| Info | **Performance lab measurement not completed**. The performance subagent did not finish and keyless PageSpeed Insights returned HTTP 429. No LCP/INP/CLS values were measured; the category score is an estimate from source inspection. | Add a free Google API key (PSI + CrUX) and re-run /seo google or /seo technical. | Low | Off-Site Accounts |

### AI Search Readiness: 60/100

**What works:** All AI search and training crawlers allowed; llms.txt present (≈10 KB) and well-formed; Agent-UX heuristic 96/100: 132 interactive nodes, none unnamed

| Severity | Finding | Recommendation | Effort | Surface |
|---|---|---|---|---|
| High | **Brand not found in 0/6 grounding queries**. Search & Entity Grounding Check (WebSearch Proxy, 2026-12-06): site appeared/cited in 0 of 6 Arabic and English queries; category queries return Clutch, GoodFirms, The Manifest, TechBehemoths, DesignRush. | Create directory profiles (Clutch, GoodFirms, DesignRush, Sortlist) and GBP; standardise entity name. | Medium | Off-Site Accounts |
| Medium | **robots.txt Sitemap line uses apex host**. Sitemap: https://uniquee-ws.com/sitemap.xml redirects to www canonical host. | Change to https://www.uniquee-ws.com/sitemap.xml (see fixes/03-robots-or-llms.txt). | Low | Codebase/CMS |
| Medium | **Inconsistent entity name and handles**. Name variants: Unique, UNIQUE Digital Agency, Unique Agency; handles uniquews / unique.ws_ / unique_ws; LinkedIn link is a personal /in/ profile; Organization schema has no sameAs. | Pick one canonical name (e.g. 'UNIQUE Digital Agency'), add sameAs, create a LinkedIn Company Page. | Low | Off-Site Accounts |
| Medium | **Personal Gmail published in schema, footer and llms.txt**. A personal-looking Gmail address is the only email on the site. | Use a domain email (e.g. info@uniquee-ws.com). | Low | Codebase/CMS |
| Low | **One input without accessible label**. Agent-UX check found 1 input lacking label/aria-label (score 96/100). | Add a label or aria-label to the input. | Low | Codebase/CMS |
| Low | **llms.txt format hygiene**. llms.txt passes Lighthouse but has non-link Website line, nonstandard Optional heading, 2 Arabic-slug links returning 308, personal gmail published. | Apply optional edits in fixes/03-robots-or-llms.txt; confirm the email and prices are intended. | Low | Codebase/CMS |
| Info | **No Content-Signal or named AI groups**. All AI agents fall through to User-agent: *; all training, search and user agents are allowed. Content-Signal is a draft preference. | Decide policy; optional Content-Signal line. | Low | Codebase/CMS |
| Info | **Markdown, WebMCP, ai-catalog.json absent**. Opportunities only; drafts/proposals. | Optional. | Low | Codebase/CMS |

### Images: 55/100

**What works:** 0 images missing alt text in crawl; WebP served through next/image

| Severity | Finding | Recommendation | Effort | Surface |
|---|---|---|---|---|
| High | **Organization logo URL returns 404**. Schema logo https://www.uniquee-ws.com/logo.png → 404; live file is /logo.webp. | Point logo to a live PNG/SVG ≥112×112 (fix in 01-organization-schema.jsonld). | Low | Codebase/CMS |
| High | **/services/seo: Bidi scrambling of Latin terms in Arabic hero paragraph and card (AI…**. Bidi scrambling of Latin terms in Arabic hero paragraph and card (AI Overviews / Perplexity / ChatGPT) | See findings/visual.md. | Low | Codebase/CMS |
| Medium | **Money pages are image-light**. /SEOCompanyEgypt and /WebsiteDesignCompanyEgypt carry 2 images; no portfolio screenshots or result charts. | Add real project screenshots and result graphs with descriptive alt. | Medium | Codebase/CMS |
| Medium | **/services/seo: Primary CTAs below fold on mobile and cut off on desktop due to 5-6 line H1**. Primary CTAs below fold on mobile and cut off on desktop due to 5-6 line H1 | See findings/visual.md. | Low | Codebase/CMS |
| Medium | **/services/seo: Double stacked header and duplicate English toggle on mobile; sub-header…**. Double stacked header and duplicate English toggle on mobile; sub-header CTA wraps to 3 lines | See findings/visual.md. | Low | Codebase/CMS |
| Low | **No og:image on homepage**. Social shares render without an image. | Add a 1200×630 og:image per key page. | Low | Codebase/CMS |

### Supplementary: search experience (SXO)

"شركة سيو" is cannibalised across /, /services/seo, /SEOCompanyEgypt, /blog/seo-company. The recommended target is **/SEOCompanyEgypt**. SXO gap scores: /SEOCompanyEgypt 58, /WebsiteDesignCompanyEgypt 58, / 57. Persona scores: price-comparing SME owner 74, skeptical e-commerce manager 62, Gulf buyer 55, beginner learner 50, agency-list shopper 58, web design buyer 66.

### Supplementary: backlinks

Domain not present in Common Crawl host graph (cc-main-2026-sep-oct-nov); absence of evidence, not proof of zero links. Connect Bing Webmaster Tools (free) or Moz to get a real link profile.

Detailed specialist notes are in `findings/*.md`. Screenshots are in `screenshots/`.
