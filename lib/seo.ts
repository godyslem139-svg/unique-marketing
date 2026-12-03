import type { Metadata } from "next";

export const SITE_URL = "https://www.uniquee-ws.com";

/**
 * Builds a self-referencing canonical plus reciprocal hreflang links
 * for a page that exists in Arabic (root) and optionally English (/en).
 */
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
 */
export function fitTitle(title: string, suffixes: string[], max = 60): string {
  for (const suffix of suffixes) {
    if ([...(title + suffix)].length <= max) return title + suffix;
  }
  return title;
}
