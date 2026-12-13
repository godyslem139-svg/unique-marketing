# Visual findings: uniquee-ws.com (2026-12-06)
Screenshots: screenshots/desktop-home.png, mobile-home.png, desktop-seo.png, mobile-seo.png (mobile captured at 375x812 @2x). Browser sandbox status not flagged.

## Homepage
- Above fold (desktop): clear H1 "Turn your ideas into real, measurable digital success", subhead, two CTAs (Explore services primary, Free consultation secondary) both visible. Value prop is generic (no niche, no SEO focus, no location/proof beyond decorative stats).
- Decorative dashboard cards (184%+, 1,200+ projects, skill bars 92/88/95%) look like unverified stats; claims should be substantiated.
- Mobile: H1, subhead and both full-width CTAs fit within roughly 2x of the first screen; primary CTA at ~y=1165/2 = 580 CSS px, visible within 812. Good. Buttons ~58 CSS px tall (pass 48px).
- RTL: correct (dir=rtl, right-aligned, logo/menu order mirrored). No horizontal scroll seen.
- Header icons on mobile (search, English, menu) approx 37-42 CSS px: pass WCAG 2.5.8 (24px), slightly under 48px guideline. Desktop social icons ~32px, spacing OK.
- Intrusive: floating WhatsApp button (bottom-left, ~56px) overlaps content on mobile (covers part of stats card). Not an interstitial; acceptable but overlaps text. No popups/cookie banner seen.

## /services/seo
- Double header stacked: global site header plus a second sub-header (UNIQUE SEO logo, nav, "free SEO audit" CTA). On mobile this consumes ~160 CSS px and shows two "English" language toggles (duplicate controls).
- Desktop: top header logo renders as empty black circle (image not painted at capture; verify logo asset load), while home shows it.
- H1 is huge (5 lines on desktop, 6 on mobile), pushing primary CTAs ("Request free SEO audit for your site", "Browse monthly SEO packages") to the very bottom edge of 1080px desktop viewport (partially cut) and fully below the fold on mobile 812px. Only the small sub-header CTA "فحص سيو مجاني" is visible on mobile, wrapping to 3 lines in a ~90x68 CSS px box.
- Bidi/RTL defect: mixed Arabic/Latin hero paragraph renders scrambled: "Google AI Overviews, Perplexity, ChatGPT" appears as "Google AI Overviewsg ChatGPT" with words displaced and "Overviews" separated (desktop and mobile); also in the card "AI Overviews (GEO)g Perplexityg ChatGPT". Likely missing <bdi>/dir=ltr wrapping or unicode-bidi isolation around Latin lists. Also "Search Console" and "llms.txt" lines misorder punctuation.
- Value prop strong and specific (SEO + GEO, Egypt/KSA/UAE/Kuwait, E-E-A-T, 120+ point audit). Stats card (#1.9 avg rank, 1.68M impressions, 320%+ growth) unsourced; "GSC Verified" label is an unverifiable claim.
- WhatsApp float overlaps hero paragraph text on mobile.

## Recommendations
1. Reduce /services/seo H1 size/line count so a CTA is above the fold on mobile; make the sub-header CTA single-line.
2. Fix bidi isolation for Latin brand lists in Arabic text.
3. Merge or collapse duplicate headers and the duplicate language toggle on mobile.
4. Verify header logo loads on /services/seo (empty circle on desktop).
5. Keep WhatsApp float but add safe-area offset so it does not cover copy.
6. Substantiate or label illustrative dashboard stats.
