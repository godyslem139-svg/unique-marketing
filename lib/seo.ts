import type { Metadata } from "next";

export const SITE_URL = "https://www.uniquee-ws.com";

// Hosts that must never appear in published pages (old staging deployment, apex host).
const NON_CANONICAL_HOSTS = /https?:\/\/(?:marketing-beta-gold-30\.vercel\.app|uniquee-ws\.com)(?=[/"'\s?#<\\]|$)/g;

/**
 * Rewrites staging/apex URLs to the canonical www host in CMS data.
 * Raw HTML pasted into Sanity carries JSON-LD and links pointing at the
 * Vercel staging copy, which then leaks into live pages and their schema.
 */
export function canonicalizeHosts<T>(data: T): T {
  if (data == null) return data;
  let json = JSON.stringify(data).replace(NON_CANONICAL_HOSTS, SITE_URL);
  for (const [from, to] of BROKEN_BLOG_LINKS) {
    json = json.replace(new RegExp(`(/(?:en/)?blog/)${from}(?=[\\\\"'#?/\\s<])`, "g"), `$1${to}`);
  }
  // Links to a malformed stored slug (raw or percent-encoded) → its short public slug
  for (const [pub, stored] of Object.entries(BLOG_SLUG_ALIASES)) {
    const head = stored.slice(0, pub.length + 3).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    json = json.replace(new RegExp(`(/(?:en/)?blog/)${head}[^"'\\\\<#]*`, "g"), `$1${pub}`);
  }
  return JSON.parse(json);
}

// Internal links typed into Sanity articles that point at posts which never existed under that slug.
const BROKEN_BLOG_LINKS: [string, string][] = [
  ["how-seo-company-works", "how-an-seo-agency-works-stages-from-audit-to-ranking"],
  ["monthly-seo-report-guide", "seo-reports-what-to-receive-monthly"],
];

/**
 * Blog posts whose Sanity slug was saved with the description pasted into it.
 * The public URL is the short slug; the long one 308-redirects to it.
 * Once the slug is corrected in Sanity, these entries can be removed.
 */
export const BLOG_SLUG_ALIASES: Record<string, string> = {
  "seo-services-contract":
    "seo-services-contractKey clauses to include in an SEO services contract: scope of work, duration, reporting, content ownership, link-building policy, and termination terms to protect your rights.",
};

/** Public slug for a stored Sanity blog slug (without the "blog/" prefix). */
export function publicBlogSlug(storedSlug: string): string {
  const entry = Object.entries(BLOG_SLUG_ALIASES).find(([, stored]) => stored === storedSlug);
  return entry ? entry[0] : storedSlug;
}

/**
 * Builds a self-referencing canonical plus reciprocal hreflang links
 * for a page that exists in Arabic (root) and optionally English (/en).
 */
/** Pages that exist only in Arabic (their /en URL redirects back to Arabic). */
export const ARABIC_ONLY_PAGES = new Set(["WebsiteDesignCompanyUAE"]);

/**
 * The same page in the other language, for the header/footer language links,
 * or null when that version does not exist. Mirrors the hreflang alternates.
 */
export function languageSwitchPath(pathname: string): { href: string; lang: "ar" | "en" } | null {
  const isEnglish = pathname === "/en" || pathname.startsWith("/en/");
  const arPath = isEnglish ? pathname.slice(3) || "/" : pathname;
  if (isEnglish) return { href: arPath, lang: "ar" };
  if (arPath.startsWith("/studio")) return null;
  const firstSegment = decodeURIComponent(arPath.split("/")[1] ?? "");
  if (ARABIC_ONLY_PAGES.has(firstSegment)) return null;
  return { href: arPath === "/" ? "/en" : `/en${arPath}`, lang: "en" };
}

export function pageAlternates(
  arPath: string,
  enPath: string | null,
  current: "ar" | "en" = "ar"
): Metadata["alternates"] {
  const ar = `${SITE_URL}${arPath === "/" ? "" : arPath}` || SITE_URL;
  const en = enPath ? `${SITE_URL}${enPath}` : null;

  return {
    canonical: current === "en" && en ? en : ar,
    languages: {
      ar,
      ...(en ? { en } : {}),
      "x-default": ar,
    },
  };
}

/**
 * Appends the first brand suffix that keeps the title within `max` characters
 * (Google truncates longer titles). Falls back to the bare title.
 * A title that already ends with the brand keeps it and gets nothing appended:
 * Sanity titles are entered with "| Unique" already, which produced
 * "… | Unique | Unique" on the newer posts.
 */
export function fitTitle(title: string, suffixes: string[], max = 60): string {
  const base = title.trim();
  const tail = base.slice(-12).toLowerCase();
  if (tail.includes('unique')) return base;
  for (const suffix of suffixes) {
    if ([...(base + suffix)].length <= max) return base + suffix;
  }
  return base;
}
