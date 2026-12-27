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

/**
 * The approved old-URL map (27 Dec 2026): every one of the 122 URLs in the Search
 * Console 404 export that maps clearly onto a live page, keyed by its decoded path.
 * Generated from the export itself, never retyped, so the path matches the request
 * line character for character. These win over the earlier blanket fallbacks above;
 * the six URLs left for the client and the seven that should stay gone are absent on
 * purpose and keep whatever behaviour they had.
 */
export const APPROVED_TARGETS: Record<string, string> = {
  "/SECompanyDubai": "/SEOCompanyDubai",
  "/android": "/services/android",
  "/blog/seo-خارج-الصفحة": "/blog/backlinks-guide",
  "/blog/أدوات-السيو": "/blog/seo-tools",
  "/blog/أدوات-بناء-المتاجر-الإلكترونية-دليل-ش": "/services/e-commerce",
  "/blog/أدوات-تحليل-الكلمات-المفتاحية": "/blog/seo-tools",
  "/blog/أسهل-طريقة-لمعرفة-أكثر-الكلمات-بحثًا": "/blog/keyword-research-claude-semrush-guide",
  "/blog/أفضل-استراتيجيات-لزيادة-التفاعل": "/services/social-media",
  "/blog/أفضل-قوالب-ووردبريس": "/services/wordpress-nextjs",
  "/blog/أهمية-باك-لينك": "/blog/backlinks-guide",
  "/blog/إجراءات-صيانة-مواقع-ووردبريس": "/blog/wordpress-technical-seo",
  "/blog/إضافة-metaslider-دليل-شامل": "/blog/wordpress-technical-seo",
  "/blog/إضافة-rank-math": "/blog/wordpress-technical-seo",
  "/blog/إعداد-تقارير-التسويق-الرقمي": "/blog/seo-reports-what-to-receive-monthly",
  "/blog/إنشاء-موقع-إلكتروني-في-الشرق-الأوسط": "/services/wordpress-nextjs",
  "/blog/إنشاء-موقع-ووردبريس-3": "/blog/wordpress-technical-seo",
  "/blog/اصلاح-url-المكرر-وربطه-باستخدام-url-redirection": "/blog/duplicate-content-canonical",
  "/blog/افضل-شركات-تصميم-مواقع": "/WebsiteDesignCompanyEgypt",
  "/blog/الكلمات-المفتاحية": "/blog/long-tail-keywords",
  "/blog/انشاء-موقع-تعريفي-للشركات": "/services/wordpress-nextjs",
  "/blog/باك-لينك-دوفولو": "/blog/backlinks-guide",
  "/blog/برمجة-تطبيقات-اندرويد": "/services/android",
  "/blog/برمجة-وتصميم-تطبيقات-ومواقع": "/services/android",
  "/blog/تأثير-الكلمات-الرئيسية": "/blog/long-tail-keywords",
  "/blog/تحسين-محركات-البحث-في-السعودية": "/SEOCompanySaudiArabia",
  "/blog/تحميل-ووردبريس": "/blog/wordpress-technical-seo",
  "/blog/تصدر-نتائج-البحث-في-جوجل": "/blog/ranking-in-2026",
  "/blog/تصميم-صفحات-الهبوط": "/blog/service-pages-seo",
  "/blog/تصميم-متجر-salla": "/services/e-commerce",
  "/blog/تصميم-متجر-إلكتروني": "/services/e-commerce",
  "/blog/تصميم-متجر-الكتروني": "/services/e-commerce",
  "/blog/تصميم-مواقع-الكترونية-ومتاجر-احترافي": "/services/e-commerce",
  "/blog/تصميم-مواقع-بأفضل-الأسعار": "/pricing",
  "/blog/تصميم-مواقع-ويب-في-مصر": "/WebsiteDesignCompanyEgypt",
  "/blog/تصميم-موقع-إلكتروني-احترافي": "/services/wordpress-nextjs",
  "/blog/تصميم-موقع-حجز-فنادق": "/services/wordpress-nextjs",
  "/blog/تصميم-موقع-سياحي": "/services/wordpress-nextjs",
  "/blog/تصميم-موقع-مثل-حراج": "/services/e-commerce",
  "/blog/تصميم-موقع-ووردبريس-متجاوب": "/services/wordpress-nextjs",
  "/blog/تصميم-موقع-ويب-احترافي": "/services/wordpress-nextjs",
  "/blog/تقنيات-تحسين-محركات-البحث": "/services/seo",
  "/blog/تكلفة-إنشاء-منصة-إلكترونية": "/pricing",
  "/blog/تكلفة-تصميم-موقع-ووردبريس-2": "/pricing",
  "/blog/حل-مشكلة-عدم-ظهور-الموقع-في-جوجل": "/blog/why-not-on-google",
  "/blog/خدمات-السيو-الداخلي-والسيو-التقني": "/services/seo",
  "/blog/خدمات-السيو-لشركة-يونيك": "/blog/seo-agency-services",
  "/blog/خدمات-سيو": "/services/seo",
  "/blog/خطة-محتوى-شهرية": "/blog/seo-content-writing",
  "/blog/زيادة-زوار-الموقع-مجاناً": "/blog/ranking-in-2026",
  "/blog/سعر-تصميم-موقع-الكتروني": "/pricing",
  "/blog/شركات-تصميم-المواقع-في-مصر": "/WebsiteDesignCompanyEgypt",
  "/blog/شركة-اعلانات-سوشيال-ميديا": "/services/social-media",
  "/blog/شركة-تحسين-محركات-البحث": "/services/seo",
  "/blog/شركة-تسويق-احترافية-في-مصر": "/SEOCompanyEgypt",
  "/blog/شركة-تصميم-متجر-الكتروني": "/services/e-commerce",
  "/blog/شركة-تصميم-موقع-تعليمي-في-السعودية": "/case-studies/quraany",
  "/blog/شركة-تطوير-المواقع-الالكترونية": "/services/wordpress-nextjs",
  "/blog/شركة-خدمات-تسويقية-في-السعودية": "/SEOCompanySaudiArabia",
  "/blog/شركة-متخصصة-تهيئة-محركات-البحث": "/services/seo",
  "/blog/صيانة-المواقع-الالكترونية-الدورية": "/blog/wordpress-technical-seo",
  "/blog/طريقة-لإنشاء-موقع-إلكتروني": "/services/wordpress-nextjs",
  "/blog/فحص-موقعك-من-الروابط-الضارة": "/blog/disavow-toxic-links",
  "/blog/كتابة-مقالات-تسويقية": "/blog/seo-content-writing",
  "/blog/كتابة-مقالات-متوافقة-مع-السيو": "/blog/seo-content-writing",
  "/blog/كيف-تحصل-على-أرخص-شركة-تصميم-مواقع-دليل": "/pricing",
  "/blog/كيفية-تصميم-مدونة-إحترافية": "/blog/blogging-seo",
  "/blog/كيفية-فحص-موقعك-من-https-وعلاقاتها-باسترات": "/blog/https-site-security-seo",
  "/blog/مبادئ-eeat-في-السيو-seo": "/blog/e-e-a-t-trust",
  "/blog/متجر-إلكتروني": "/services/e-commerce",
  "/blog/موقع-إلكتروني": "/services/wordpress-nextjs",
  "/blog/نقاط-السيو": "/blog/on-page-seo-checklist",
  "/blog/نماذج-تصميم-مواقع": "/portfolio",
  "/blog/ووردبريس-wordpress": "/blog/wordpress-technical-seo",
  "/en/WebsiteDesignCompanyUAE": "/en/WebsiteDesignCompanyDubai",
  "/en/saudi-seo": "/en/SEOCompanySaudiArabia",
  "/أدوات-بناء-المتاجر-الإلكترونية-دليل-ش": "/services/e-commerce",
  "/الكلمات-المفتاحية": "/blog/long-tail-keywords",
  "/المحتوى-المكرر": "/blog/duplicate-content-canonical",
  "/انشاء-موقع-تعريفي-للشركات": "/services/wordpress-nextjs",
  "/تأثير-الكلمات-الرئيسية": "/blog/long-tail-keywords",
  "/تصميم-مواقع-بأفضل-الأسعار": "/pricing",
  "/تصميم-موقع-الكتروني-بلغة-css": "/blog/تصميم-موقع-الكتروني-بلغة-css",
  "/تصميم-موقع-ووردبريس-متجاوب": "/services/wordpress-nextjs",
  "/حل-مشكلة-عدم-ظهور-الموقع-في-جوجل": "/blog/why-not-on-google",
  "/خدمات-سيو": "/services/seo",
  "/كتابة-مقالات-متوافقة-مع-السيو": "/blog/seo-content-writing",
  "/كيفية-تصميم-مدونة-إحترافية": "/blog/blogging-seo",
  "/موقع-إلكتروني": "/services/wordpress-nextjs",
  "/نماذج-تصميم-مواقع": "/portfolio",
};

/**
 * A second set of old URLs, taken from the Search Console report of pages Google
 * crawled but never indexed (report of 21 Dec 2026). None of them is a live page:
 * each one is an old WordPress address that returns 404 today, and each maps onto a
 * live page that answers the same topic. Four URLs from that report had no live
 * counterpart and are deliberately absent, so they keep returning 404.
 */
export const CRAWLED_NOT_INDEXED_TARGETS: Record<string, string> = {
  "/blog/إضافة-google-analytics-إلى-موقعك-الإلكتروني": "/blog/ga4-for-seo",
  "/blog/تحليل-البيانات-من-جوجل-أناليتكس": "/blog/ga4-for-seo",
  "/blog/تحليل-تفاعل-الجمهور-المستهدف": "/blog/ga4-for-seo",
  "/blog/توثيق-المتجر-الالكتروني": "/blog/https-site-security-seo",
  "/blog/حماية-وتأمين-مواقع-الويب": "/blog/https-site-security-seo",
  "/blog/شهادة-ssl": "/blog/https-site-security-seo",
  "/blog/أهمية-أنواع-الكلمات-المفتاحية": "/blog/keyword-research-claude-semrush-guide",
  "/blog/طريقة-استخدام-كلمات-lsi-ووضعها-في-الموقع": "/blog/keyword-research-claude-semrush-guide",
  "/blog/فحص-noindex-واصلاحها": "/blog/search-console-indexing-issues",
  "/blog/كتابة-وصف-المنتجات-للمتاجر": "/blog/seo-content-writing",
  "/blog/تحليل-أداء-المواقع": "/blog/seo-kpis",
  "/blog/أسعار-خدمات-السيو": "/blog/seo-pricing",
  "/blog/تحسين-سرعة-موقع-الويب": "/blog/site-speed-core-web-vitals",
  "/blog/تقنيات-لتحسين-بنية-الموقع": "/blog/site-structure-urls",
  "/blog/إنشاء-موقع-ووردبريس-2": "/blog/wordpress-technical-seo",
  "/blog/ووردبريس-بالعربية": "/blog/wordpress-technical-seo",
  "/blog/تكلفة-تصميم-متجر-إلكتروني": "/pricing",
  "/blog/برمجة-التطبيقات": "/services/android",
  "/blog/إنشاء-متجر-إلكتروني": "/services/e-commerce",
  "/blog/انشاء-متجر-الكتروني": "/services/e-commerce",
  "/blog/منصة-لتصميم-متجر-الكتروني": "/services/e-commerce",
  "/blog/تحسين-محركات-البحث-14": "/services/seo",
  "/blog/تحسين-محركات-البحث-15": "/services/seo",
  "/blog/انشاء-موقع-الكتروني": "/services/wordpress-nextjs",
  "/blog/تصميم-موقع-تعريفي-للشركة": "/services/wordpress-nextjs",
  "/blog/تصميم-موقع-رحلات-سفاري": "/services/wordpress-nextjs",
  "/blog/تصميم-موقع-شركة-استثمارات": "/services/wordpress-nextjs",
  "/blog/موقع-الكتروني-يناسب-مؤسستك": "/services/wordpress-nextjs",

};

/** Percent-encode a path the way it arrives on the request line. */
const encodePath = (path: string) => encodeURI(path);

export function legacyRedirects(): LegacyRedirect[] {
  const map = new Map<string, string>();
  // Next strips a trailing slash with its own 308 before it evaluates redirects, so a
  // rule keyed on the slashed form would never match. Key every rule on the bare path.
  const key = (path: string) => (path.length > 1 ? path.replace(/\/+$/, '') : path);

  for (const slug of LEGACY_BLOG_SLUGS) {
    const path = `/blog/${slug}`;
    map.set(key(path), EXACT_TARGETS[path] ?? '/blog');
  }

  for (const [path, destination] of Object.entries(LEGACY_ROOT_TARGETS)) {
    map.set(key(path), destination);
  }

  // Approved per-URL targets override the fallbacks above. One rule per path covers
  // the trailing-slash pair, since Next normalises the slash with its own 308.
  for (const [path, destination] of Object.entries(APPROVED_TARGETS)) {
    map.set(key(path), destination);
  }

  for (const [path, destination] of Object.entries(CRAWLED_NOT_INDEXED_TARGETS)) {
    map.set(key(path), destination);
  }

  return [...map.entries()].map(([path, destination]) => ({
    source: encodePath(path),
    destination: encodePath(destination),
    permanent: true,
  }));
}
