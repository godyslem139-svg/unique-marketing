/**
 * دراسات الحالة: لإضافة دراسة جديدة أضف عنصراً جديداً في CASE_STUDIES.
 * الصفحة (/case-studies/<slug>) والتاب في صفحات السعودية وخريطة الموقع تتولد تلقائياً.
 */

export type Lang = "ar" | "en";
export type Localized = Record<Lang, string>;

export interface CaseImage {
  src: string;
  width: number;
  height: number;
  alt: Localized;
  caption?: Localized;
}

export interface CaseReview {
  name: string;
  /** Original wording as shown on Google; "…" marks a review Google shortens. */
  text: string;
  en: string;
}

export interface CaseStudy {
  slug: string;
  /** Tab label */
  name: Localized;
  client: Localized;
  sector: Localized;
  location: Localized;
  websiteUrl: string;
  metaTitle: Localized;
  metaDescription: Localized;
  title: Localized;
  summary: Localized;
  services: Localized[];
  metrics: { value: string; label: Localized; note: Localized }[];
  challenge: Localized[];
  steps: { title: Localized; text: Localized }[];
  websiteImage: CaseImage;
  websitePoints: Localized[];
  pageSpeed: { mobile: CaseImage; desktop: CaseImage; rows: { label: Localized; mobile: number; desktop: number }[] };
  search: { image: CaseImage; period: Localized; rows: { label: Localized; before: string; after: string }[] };
  business: {
    profileName: string;
    rating: string;
    reviewCount: number;
    image: CaseImage;
    mapUrl: string;
    mapEmbedUrl: string;
    reviews: CaseReview[];
    reviewImages: CaseImage[];
  };
  /**
   * اسم ملف الفيديو بعد رفعه داخل public، مثال: "amnkhaligi.mp4"
   * طالما القيمة فارغة تظهر شاشة "الفيديو قريباً" مكانه.
   */
  video: string;
  datePublished: string;
}

const AMN = "/case-studies/amnkhaligi";

const reviewShot = (n: number, width: number, height: number): CaseImage => ({
  src: `${AMN}/google-reviews-${n}.png`,
  width,
  height,
  alt: {
    ar: `لقطة ${n} من تقييمات عملاء أساس الأمن الخليجي على جوجل`,
    en: `Screenshot ${n} of Al-Amn Al-Khaligi customer reviews on Google`,
  },
});

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "amnkhaligi",
    name: { ar: "الأمن الخليجي", en: "Al-Amn Al-Khaligi" },
    client: { ar: "أساس الأمن الخليجي", en: "Asas Al-Amn Al-Khaligi" },
    sector: { ar: "كشف تسربات المياه والعزل والصيانة", en: "Leak detection, insulation and maintenance" },
    location: { ar: "الخرج، السعودية", en: "Al-Kharj, Saudi Arabia" },
    websiteUrl: "https://www.amnkhaligi.com/",
    metaTitle: {
      ar: "دراسة حالة الأمن الخليجي: سيو وموقع جديد | Unique",
      en: "Case Study: Al-Amn Al-Khaligi SEO & Website | Unique",
    },
    metaDescription: {
      ar: "كيف ساعدنا شركة خدمات في الخرج على زيادة نقرات جوجل من 407 إلى 1,620 خلال 3 أشهر، بموقع جديد وملف Google Business Profile عليه 15 تقييماً بمتوسط 5.0.",
      en: "How a home-services company in Al-Kharj grew Google clicks from 407 to 1,620 in 3 months, with a new website and a Google Business Profile rated 5.0 by 15 customers.",
    },
    title: {
      ar: "من موقع لا يجلب عملاء إلى نحو 4 أضعاف النقرات من جوجل",
      en: "From a website that brought no customers to nearly 4x the clicks from Google",
    },
    summary: {
      ar: "شركة خدمات منزلية في الخرج كان لديها موقع كثير المشاكل ولا يحقق لها نتيجة. بنينا لها موقعاً جديداً وملف نشاط تجاري على جوجل من الصفر، فزادت الزيارات من البحث وبدأ العملاء يكتبون تقييماتهم على الخريطة.",
      en: "A home-services company in Al-Kharj had a website full of problems that brought in nothing. We built a new website and a Google Business Profile from scratch. Search visits grew, and customers started leaving reviews on Google Maps.",
    },
    services: [
      { ar: "تصميم وبرمجة الموقع", en: "Website design and development" },
      { ar: "تحسين محركات البحث SEO", en: "SEO" },
      { ar: "Google Business Profile", en: "Google Business Profile" },
      { ar: "السيو المحلي وخرائط جوجل", en: "Local SEO and Google Maps" },
    ],
    metrics: [
      {
        value: "1,620",
        label: { ar: "نقرة من بحث جوجل", en: "clicks from Google Search" },
        note: { ar: "كانت 407 في الأشهر الثلاثة السابقة", en: "up from 407 in the previous 3 months" },
      },
      {
        value: "148K",
        label: { ar: "ظهور في نتائج البحث", en: "impressions in search results" },
        note: { ar: "كانت 36.8 ألف في الأشهر الثلاثة السابقة", en: "up from 36.8K in the previous 3 months" },
      },
      {
        value: "11.6",
        label: { ar: "متوسط الترتيب في جوجل", en: "average position on Google" },
        note: { ar: "كان 19، والرقم الأقل أفضل", en: "improved from 19 (lower is better)" },
      },
      {
        value: "5.0",
        label: { ar: "متوسط التقييم على جوجل", en: "average rating on Google" },
        note: { ar: "من 15 تقييماً", en: "from 15 reviews" },
      },
    ],
    challenge: [
      { ar: "الموقع القديم لم يكن يجلب للعميل طلبات.", en: "The old website was not bringing the client any enquiries." },
      { ar: "مشاكل كثيرة في الموقع جعلت البناء من جديد أفضل من الترقيع.", en: "It had so many problems that rebuilding made more sense than patching." },
      {
        ar: "الشركة تعمل في أكثر من خدمة داخل الخرج وما حولها، وكل خدمة يبحث عنها العميل بكلمات مختلفة.",
        en: "The company offers many services in and around Al-Kharj, and customers search for each one with different words.",
      },
    ],
    steps: [
      {
        title: { ar: "خطة العمل", en: "The plan" },
        text: {
          ar: "راجعنا الموقع القديم مع العميل، واقترحنا موقعاً جديداً مع حضور قوي على خرائط جوجل.",
          en: "We reviewed the old website with the client and proposed a new one, backed by a strong presence on Google Maps.",
        },
      },
      {
        title: { ar: "موقع جديد سريع", en: "A fast new website" },
        text: {
          ar: "صممنا وبرمجنا الموقع بالكامل، وخصصنا صفحة مستقلة لكل خدمة مع أزرار اتصال وواتساب ظاهرة.",
          en: "We designed and built the whole site, with a dedicated page for each service and clear call and WhatsApp buttons.",
        },
      },
      {
        title: { ar: "السيو والمحتوى", en: "SEO and content" },
        text: {
          ar: "جهزنا خريطة الموقع ومقالات تجيب عن الأسئلة التي يبحث عنها أهل الخرج والرياض.",
          en: "We set up the sitemap and published articles answering what people in Al-Kharj and Riyadh search for.",
        },
      },
      {
        title: { ar: "ملف النشاط على جوجل", en: "Google Business Profile" },
        text: {
          ar: "أنشأنا الملف ووثقناه وربطناه بالموقع، ثم تابعنا التقييمات والرد عليها.",
          en: "We created and verified the profile, linked it to the website, then followed up on reviews and replies.",
        },
      },
    ],
    websiteImage: {
      src: `${AMN}/website.webp`,
      width: 1440,
      height: 900,
      alt: { ar: "الصفحة الرئيسية لموقع أساس الأمن الخليجي الجديد", en: "Home page of the new Asas Al-Amn Al-Khaligi website" },
    },
    websitePoints: [
      { ar: "صفحة مستقلة لكل خدمة من الخدمات التسع", en: "A separate page for each of the nine services" },
      { ar: "اتصال وواتساب بضغطة واحدة من أي صفحة", en: "One-tap call and WhatsApp on every page" },
      { ar: "مدونة تستهدف أسئلة البحث المحلي", en: "A blog that targets local search questions" },
      { ar: "بيانات منظمة LocalBusiness ليفهم جوجل النشاط", en: "LocalBusiness structured data so Google understands the business" },
    ],
    pageSpeed: {
      mobile: {
        src: `${AMN}/pagespeed-mobile.png`,
        width: 1083,
        height: 834,
        alt: { ar: "نتيجة PageSpeed Insights على الجوال: الأداء 100", en: "PageSpeed Insights mobile result: performance 100" },
        caption: { ar: "الجوال", en: "Mobile" },
      },
      desktop: {
        src: `${AMN}/pagespeed-desktop.png`,
        width: 1282,
        height: 829,
        alt: { ar: "نتيجة PageSpeed Insights على الكمبيوتر: الأداء 97", en: "PageSpeed Insights desktop result: performance 97" },
        caption: { ar: "الكمبيوتر", en: "Desktop" },
      },
      rows: [
        { label: { ar: "الأداء", en: "Performance" }, mobile: 100, desktop: 97 },
        { label: { ar: "إمكانية الوصول", en: "Accessibility" }, mobile: 96, desktop: 96 },
        { label: { ar: "أفضل الممارسات", en: "Best practices" }, mobile: 100, desktop: 100 },
        { label: { ar: "تحسين محركات البحث", en: "SEO" }, mobile: 100, desktop: 100 },
      ],
    },
    search: {
      image: {
        src: `${AMN}/google-search-console.png`,
        width: 1389,
        height: 556,
        alt: {
          ar: "تقرير الأداء في Google Search Console: ‏1.62 ألف نقرة و148 ألف ظهور مقارنة بـ 407 نقرات و36.8 ألف ظهور",
          en: "Google Search Console performance report: 1.62K clicks and 148K impressions versus 407 clicks and 36.8K impressions",
        },
      },
      period: {
        ar: "آخر 3 أشهر مقارنة بالأشهر الثلاثة السابقة، حتى 15 ديسمبر 2026",
        en: "Last 3 months compared with the previous 3 months, as of 15 December 2026",
      },
      rows: [
        { label: { ar: "النقرات", en: "Clicks" }, before: "407", after: "1,620" },
        { label: { ar: "مرات الظهور", en: "Impressions" }, before: "36,800", after: "148,000" },
        { label: { ar: "متوسط الترتيب", en: "Average position" }, before: "19", after: "11.6" },
      ],
    },
    business: {
      profileName: "فيصل هزاع فارس السميح للتشغيل والصيانة",
      rating: "5.0",
      reviewCount: 15,
      image: {
        src: `${AMN}/google-business-profile.png`,
        width: 1297,
        height: 380,
        alt: {
          ar: "ملف النشاط التجاري على جوجل بتقييم 5.0 من 15 تعليقاً",
          en: "Google Business Profile with a 5.0 rating from 15 reviews",
        },
      },
      mapUrl: "https://www.google.com/maps?cid=2282644522387078144",
      mapEmbedUrl:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d466000!2d47.0895052!3d23.858974!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8a7182daa20c2b5d%3A0x1fad9519615f7c00!2z2YHZiti12YQg2YfYstin2Lkg2YHYp9ix2LMg2KfZhNiz2YXZititINmE2YTYqti02LrZitmEINmI2KfZhNi12YrYp9mG2Kk!5e0!3m2!1s{lang}!2ssa",
      reviews: [
        {
          name: "MQLL2",
          text: "سعر معقول. تقيم صراحه تعاملهم طيب وطلعلي مشكله عطول وسهوله من شغل ناس من قبل وحللي مشكله…",
          en: "Fair price. Honestly, they are good to deal with. They found the problem right away, left over from other people's work, and solved it…",
        },
        {
          name: "أبوعبدالرحمن",
          text: "كان عندي تسريب داخل الحمام وتم اكتشافها عبر اجهزة كشف التسرب وتم تكسير المكان والاصلاح بطريقه احترافيه وانصح بالتعامل معهم",
          en: "I had a leak in the bathroom. They found it with leak detection devices, opened the spot and repaired it professionally. I recommend them.",
        },
        {
          name: "ناصر عبدالعزيز المزيعل",
          text: "بصراحه شغل بحي وأمانه وإخلاص واحترامي ل ابو عمار عمل متقن…",
          en: "Honest, sincere work. My respect to Abu Ammar, a job well done…",
        },
        { name: "bq Design", text: "بطل حل لي المشكله في نص ساعه…", en: "A champion. He solved my problem in half an hour…" },
        {
          name: "مصعب عكاشة",
          text: "ماشاء الله تبارك عمل ممتاز و ب احترافية الله يعطي العافية المهندس ابو عمار",
          en: "Excellent, professional work. Thank you to engineer Abu Ammar.",
        },
        {
          name: "محمد السيد السبع",
          text: "شكرا لا أبو عمار شغل ممتاز جدا شركة كشف تسرب المياه بالخرج شكرا للمعامله الطيبة",
          en: "Thanks to Abu Ammar, very good work from the leak detection company in Al-Kharj. Thank you for the kind treatment.",
        },
        {
          name: "عبدالرحمن العامر",
          text: "شكرا شركة كشف تسريب المياه في الخرج شغل ممتاز جدا جزاهم الله خير",
          en: "Thank you to the leak detection company in Al-Kharj. Very good work.",
        },
        {
          name: "صلاح الحربي",
          text: "اشكر الفني ابوعمار على حسن التعامل واخلاقه الطيبه واخلاصه في عمله وبالتوفيق",
          en: "Thanks to the technician Abu Ammar for his good manners and dedication to his work.",
        },
        { name: "Sh Hu", text: "سعر معقول. شغلهم نظيف والتزام بالوقت", en: "Fair price. Clean work, and they were on time." },
      ],
      reviewImages: [
        reviewShot(1, 511, 770),
        reviewShot(2, 511, 692),
        reviewShot(3, 503, 666),
        reviewShot(4, 511, 720),
        reviewShot(5, 507, 727),
        reviewShot(6, 509, 494),
      ],
    },
    video: "case study.mp4",
    datePublished: "2026-12-15",
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((c) => c.slug === slug);
}

export function caseStudyPath(slug: string, lang: Lang): string {
  return `${lang === "en" ? "/en" : ""}/case-studies/${slug}`;
}

/** Saudi landing pages served from Sanity through [...slug] that show the case-studies section. */
export const SAUDI_SANITY_PAGES = new Set([
  "WebsiteDesignCompanySaudiArabia",
  "WebsiteDesignCompanyRiyadh",
  "WebsiteDesignCompanyJeddah",
]);
