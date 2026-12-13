# Schema / Structured Data findings: uniquee-ws.com (2026-12-06) - Score 52/100

Pages checked: homepage (/), rich location /SEOCompanyEgypt, templated location /SEOCompanyCairo, service /services/seo, blog /blog/seo-pricing (+ /en mirror). Cached copies in raw/pages/.

## Detection
| Page | JSON-LD in served DOM |
|---|---|
| / | 1 sitewide @graph: Organization, WebSite, ProfessionalService (all with @id) |
| /SEOCompanyEgypt (rich) | sitewide graph + 2nd ProfessionalService (no @id, new entity, address has no street/locality, priceRange "7,500 EGP - 26,000+ EGP", OfferCatalog) + FAQPage (6) + BreadcrumbList |
| /SEOCompanyCairo (templated) | sitewide graph only: no BreadcrumbList, no page-level entity |
| /services/seo | sitewide + Service (provider = bare duplicate Organization, no @id) + FAQPage (5) + BreadcrumbList |
| /blog/seo-pricing | sitewide graph only. NO Article in DOM |

## Issues
1. CRITICAL: Organization.logo/image = https://www.uniquee-ws.com/logo.png returns 404 (site actually uses /logo.webp, 200). Logo invalid for Knowledge Panel/brand use. Fix in fixes/01.
2. CRITICAL: Blog posts have no Article/BlogPosting in rendered HTML. Article+FAQ+Breadcrumb JSON-LD exists only inside the RSC payload as an escaped raw HTML string (a pasted standalone page) and points to staging domain marketing-beta-gold-30.vercel.app (canonical, author url, mainEntityOfPage @id, slug seo-services-pricing-cost vs live /blog/seo-pricing). If that string is ever rendered, it injects wrong-domain schema/canonical. Remove the staging-domain content, emit Article via a proper script tag. author is Organization with staging URL; no image; dateModified = datePublished. Affects all 12 AR + 12 EN posts (sampled 1 pair). Rendered-DOM verification recommended since only raw HTML was checked.
3. HIGH: Entity fragmentation. Egypt page defines a second unnamed-@id ProfessionalService; /services/seo defines a bare Organization as provider. Both should reference https://www.uniquee-ws.com/#organization / #service by @id.
4. HIGH: Organization has no sameAs although Facebook, Instagram (and a personal LinkedIn /in/ profile) are linked in footer. Added FB+IG; LinkedIn is TO CONFIRM.
5. MEDIUM: Same full ProfessionalService/Organization graph (identical on all ~87 URLs, same @id) is correct in principle (same @id = same entity, not conflicting) but heavy; ProfessionalService should be on home/contact only and other pages should reference by @id. Duplicate pattern: Organization and ProfessionalService carry the same address/phone/image.
6. MEDIUM: geo 30.0444,31.2357 is central Cairo, not Nasr City; personal Gmail published as email; priceRange "$$" unverifiable. Removed in fix (TO CONFIRM).
7. MEDIUM: Templated location pages (Alexandria/Cairo/Dubai/Kuwait/Sharjah and most WebsiteDesign pages) have no BreadcrumbList or location-specific Service/areaServed. Rich pages only have it. Add (template in fix 02).
8. MEDIUM: Service schema has no @id, no @id link to breadcrumb; Offer prices inconsistent across currency (USD on /services/seo vs EGP on Egypt page); ensure current. Offers lack priceSpecification/availability; no Google rich result for Service anyway.
9. LOW: BreadcrumbList items use home URL without trailing slash (https://www.uniquee-ws.com): fine; breadcrumbs only 2 levels (blog posts/location pages would benefit from Home > Category > Page).
10. INFO: FAQPage on location, service pages (and blog payload). Google retired FAQ rich results May 7 2026; no SERP benefit; AI/GEO benefit unconfirmed. Keep only if content is visible on page; no action required. Do not add more.
11. Pass: @context https://schema.org, absolute URLs, ISO dates (2026-11-18), E.164 phone consistent (+201270506511) on all blocks, address consistent across Organization/ProfessionalService, @id pattern on sitewide entities. Mismatch: Egypt page address lacks street/locality.

## Missing opportunities
- Article/BlogPosting per blog post (author Person TO CONFIRM, image, dateModified) with publisher -> Organization @id.
- BreadcrumbList on all templated location pages and blog posts.
- Service per service page and per-location Service with areaServed (City) -> provider @id.
- ProfilePage/Person for founder if an About page names one (TO CONFIRM).
- No Review/AggregateRating: none verified; do not add.

Article template for blog posts (fill only after confirming author/image; not shipped as a fix):
{"@context":"https://schema.org","@type":"BlogPosting","@id":"https://www.uniquee-ws.com/blog/seo-pricing#article","headline":"أسعار خدمات السيو: كم تكلفة تحسين محركات البحث للمواقع؟ (دليل 2026 الشامل)","datePublished":"2026-11-18","dateModified":"2026-11-18","inLanguage":"ar","mainEntityOfPage":"https://www.uniquee-ws.com/blog/seo-pricing","author":{"@id":"https://www.uniquee-ws.com/#organization"},"publisher":{"@id":"https://www.uniquee-ws.com/#organization"},"image":"TO CONFIRM"}

## Files
- fixes/01-organization-schema.jsonld (sitewide graph, replace existing)
- fixes/02-page-schema.jsonld (Service + BreadcrumbList template for /services/seo; replicate per page)
- fixes/02-page-schema-NOTES.md (TO CONFIRM list)
