# Sidecar notes for 01/02 fixes (verified facts only)

02-page-schema.jsonld is a template for /services/seo. Replicate per service/location page, swapping name/url/breadcrumb.
Blog post Article block is NOT included in the fix file because author/image facts are unconfirmed; see TO CONFIRM and
the Article snippet in findings/schema.md.

## TO CONFIRM (omitted from .jsonld)
- Logo: https://www.uniquee-ws.com/logo.png is 404; fix uses /logo.webp (referenced by the page img). Confirm final logo file (ideally PNG/SVG, >=112x112, square-ish).
- LinkedIn: only a personal /in/ profile found (linkedin.com/in/unique-company-51b146153/); excluded from sameAs. Provide company page URL.
- Public business email: godyslem139@gmail.com was in the original schema; removed from fix (personal Gmail). Confirm whether to publish a business email.
- geo 30.0444,31.2357 (original) is generic central Cairo, not verified Nasr City; removed. Provide real coordinates.
- Street address: only "Nasr City" is published; confirm full street address and whether customers visit (LocalBusiness-style) or service-area only.
- priceRange "$$" removed (unverifiable). Offer prices on /services/seo (USD 250/450/850) and /SEOCompanyEgypt (EGP 7,500/14,500/26,000) exist on site; confirm they are current before keeping Offer catalogs.
- Blog author: real named author/Person and credentials; Article image (required for rich results recommended); real dateModified.
- Social profiles for WhatsApp not sameAs; second phone +201273327311 not added to schema (confirm role).
