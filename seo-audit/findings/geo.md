# GEO / AI Search Readiness - uniquee-ws.com (2026-12-06)
Heuristic checklist score: **58/100** (not a predicted citation rate).

| Dimension | Weight | Score | Notes |
|---|---|---|---|
| Citability | 25 | 14/25 | Rich city pages (Egypt/UAE/KSA/Riyadh/Jeddah, 4-5k words, FAQ) are extractable; homepage extracted text is a generic SEO blurb plus a duplicated portfolio list; templated city pages thin/duplicative; blog has generic meta, 0-H1 posts |
| Structural readability | 20 | 12/20 | Arabic/English split clean, hreflang-style mirror; multiple H1s on templated pages |
| Multi-modal | 15 | 7/15 | 49 imgs on home, YouTube channel exists (shorts only linked), no original data/diagrams |
| Authority & brand | 20 | 8/20 | No search/AI presence for the brand; no Wikipedia/Wikidata/Clutch/GBP found; LinkedIn is a personal-profile URL (/in/), no named author/team, no dated proof |
| Technical access | 20 | 17/20 | SSR/prerendered (js_gap none), robots allow-all, llms.txt present |

## AI crawler access (robots.txt: `User-agent: * / Allow: /`, nothing else)
Allowed by default: OAI-SearchBot (ChatGPT Search), Claude-SearchBot (Claude search), PerplexityBot, Googlebot (AI Overviews), Applebot (Siri/Spotlight). Training/grounding bots (GPTBot, ClaudeBot, CCBot, Google-Extended, Applebot-Extended, cohere-ai) also allowed - a policy choice, none blocked. Minor: Sitemap line uses apex URL (redirects to www); point it at the www canonical. No RSL 1.0 file (/license.xml 404) - optional.

## llms.txt: present (200, text/plain, ~11.9 KB), well-formed
Positives: brand/contact block, AR+EN service links with prices (7,500 EGP, 8,500 EGP, 1,850 SAR). Issues: (1) exposes a personal gmail (godyslem139@gmail.com) - replace with a business address if public exposure unintended; (2) lists a "Dynamic from Sanity" dump with raw slugs ("android", "content writing") and "Web Design Company in | Cairo" titles; (3) omits /en/WebsiteDesignCompanyUAE (404 site-side) and lists Abu Dhabi/Dubai markets with no dedicated Abu Dhabi page; (4) claims "Search Console-verified" (EN Egypt line) - unverified claim, substantiate or drop; (5) self-describes "GEO / AI Search" while no dedicated GEO service page was seen in context. llms.txt has no Google Search ranking weight; treat as low-cost convenience only.

## Entity clarity
Brand "Unique" is highly ambiguous; domain "uniquee-ws" has a double-e. Naming is inconsistent: "UNIQUE Digital Agency" (llms.txt/author meta), "Unique Agency" (LinkedIn title), "شركة سيو" (homepage H1 copy, generic), handle `unique_ws`, `unique.ws_`, `uniquews`. Homepage text leads with generic "شركة سيو هي..." not a brand-defining sentence. Schema (Organization+ProfessionalService+WebSite on every page) present, but sameAs could not be confirmed in my pass (extracted structured_data lacked it; verify in Rich Results/ view-source). Footer social links: Facebook /uniquews (200), Instagram /unique.ws_ (200), YouTube @unique_ws (200), LinkedIn /in/unique-company-51b146153 (personal-profile-type URL; bot wall 999, unverifiable). No Google Business Profile, Clutch, GoodFirms, Wikidata found by search.

## Search & Entity Grounding Check (WebSearch Proxy) - point-in-time 2026-12-06
Not a Live Assistant Visibility Snapshot. Results vary by model, session and location. Recheck: **2027-01-05**.

| # | query | type | appeared | domain_cited | sources_cited | factual_errors |
|---|---|---|---|---|---|---|
| 1 | شركة سيو في مصر | category (AR) | No | No | eg.linkedin.com/company/seo7sry, holool2030.com, clutch.co/eg/seo-firms, calameo.com | n/a |
| 2 | SEO company Egypt | category (EN) | No | No | clutch.co, goodfirms.co, themanifest.com, techbehemoths.com, designrush.com, ahrefs.com/agencies/egypt, dev.to | n/a |
| 3 | Unique uniquee-ws | brand | No | No | learn.microsoft.com (WS_UNIQUE_ID), hackage, symfony, wolfram etc. | Answer misread as a code identifier |
| 4 | uniquee-ws.com | brand/domain | No | No | builtwith.com, webrate.org (lookalike domains uniqueseo.online etc.) | "can't say what site is" |
| 5 | UNIQUE Digital Agency Egypt SEO web design Nasr City | brand+location | No | No | clutch.co, techbehemoths (SEO Egypt, Nasr City), designrush, themanifest | Stated it could not confirm the agency exists |
| 6 | أفضل شركة تصميم مواقع وسيو في السعودية الرياض | use-case (AR) | No | No | calameo, ajel.sa, techbehemoths Riyadh, themanifest.com/sa | n/a |

Finding: 0/6 appearance; brand queries resolve to unrelated "unique" tech terms. Category queries are dominated by directories (Clutch, GoodFirms, The Manifest, TechBehemoths, DesignRush) - the site is in none of the listings seen.

## Off-Site Entity Consistency Matrix
| platform | url | links_to_site | name_match | facts_status | notes |
|---|---|---|---|---|---|
| Facebook | facebook.com/uniquews | unverified | partial ("uniquews") | unverified | reachable 200 |
| Instagram | instagram.com/unique.ws_ | unverified | handle differs (unique.ws_) | unverified | 200 |
| YouTube | youtube.com/@unique_ws | unverified | handle differs | unverified | footer links /shorts tab, not channel home |
| LinkedIn | linkedin.com/in/unique-company-51b146153 | unverified | "Unique Agency" | unverified | /in/ = personal profile used as company; bot wall |
| Google Business Profile | none found | - | - | - | Nasr City address in schema, no GBP located |
| Clutch/GoodFirms/Manifest | none found | - | - | - | |
| Wikidata/Wikipedia | none | - | - | - | not expected yet |
| GitHub/Reddit | none found | - | - | - | |
fact_contradictions: brand name variants (Unique / UNIQUE Digital Agency / Unique Agency / شركة سيو); handle variants (uniquews, unique.ws_, unique_ws); llms.txt email personal gmail vs business domain. Profile contents were not read (login walls), so bios/phone/address consistency is unverified - manual check required.

## Platform readiness (qualitative, no paid data)
- Google AIO: crawlable, strong long-form AR/EN pages; weak by thin templated city pages and quality-gate warning. Medium.
- ChatGPT Search / Perplexity / Copilot: accessible; brand not retrievable by name; Medium-low until directory/third-party mentions exist.

## Top 5 changes
1. Claim/create directory + GBP profiles (Clutch, GoodFirms, The Manifest, TechBehemoths, Google Business Profile) with identical NAP - Off-Site, 1-2 days + reviews over time.
2. Fix entity naming: one canonical name "UNIQUE Digital Agency (يونيك)", rewrite homepage first paragraph as brand definition, make schema Organization name/alternateName/sameAs consistent - Codebase, 2-3 h.
3. Convert LinkedIn to a real Company Page, align handles/bios, link to https://www.uniquee-ws.com - Off-Site, 1-2 h.
4. Clean llms.txt (business email, drop raw Sanity slugs, remove unverified "Search Console-verified" claim) and set robots Sitemap to www - Codebase, 1 h.
5. Add named author/team + dates/proof (case studies with real metrics, Person schema) and rewrite/consolidate templated city pages with unique content; fix 0-H1 posts - CMS, 1-2 weeks.
