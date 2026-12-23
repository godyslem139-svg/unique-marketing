/**
 * Hero titles for Sanity pages whose stored title has to be replaced in code.
 *
 * Two reasons an entry exists: the English title is still empty (the renderer then falls
 * back to the Arabic one, which put an Arabic H1 on an English page), or the stored title
 * carries wording the owner has disowned and the CMS cannot be edited yet. The override is
 * applied after the fetch and only to the hero that owns the page's H1, so an entry wins.
 * Delete an entry once the CMS has the corrected text.
 */
const HERO_TITLE_EN: Record<string, string> = {
  "/en/WebsiteDesignCompanyKuwait":
    "Web Design Company in Kuwait | Get Your Professional Website Today",
  "/en/SEOCompanyKuwait":
    "SEO Company in Kuwait for Google and AI Search Visibility",
};

const HERO_TITLE_AR: Record<string, string> = {
  "/SEOCompanyKuwait":
    "شركة سيو في الكويت | تحسين الظهور في بحث جوجل",
  "/WebsiteDesignCompanyKuwait":
    "شركة تصميم مواقع إلكترونية في الكويت | موقع احترافي لعملك",
};

type HeroLang = "en" | "ar";

export function applyHeroTitleOverride<T>(page: T, path: string): T {
  const lang: HeroLang = HERO_TITLE_AR[path] ? "ar" : "en";
  const title = HERO_TITLE_AR[path] ?? HERO_TITLE_EN[path];
  if (!title) return page;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const sections = (page as any)?.sections;
  if (!Array.isArray(sections)) return page;

  // Same rule the renderer uses to pick the H1: the first hero that carries a title.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const index = sections.findIndex(
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (section: any) =>
      section?._type === "heroSection" && (section.title?.ar || section.title?.en),
  );
  if (index === -1) return page;

  const patched = sections.map((section, i) =>
    i === index
      ? { ...section, title: { ...(section.title ?? {}), [lang]: title } }
      : section,
  );

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return { ...(page as any), sections: patched } as T;
}
