# Metadata notes

## Where a page's `<head>` actually comes from

A page can carry metadata in three places, and Next merges them in this order: root layout, route-segment `layout.tsx`, then `page.tsx`. **The last one to set a field wins**, so a route `layout.tsx` that exports `metadata` silently overrides anything the page sets for the same field.

`app/(ar)/SEOCompanyUAE/` is the case that caught us: `page.tsx` had a `description`, and so did `layout.tsx`. Editing the page did nothing to the live `<head>` because the layout's copy won. Check for a sibling `layout.tsx` before editing any page's SEO fields.

`lib/metadata-overrides.ts` is a third source, used by the catch-all CMS route for pages that do not exist as their own directory (for example `/en/SEOCompanyKuwait`).

## How to verify a metadata change

Do not verify with a text fetch. Rendered-text tools never return the `<head>`, so a stale description looks like a fixed one. Read the tags off the live page in a browser:

```js
const g = s => { const e = document.querySelector(s); return e ? e.content : 'none'; };
JSON.stringify({
  d: g('meta[name=description]'),
  o: g('meta[property="og:description"]'),
  t: g('meta[name="twitter:description"]'),
})
```

Add a cache-busting query string (`?v=123`) or the CDN may still serve the previous build's HTML for several minutes after a green deploy.

## Deploy verification

The GitHub commit-status object for a Vercel deployment lags the real deploy, and it has reported "pending" or "deploying" for commits that were already live. Treat it as a hint, not a gate: check the rendered page with a cache-busting query string. If the new copy is there, the deploy landed regardless of what the status says.
