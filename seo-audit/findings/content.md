# Content Quality Findings: uniquee-ws.com (2026-12-06)

Score: 52/100. E-E-A-T (internal model): Experience 40, Expertise 45, Authoritativeness 38, Trust 58 => ~46. AI citation readiness 55/100.

## Deterministic checks
- content_quality.py (AR Cairo city page): filler 0, AI-pattern 0, density 0.124 (low-density flag), overall 75. Advisory only; phrase lists English-only on Arabic.
- metadata_template.py: 92 pages, templated_count 0, site_risk low. It misses exact duplicates; manual count: 37 pages share 3 descriptions (see C1).

## Location pages (60% gate)
5-gram shingles, city names masked, each page vs its siblings: SEOCompany thin set 97-99% unique, WebsiteDesign set 91-97%. Passes the lexical gate. Substance is the issue: generic claims, shared section skeleton, no local proof, 14 footer-only inlinks, 450-1300 words vs 4000-5500 on flagship pages. 30+ location pages = WARNING; do not add more.

## Findings
See content.json (C1-C13). High: duplicate/Arabic-on-EN meta descriptions, mixed-language EN pages, thin contact/media/portfolio, no authorship or dates on blog, unsourced and contradictory stats (99% vs 98%, 850+ projects vs +150 sites). Medium: city page quality cliff, multiple H1s and 0-H1 posts, 163-char title, near-orphan blog posts and overlap, EN UAE web design 404.

## Metadata rewrites
20 rows (13 EN city pages, WD Saudi AR, 3 AR blogs-> what-seo, seo-company, seo-pricing, 3 EN blogs) in findings/metadata-rows.csv.
