/**
 * Old WordPress URLs that Google still crawls and that return 404 on the current site.
 *
 * Source: Search Console 404 export of 21 Dec 2026 (117 URLs), plus the audit's
 * old -> target mapping for the 46 that still earn impressions. After dropping the
 * trailing-slash duplicates and the non-www hosts (which already 308 to www) that is
 * 78 blog paths and 15 root-level paths. Every path here was re-checked against
 * production and returns 404, so none of them shadows a live page. The live Arabic
 * post /blog/تصميم-موقع-الكتروني-بلغة-css is deliberately absent: this is an explicit
 * list, never a wildcard, so it cannot catch it.
 *
 * Paths are emitted percent-encoded because that is what the request line carries;
 * a rule written in raw Arabic never matches an encoded request. One rule per path
 * covers the trailing-slash pair, since Next normalises the slash with its own 308.
 */

export type LegacyRedirect = { source: string; destination: string; permanent: boolean };

/** Paths that map to a specific page, from the audit's mapping (39 of them). */
export const EXACT_TARGETS: Record<string, string> = {
  "/blog/أتمتة-تحسين-محركات-البحث": "/blog/seo-tools",
  "/blog/أدوات-بناء-المتاجر-الإلكترونية-دليل-ش": "/services/e-commerce",
  "/blog/أدوات-تحليل-الكلمات-المفتاحية": "/blog/keyword-research-claude-semrush-guide",
  "/blog/أفضل-استراتيجيات-لزيادة-التفاعل": "/services/social-media",
  "/blog/أفضل-قوالب-ووردبريس": "/blog/wordpress-technical-seo",
  "/blog/أهمية-باك-لينك": "/blog/backlinks-guide",
  "/blog/إنشاء-موقع-ووردبريس-3": "/services/wordpress-nextjs",
  "/blog/اصلاح-url-المكرر-وربطه-باستخدام-url-redirection": "/blog/duplicate-content-canonical",
  "/blog/الكلمات-المفتاحية": "/blog/keyword-research-claude-semrush-guide",
  "/blog/انشاء-موقع-تعريفي-للشركات": "/services/wordpress-nextjs",
  "/blog/باك-لينك-دوفولو": "/blog/backlinks-guide",
  "/blog/برمجة-وتصميم-تطبيقات-ومواقع": "/services/android",
  "/blog/تصدر-نتائج-البحث-في-جوجل": "/blog/ranking-in-2026",
  "/blog/تصميم-متجر-salla": "/services/e-commerce",
  "/blog/تصميم-مواقع-الكترونية-ومتاجر-احترافي": "/services/wordpress-nextjs",
  "/blog/تصميم-موقع-إلكتروني-احترافي": "/services/wordpress-nextjs",
  "/blog/تصميم-موقع-الكتروني-بلغة-java": "/blog",
  "/blog/تصميم-موقع-حجز-فنادق": "/services/wordpress-nextjs",
  "/blog/تصميم-موقع-سياحي": "/blog",
  "/blog/تصميم-موقع-مثل-حراج": "/services/e-commerce",
  "/blog/تصميم-موقع-ووردبريس-متجاوب": "/blog/wordpress-technical-seo",
  "/blog/تكلفة-إنشاء-منصة-إلكترونية": "/pricing",
  "/blog/تكلفة-تصميم-موقع-ووردبريس-2": "/pricing",
  "/blog/حل-مشكلة-عدم-ظهور-الموقع-في-جوجل": "/blog/why-not-on-google",
  "/blog/خدمات-استضافة-الويب": "/blog",
  "/blog/خدمات-السيو-الداخلي-والسيو-التقني": "/blog/on-page-seo-checklist",
  "/blog/خدمات-سيو": "/services/seo",
  "/blog/سعر-تصميم-موقع-الكتروني": "/pricing",
  "/blog/شركة-تسويق-احترافية-في-مصر": "/",
  "/blog/شركة-تصميم-موقع-تعليمي-في-السعودية": "/WebsiteDesignCompanySaudiArabia",
  "/blog/صيانة-المواقع-الالكترونية-الدورية": "/services/wordpress-nextjs",
  "/blog/فحص-موقعك-من-الروابط-الضارة": "/blog/disavow-toxic-links",
  "/blog/كتابة-مقالات-تسويقية": "/blog/seo-content-writing",
  "/blog/كيفية-فحص-موقعك-من-https-وعلاقاتها-باسترات": "/blog/https-site-security-seo",
  "/blog/مبادئ-eeat-في-السيو-seo": "/blog/e-e-a-t-trust",
  "/blog/متجر-إلكتروني": "/services/e-commerce",
  "/blog/موقع-إلكتروني": "/",
  "/blog/نقاط-السيو": "/blog/on-page-seo-checklist",
  "/blog/نماذج-تصميم-مواقع": "/portfolio",
};

/** Old URLs that are not articles at all (an old WooCommerce product) and get a 410 instead of a redirect. */
export const LEGACY_GONE_PATHS: string[] = [
  '/blog/Chirurgical-AnAZoz-Lot-De-2pcs-Hypoallerg-nique-422062',
];

/** The remaining old post slugs under /blog/, which have no impressions and go to the blog index. */
export const LEGACY_BLOG_SLUGS: string[] = [
  "seo-خارج-الصفحة",
  "أتمتة-تحسين-محركات-البحث",
  "أدوات-السيو",
  "أدوات-بناء-المتاجر-الإلكترونية-دليل-ش",
  "أدوات-تحليل-الكلمات-المفتاحية",
  "أسهل-طريقة-لمعرفة-أكثر-الكلمات-بحثا",
  "أفضل-استراتيجيات-لزيادة-التفاعل",
  "أفضل-استضافة-متجر-الكتروني",
  "أفضل-قوالب-ووردبريس",
  "أهمية-باك-لينك",
  "إجراءات-صيانة-مواقع-ووردبريس",
  "إضافة-metaslider-دليل-شامل",
  "إضافة-rank-math",
  "إعداد-تقارير-التسويق-الرقمي",
  "إعداد-خطة-تسويقية",
  "إنشاء-موقع-إلكتروني-في-الشرق-الأوسط",
  "إنشاء-موقع-ووردبريس-3",
  "اصلاح-url-المكرر-وربطه-باستخدام-url-redirection",
  "افضل-شركات-تصميم-مواقع",
  "الكلمات-المفتاحية",
  "انشاء-موقع-تعريفي-للشركات",
  "باك-لينك-دوفولو",
  "برمجة-تطبيقات-اندرويد",
  "برمجة-وتصميم-تطبيقات-ومواقع",
  "تأثير-الكلمات-الرئيسية",
  "تحسين-محركات-البحث-في-السعودية",
  "تحميل-ووردبريس",
  "تصدر-نتائج-البحث-في-جوجل",
  "تصميم-صفحات-الهبوط",
  "تصميم-متجر-salla",
  "تصميم-متجر-إلكتروني",
  "تصميم-متجر-الكتروني",
  "تصميم-مواقع-الكترونية-ومتاجر-احترافي",
  "تصميم-مواقع-ويب-في-مصر",
  "تصميم-موقع-إلكتروني-احترافي",
  "تصميم-موقع-الكتروني-بلغة-java",
  "تصميم-موقع-جامعة",
  "تصميم-موقع-حجز-فنادق",
  "تصميم-موقع-سياحي",
  "تصميم-موقع-مثل-حراج",
  "تصميم-موقع-ووردبريس-متجاوب",
  "تصميم-موقع-ويب-احترافي",
  "تقنيات-تحسين-محركات-البحث",
  "تكلفة-إنشاء-منصة-إلكترونية",
  "تكلفة-تصميم-موقع-ووردبريس-2",
  "حل-مشكلة-عدم-ظهور-الموقع-في-جوجل",
  "خدمات-استضافة-الويب",
  "خدمات-السيو-الداخلي-والسيو-التقني",
  "خدمات-سيو",
  "خطة-محتوى-شهرية",
  "زيادة-زوار-الموقع-مجانا",
  "سعر-تصميم-موقع-الكتروني",
  "شركات-الاستضافة",
  "شركات-تصميم-المواقع-في-مصر",
  "شركة-اعلانات-سوشيال-ميديا",
  "شركة-تحسين-محركات-البحث",
  "شركة-تسويق-احترافية-في-مصر",
  "شركة-تصميم-متجر-الكتروني",
  "شركة-تصميم-مواقع-3",
  "شركة-تصميم-موقع-تعليمي-في-السعودية",
  "شركة-تطوير-المواقع-الالكترونية",
  "شركة-خدمات-تسويقية-في-السعودية",
  "شركة-متخصصة-تهيئة-محركات-البحث",
  "صيانة-المواقع-الالكترونية-الدورية",
  "طريقة-لإنشاء-موقع-إلكتروني",
  "فحص-موقعك-من-الروابط-الضارة",
  "كتابة-مقالات-تسويقية",
  "كتابة-مقالات-متوافقة-مع-السيو",
  "كيف-تحصل-على-أرخص-شركة-تصميم-مواقع-دليل",
  "كيفية-تصميم-مدونة-إحترافية",
  "كيفية-فحص-موقعك-من-https-وعلاقاتها-باسترات",
  "مبادئ-eeat-في-السيو-seo",
  "متجر-إلكتروني",
  "موقع-إلكتروني",
  "نقاط-السيو",
  "نماذج-تصميم-مواقع",
  "ووردبريس-wordpress",
];

/** Old root-level paths, mapped to the closest section that exists today. */
export const LEGACY_ROOT_TARGETS: Record<string, string> = {
  "/SECompanyDubai": "/SEOCompanyDubai",
  "/android": "/services/android",
  "/wizard": "/",
  "/أدوات-بناء-المتاجر-الإلكترونية-دليل-ش": "/services/e-commerce",
  "/أفضل-استضافة-متجر-الكتروني": "/services/e-commerce",
  "/الكلمات-المفتاحية": "/blog",
  "/المحتوى-المكرر": "/blog/duplicate-content-canonical",
  "/تأثير-الكلمات-الرئيسية": "/blog",
  "/تصميم-مواقع-بأفضل-الأسعار": "/pricing",
  "/تصميم-موقع-الكتروني-2": "/services/wordpress-nextjs",
  "/تصميم-موقع-الكتروني-بلغة-css": "/blog/تصميم-موقع-الكتروني-بلغة-css",
  "/تصميم-موقع-ووردبريس-متجاوب": "/services/wordpress-nextjs",
  "/خدمات-سيو": "/services/seo",
  "/كتابة-مقالات-متوافقة-مع-السيو": "/services/content-writing",
  "/موقع-إلكتروني": "/",
};

/** Percent-encode a path the way it arrives on the request line. */
const encodePath = (path: string) => encodeURI(path);

export function legacyRedirects(): LegacyRedirect[] {
  const blogRedirects = LEGACY_BLOG_SLUGS.map((slug) => {
    const path = `/blog/${slug}`;
    return {
      source: encodePath(path),
      destination: encodePath(EXACT_TARGETS[path] ?? '/blog'),
      permanent: true,
    };
  });

  const rootRedirects = Object.entries(LEGACY_ROOT_TARGETS).map(([path, destination]) => ({
    source: encodePath(path),
    destination: encodePath(destination),
    permanent: true,
  }));

  return [...blogRedirects, ...rootRedirects];
}
