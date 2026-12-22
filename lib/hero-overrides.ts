/**
 * English hero titles for Sanity pages whose English title is still empty.
 *
 * The renderer falls back to the Arabic title when the English one is missing, which
 * put an Arabic H1 on an English page. These entries only fill that gap; an English
 * title entered in Sanity wins, because the override is applied after the fetch and
 * only to the hero that owns the page's H1. Delete an entry once the CMS has the text.
 */
const HERO_TITLE_EN: Record<string, string> = {
  "/en/WebsiteDesignCompanyKuwait":
    "The Best Web Design Company in Kuwait | Get Your Professional Website Today",
};

export function applyHeroTitleOverride<T>(page: T, path: string): T {
  const title = HERO_TITLE_EN[path];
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
      ? { ...section, title: { ...(section.title ?? {}), en: title } }
      : section,
  );

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return { ...(page as any), sections: patched } as T;
}
