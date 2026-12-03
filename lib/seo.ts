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
