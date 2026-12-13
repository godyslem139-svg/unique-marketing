# SXO Findings: uniquee-ws.com (2026-12-06)

SXO Gap Score is separate from the SEO Health Score.

## Primary finding: intent cannibalization and a homepage mismatch
Four URLs compete for "شركة سيو":
| URL | Title focus | Words | Inlinks | Notes |
|---|---|---|---|---|
| / | "شركة سيو خدمات تحسين محركات البحث SEO" | 4994 | 52 | H1 is generic ("تُحوْل أفكارك إلى نجاح رقمي...") with no SEO keyword. Page is a multi-service agency hub. |
| /services/seo | "خدمة تحسين محركات البحث SEO" | 1998 | 46 | Service page with Service schema. $250/mo pricing, which conflicts with the EGP pricing on /SEOCompanyEgypt. |
| /SEOCompanyEgypt | "شركة سيو في مصر" | 4349 | 17 | Strongest keyword-aligned page. Pricing starts at 7,500 EGP. |
| /blog/seo-company | "أفضل شركة سيو..." | 1216 | 2 | Zero H1. Generic meta description. Informational guide, so it competes on the wrong intent. |

Recommendation:
- Make the homepage the brand and hub page. Give it an H1 that carries "شركة سيو", and link prominently to /SEOCompanyEgypt.
- Make /SEOCompanyEgypt the single target for "شركة سيو" and "شركة سيو في مصر". Raise its inlinks from 17 to 40 or more, using the homepage, the nav and the blog.
- Retarget /blog/seo-company to an informational angle, for example "how to choose an SEO company" or a comparison. Add an H1 and a unique meta description. Point a contextual link at /SEOCompanyEgypt.
- Differentiate /services/seo as the service and methodology page. Reconcile the USD and EGP pricing.
- Do not use canonical consolidation, because the pages serve different roles.

## SERP evidence (WebSearch, Google PAA boxes hidden)
Confidence is LOW to MEDIUM. WebSearch returned no ordered top 10, so this is a qualitative sample of about 15 distinct results.
- "شركة سيو": promotional pages and agency landing pages (calameo, hackmd, Google Docs, LinkedIn company page, llmrefs keyword page). Dominant type is the agency service/landing page (about 60% of the sample), with informational "what is an SEO company" guides second.
- "شركة سيو في مصر ... أسعار": directories and listicles dominate (Clutch, GoodFirms), plus agency pages (SEO Sherpa, VOCTOS). Dominant type is the directory/comparison list (about 60%).
- "شركة تصميم مواقع في مصر": directories (Yellow Pages Egypt, Clutch) plus agency pages (holool2030). Dominant type is the directory (about 55%).

| Feature | Observed |
|---|---|
| AI Overview | Not determinable |
| Featured snippet | Not determinable |
| PAA | Hidden. Fallback below. |
| Video/Image packs | Not observed |
| Local pack | Likely for "في مصر" and Cairo queries, unverified. Maps is mentioned in the page's own copy. |
| Discussions/Forums | Not observed |
| Related searches | Price/packages ("أسعار"), best company ("أفضل") |

Question-mining fallback (live Google PAA box hidden in WebSearch), inferred from result snippets and query modifiers:
- How much does an SEO company cost in Egypt?
- How do I choose a reliable SEO company?
- What services does an SEO company provide?
- What is the difference between an SEO company and a freelancer?
- How long until SEO results appear?

## Page-type mismatch
| Page | Page type | SERP dominant | Severity |
|---|---|---|---|
| / | Agency hub (multi-service) | Agency service page | MEDIUM. Wrong H1 and a multi-service focus dilute the keyword. |
| /SEOCompanyEgypt | Agency landing page (service, local) | Directory/comparison, plus agency pages | MEDIUM. Landing page is viable, but no list-style or comparison elements, only 2 images, and no visible third-party reviews. |
| /WebsiteDesignCompanyEgypt | Agency landing page | Directory, plus agency pages | MEDIUM. Same gaps. Directories dominate, so ranking needs strong proof (portfolio, clients). |
| /blog/seo-company | Informational guide | Agency page | HIGH for the "شركة سيو" head term, but acceptable if it is retargeted to informational queries. |

## User stories (each tied to a SERP signal)
1. Consideration: "As a store owner in Egypt, I want to compare SEO companies by price, so I can shortlist." Signal: Clutch/GoodFirms lists and the "أسعار" modifier.
2. Decision: "As a manager, I want proof of past results (Search Console screenshots, case studies), so I can trust the claims." Signal: the SERP is full of self-promotional pages with no independent verification.
3. Awareness: "As a first-time business owner, I want to know what an SEO company does." Signal: "What is an SEO company" guides in the results.
4. Decision: "As a Gulf buyer, I want a local office and WhatsApp contact." Signal: "في مصر" local modifiers and the Cairo address.
5. Consideration: "As a business owner, I want to see portfolio samples for web design." Signal: directory profiles for web design emphasize reviews and projects.

## SXO Gap Score
| Dimension | /SEOCompanyEgypt | /WebsiteDesignCompanyEgypt | Homepage |
|---|---|---|---|
| Page type (15) | 10 | 10 | 7 |
| Content depth (15) | 13 | 13 | 11 |
| UX signals (15) | 9 | 9 | 8 |
| Schema (15) | 12 | 12 | 9 |
| Media (15) | 4 (2 images) | 4 | 11 (49 images) |
| Authority (15) | 6 | 6 | 7 |
| Freshness (10) | 4 | 4 | 4 |
| Total (100) | 58 | 58 | 57 |

Evidence for the schema scores:
- Egypt pages carry BreadcrumbList and FAQPage. FAQPage is Info only, since FAQ rich results were retired in May 2026.
- No Service or AggregateRating schema is present on the Egypt pages.
- The homepage has no BreadcrumbList.

UX, authority and freshness are estimates from crawl data only, because the pages were not rendered or reviewed visually. The authority and freshness scores in particular have thin support.

## Persona scoring (Relevance, Clarity, Trust, Action; 25 each)
| Persona | /SEOCompanyEgypt | Weakest area | Fix |
|---|---|---|---|
| Price-comparing SME owner | 74 | Clarity | Add a visible price table (7,500 EGP). Reconcile it with the USD pricing on /services/seo. |
| Skeptical e-commerce manager | 62 | Trust | Add named case studies, client logos, and Search Console screenshots as images. Only 2 images on the page. |
| Gulf (KSA/UAE) buyer | 55 | Relevance | The page is Egypt-focused. Link to the KSA and UAE pages and show the Gulf currency. |
| Beginner learner | 50 | Clarity | The blog guide has no H1 and thin internal linking. Fix it. |
| Agency-list shopper | 58 | Trust | The page is not on directories. Create Clutch and GoodFirms profiles and link to them. |
| Web design buyer | 66 | Action | Add portfolio samples and a WhatsApp CTA near the top. |

Sort recommendations by weakest persona first: beginner learner, Gulf buyer, agency-list shopper, skeptical manager.

## Cross-skill recommendations
- `/seo content` for E-E-A-T proof and author signals.
- `/seo schema` for Service and Review markup.
- `/seo local` for GBP and the Nasr City office.
- `/seo page` for the thin blog post.

## Limitations
- WebSearch gave no ordered ranks, no live PAA, and no AI Overview or featured snippet data.
- No GSC data, so actual ranking and cannibalization were not measured. Overlap is inferred from titles and intent.
- No rendered visual or UX review.
- Wireframes were not requested and were not generated.
- Page types are classified against the taxonomy from the SERP sample only.
