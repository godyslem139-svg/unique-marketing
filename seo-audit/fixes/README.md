# Fix kit for uniquee-ws.com (audit 2026-12-06)

| # | File | Where it goes | Ready? |
|---|------|---------------|--------|
| 01 | `01-organization-schema.jsonld` | Sitewide `<head>`, replacing the current Organization/ProfessionalService blocks | After TO CONFIRM items |
| 02 | `02-page-schema.jsonld` (+ `02-page-schema-NOTES.md`) | `/services/seo`; copy the pattern to other service pages | After TO CONFIRM items |
| 03 | `03-robots-or-llms.txt` | `/robots.txt` (www Sitemap line) plus optional llms.txt edits | Confirm the Content-Signal policy |
| 04 | `04-titles-and-descriptions.csv` | Next.js `generateMetadata` / CMS fields for 20 pages | Yes |
| 05 | `05-copy-and-offsite.md` | Facebook, Instagram, YouTube, LinkedIn, directory bios | Fill the `[Owner: fill in]` fields |

## Deploy order
1. Turn on Vercel Deployment Protection, or send `X-Robots-Tag: noindex` on `marketing-beta-gold-30.vercel.app`. Set the production site URL env var so the blog JSON-LD uses `https://www.uniquee-ws.com`.
2. robots.txt (03). Metadata (04). Fix or redirect `/en/WebsiteDesignCompanyUAE`.
3. Schema (01, 02) once the facts below are confirmed.
4. Off-site profiles (05), Google Business Profile, and Clutch, GoodFirms and DesignRush listings.

## Verify
- `curl -s https://www.uniquee-ws.com/blog/seo-pricing | grep -c vercel.app` should print 0.
- `curl -sI https://marketing-beta-gold-30.vercel.app/` should return 401, or carry `x-robots-tag: noindex`.
- Paste each page into https://validator.schema.org and the Rich Results Test.
- `curl -s https://www.uniquee-ws.com/robots.txt` should show `Sitemap: https://www.uniquee-ws.com/sitemap.xml`.

## TO CONFIRM (the fix files leave these out on purpose)
- Final logo file. `logo.png` returns 404, so the fix uses `/logo.webp`.
- LinkedIn Company Page URL. Only a personal `/in/` profile exists.
- A public business email to replace the personal Gmail address.
- The full street address and real coordinates for the Nasr City office.
- Current prices: USD 250/450/850 on `/services/seo` versus EGP 7,500/14,500/26,000 on `/SEOCompanyEgypt`.
- Named blog authors, their credentials, Article images and real `dateModified` dates.
- What the second WhatsApp number, +201273327311, is for.
- AI training policy for the Content-Signal line. It is a placeholder (`ai-train=no`).
- Project and satisfaction claims. About says 850+ projects and 99%. The Cairo page says 150+ sites and 98%.
