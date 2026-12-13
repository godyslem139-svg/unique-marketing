# Local SEO findings: uniquee-ws.com (2026-12-06)

Type: SAB-style agency with one HQ (Nasr City, Cairo), serving EG/SA/AE/KW remotely. Vertical: digital/SEO agency (ProfessionalService). Gulf offices: none evidenced; not assumed.

## Score: 41/100
| Dimension | Weight | Score |
|---|---|---|
| GBP signals | 25 | 5/25 (no Maps embed, no GBP/place link, no CID) |
| Reviews | 20 | 3/20 (no aggregateRating, no review widget or third-party profile links) |
| Local on-page | 20 | 11/20 (city pages exist; half are templated) |
| NAP and citations | 15 | 8/15 (phone consistent; address incomplete; Tier-1 citations unverified) |
| Schema | 10 | 6/10 |
| Local links/authority | 10 | 8/10 placeholder; Tier 0 only, unverified. Treat as 5-8 |

## NAP audit
| Element | Visible HTML | JSON-LD | Note |
|---|---|---|---|
| Name | UNIQUE Digital Agency | same | consistent |
| Address | "Nasr City, Cairo 11765" only | streetAddress "Nasr City" | no street/building; weak for GBP matching |
| Phone | wa.me/201270506511, wa.me/201273327311 | +201270506511 | second WhatsApp number not in schema; no visible tel: links |
| Email | - | godyslem139@gmail.com | personal-looking Gmail exposed in schema on every page; use domain email |
Geo 30.0444,31.2357 is central Cairo (Tahrir area), 4 decimals, not Nasr City (approx 30.056,31.330). Wrong location and imprecise.

## GBP signals
No Maps embed, no google.com/maps or g.page link, no review widget, no GBP posts. Social links present: Facebook, Instagram, LinkedIn (personal /in/ profile used for company), TikTok, YouTube. No sameAs in schema. Verify manually whether a GBP exists (Service-area business if it does; hide address if no customer visits). Category recommendation: "Internet marketing service" or "Search engine optimization service".

## Reviews
No aggregateRating, Review, testimonials markup, or Trustpilot/Clutch/Google links detected on homepage. Velocity and response rate not assessable.

## Schema
- Every page repeats Organization + ProfessionalService + WebSite: correct subtype (ProfessionalService is valid). Good @id linking.
- Missing: openingHoursSpecification, sameAs, hasMap, full streetAddress, location-specific schema on city pages (identical graph; city pages do not carry Service/areaServed per city).
- areaServed lists countries only; add City entries per city page.
- parentOrganization on the same-entity ProfessionalService pointing to Organization is redundant/odd; merge into one entity.
- FAQPage: Info only (rich results retired May 2026).

## Location pages / doorway risk
~40 pages (AR+EN), 9 cities x 2 templates. Doorway test: Rich (4000-5400 words): Egypt, UAE, SaudiArabia, Riyadh, Jeddah. Templated (450-1300 words, multiple H1, shared title suffix): Alexandria, Cairo, Dubai, Kuwait, Sharjah, most WebsiteDesign pages. Swapping city name would leave them near-identical: HIGH doorway risk (30+ location pages = warning; need 60%+ unique). Cities with no physical presence (Dubai, Sharjah, Kuwait, Riyadh, Jeddah) must not imply an office, address or local staff; I found no explicit office claims on Dubai page (limited check) but confirm. Fix: consolidate or noindex thin duplicates, or enrich with real local content (case studies, local client names, local search behaviour, pricing in local currency, local payment/regulation notes). Dedicated service pages are the #1 local organic factor; keep service-by-city only where unique.
Technical: /en/WebsiteDesignCompanyUAE 404 (14 inlinks); AR WebsiteDesignCompanySaudiArabia title 163 chars; inconsistent URL naming (SEOcompanyinRiyadh, seocompanyjeddah).

## Citations (not verified; no live data)
Egypt: Yelp is weak in MENA; use Google Business Profile, Bing Places, Apple Business Connect, Facebook page, Yellow Pages Egypt (yellowpages.com.eg), Egypt Business Directory, Clutch, GoodFirms, DesignRush, Sortlist, LinkedIn company page, Trustpilot. KSA: Google/Apple/Bing, Dalil/Yellow Pages Saudi, Clutch. UAE: Yellow Pages UAE, Dubai-focused directories, Clutch, Sortlist. Gulf listings are only legitimate where a real address/presence exists; otherwise list as a Cairo agency serving the region.

## Top actions
1. Critical: Resolve doorway risk; consolidate/noindex or genuinely enrich templated city pages; no fake offices.
2. Critical: Create/verify GBP for Cairo (SAB or with address); add Maps link and hasMap.
3. High: Full street address in HTML footer + schema; correct geo to 5 decimals for actual location.
4. High: Replace Gmail with domain email; add second phone to schema contactPoint.
5. High: Collect Google/Clutch/Trustpilot reviews; display with Review markup only if genuine.
6. Medium: Add sameAs (all socials; company LinkedIn page), openingHoursSpecification.
7. Medium: City-specific Service/areaServed schema on city pages.
8. Medium: Fix 404 /en/WebsiteDesignCompanyUAE and 163-char title; standardise URL slugs.
9. Medium: Build Tier-1/regional citations (above).
10. Low: Merge Organization/ProfessionalService into one entity; use www host in internal links.

## Limitations
No DataForSEO or GBP data supplied; GBP existence, reviews, citations, rankings, and proximity (55% of variance) not assessed. Only homepage plus Dubai/Riyadh city pages spot-checked; Riyadh URL fetch was a short page (possible redirect/alias). Browser sandbox: not applicable (no render run).
