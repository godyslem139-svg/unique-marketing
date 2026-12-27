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
  /** Optional: only where a real, stated figure exists. Project cases omit it. */
  metrics?: { value: string; label: Localized; note: Localized }[];
  challenge?: Localized[];
  steps?: { title: Localized; text: Localized }[];
  websiteImage: CaseImage;
  /**
   * Optional, ordered. More screenshots that back the case up — PageSpeed and
   * Lighthouse reports, Search Console, before/after. The website screenshot is
   * always first on the page; these follow the results section, each with its
   * own caption. Cases without them render exactly as before.
   */
  evidence?: CaseImage[];
  websitePoints: Localized[];
  pageSpeed?: { mobile: CaseImage; desktop: CaseImage; rows: { label: Localized; mobile: number; desktop: number }[] };
  search?: { image: CaseImage; period: Localized; rows: { label: Localized; before: string; after: string }[] };
  business?: {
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
      ar: "شركة خدمات منزلية في الخرج، بحسب العميل، كان لديها موقع كثير المشاكل ولا يحقق لها نتيجة. بنينا لها موقعاً جديداً وملف نشاط تجاري على جوجل من الصفر، فزادت الزيارات من البحث وبدأ العملاء يكتبون تقييماتهم على الخريطة.",
      en: "According to the client, a home-services company in Al-Kharj had a website full of problems that brought in nothing. We built a new website and a Google Business Profile from scratch. Search visits grew, and customers started leaving reviews on Google Maps.",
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
      { ar: "بحسب العميل، الموقع القديم لم يكن يجلب له طلبات.", en: "According to the client, the old website was not bringing any enquiries." },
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
    video: "case-studies/amnkhaligi/amnkhaligi-case-study.mp4",
    datePublished: "2026-12-15",
  },
  {
    slug: "ads-agency",
    name: { ar: "وكالة الإعلانات والتسويق", en: "ADS Marketing Agency" },
    client: { ar: "وكالة الإعلانات والتسويق", en: "ADS Marketing Agency" },
    sector: { ar: "تسويق وإعلانات", en: "Marketing & ads" },
    location: { ar: "أونلاين", en: "Online" },
    websiteUrl: "https://www.adsagencymarketing.com/",
    metaTitle: { ar: "موقع وكالة إعلانات وتسويق | Unique", en: "Ads and marketing agency site: services and work | Unique" },
    metaDescription: { ar: "دراسة حالة: موقع تعريفي لوكالة إعلانات، خدماته وأعماله وزر تواصل مباشر على واتساب.", en: "A marketing agency site that lays out the services and the agency's work, with a WhatsApp button for direct contact from any page." },
    title: { ar: "موقع وكالة إعلانات: خدمات التسويق والإعلان في صفحة واحدة", en: "Ads and marketing agency site: services and work" },
    summary: { ar: "موقع تعريفي لوكالة إعلانات وتسويق، يعرض الخدمات وأعمال الوكالة وزر واتساب للتواصل المباشر من أي صفحة.", en: "A marketing agency site that lays out the services and the agency's work, with a WhatsApp button for direct contact from any page." },
    services: [{ ar: "تصميم وتطوير الموقع", en: "Website design and build" }, { ar: "صفحات الخدمات", en: "Service pages" }],
    websiteImage: {
      src: "/ads.webp",
      width: 1792,
      height: 2400,
      alt: { ar: "الصفحة الرئيسية لموقع وكالة الإعلانات والتسويق", en: "The home page of ADS Marketing Agency" },
    },
    websitePoints: [{ ar: "زر واتساب مباشر للتواصل", en: "Direct WhatsApp button" }, { ar: "صفحات خدمات منفصلة لكل نشاط", en: "Separate service pages" }, { ar: "تصميم متجاوب يعمل على الموبايل", en: "Responsive layout that works on mobile" }],
    video: "case-studies/ads-agency/ads-agency-case-study.mp4",
    datePublished: "2026-12-21",
  },
  {
    slug: "ahmt-egypt-travel",
    name: { ar: "شركة أحمد مصر للسياحة", en: "AHMT Egypt Travel" },
    client: { ar: "شركة أحمد مصر للسياحة", en: "AHMT Egypt Travel" },
    sector: { ar: "سياحة وسفر", en: "Travel & tourism" },
    location: { ar: "مصر", en: "Egypt" },
    websiteUrl: "https://www.ahmtegypttravel.com/",
    metaTitle: { ar: "موقع شركة سياحة وسفر | أحمد مصر للسياحة | Unique", en: "Egyptian travel company site: trips and services | Unique" },
    metaDescription: { ar: "دراسة حالة: موقع شركة سياحة مصرية يعرض البرامج والخدمات مع تواصل مباشر عبر واتساب والهاتف.", en: "A site for an Egyptian travel company: programmes and services, with phone and WhatsApp contact in the page itself." },
    title: { ar: "موقع شركة سياحة: برامج الرحلات والخدمات في واجهة عربية", en: "Egyptian travel company site: trips and services" },
    summary: { ar: "موقع لشركة سياحة وسفر مصرية، يعرض البرامج والخدمات مع أرقام هاتف وواتساب للتواصل مع الشركة مباشرة.", en: "A site for an Egyptian travel company: programmes and services, with phone and WhatsApp contact in the page itself." },
    services: [{ ar: "تصميم وتطوير الموقع", en: "Website design and build" }, { ar: "هيكل صفحات الرحلات", en: "Trip page structure" }],
    websiteImage: {
      src: "/ahmtegypttravel.webp",
      width: 1600,
      height: 2143,
      alt: { ar: "الصفحة الرئيسية لموقع شركة أحمد مصر للسياحة", en: "The home page of AHMT Egypt Travel" },
    },
    websitePoints: [{ ar: "واجهة عربية للزائر المحلي", en: "Arabic interface for local visitors" }, { ar: "واتساب وأرقام هاتف مباشرة", en: "WhatsApp and phone links" }, { ar: "عرض البرامج في أقسام واضحة", en: "Programmes grouped in clear sections" }],
    evidence: [
      {
        src: "/case-studies/ahmt-egypt-travel/pagespeed-desktop.jpg",
        width: 1231,
        height: 820,
        alt: { ar: "تقرير PageSpeed Insights لموقع شركة أحمد مصر للسياحة على الديسكتوب", en: "PageSpeed Insights report for AHMT Egypt Travel on desktop" },
        caption: { ar: "ديسكتوب", en: "Desktop" },
      },
      {
        src: "/case-studies/ahmt-egypt-travel/pagespeed-mobile.jpg",
        width: 1104,
        height: 813,
        alt: { ar: "تقرير PageSpeed Insights لموقع شركة أحمد مصر للسياحة على الموبايل", en: "PageSpeed Insights report for AHMT Egypt Travel on mobile" },
        caption: { ar: "موبايل", en: "Mobile" },
      },
    ],
    video: "case-studies/ahmt-egypt-travel/ahmt-egypt-travel-case-study.mp4",
    datePublished: "2026-12-21",
  },
  {
    slug: "kuwaitmart-blog",
    name: { ar: "مدونة كويت مارت", en: "Kuwait Mart Blog" },
    client: { ar: "مدونة كويت مارت", en: "Kuwait Mart Blog" },
    sector: { ar: "متجر ومدونة", en: "Store & blog" },
    location: { ar: "الكويت", en: "Kuwait" },
    websiteUrl: "https://blog-ar.kuwaitmart.com/",
    metaTitle: { ar: "مدونة متجر إلكتروني كويتي | كويت مارت | Unique", en: "An Arabic blog for a Kuwaiti online store | Unique" },
    metaDescription: { ar: "دراسة حالة: مدونة عربية لمتجر إلكتروني كويتي، تنشر المقالات وتربطها بصفحات المنتجات.", en: "An Arabic blog attached to a Kuwaiti online store, used to publish articles and link them back to the store's product pages." },
    title: { ar: "مدونة عربية لمتجر إلكتروني كويتي", en: "An Arabic blog for a Kuwaiti online store" },
    summary: { ar: "مدونة عربية تابعة لمتجر إلكتروني كويتي، تُستخدم لنشر المقالات وربطها بصفحات المنتجات في المتجر.", en: "An Arabic blog attached to a Kuwaiti online store, used to publish articles and link them back to the store's product pages." },
    services: [{ ar: "تصميم وتطوير المدونة", en: "Blog design and build" }, { ar: "ربط المدونة بالمتجر", en: "Linking the blog to the store" }],
    websiteImage: {
      src: "/blog-ar.kuwaitmart.com.webp",
      width: 1792,
      height: 2400,
      alt: { ar: "الصفحة الرئيسية لموقع مدونة كويت مارت", en: "The home page of Kuwait Mart Blog" },
    },
    websitePoints: [{ ar: "مدونة عربية منفصلة عن المتجر", en: "Separate Arabic blog" }, { ar: "مقالات مرتبطة بصفحات المنتجات", en: "Articles linked to product pages" }],
    video: "case-studies/kuwaitmart-blog/kuwaitmart-blog-case-study.mp4",
    datePublished: "2026-12-21",
  },
  {
    slug: "elbadr-real-estate",
    name: { ar: "البدر للعقارات", en: "Al Badr Real Estate" },
    client: { ar: "البدر للعقارات", en: "Al Badr Real Estate" },
    sector: { ar: "عقارات", en: "Real estate" },
    location: { ar: "أونلاين", en: "Online" },
    websiteUrl: "https://www.elbadrrealestate.com/",
    metaTitle: { ar: "موقع شركة عقارات | البدر للعقارات | Unique", en: "A real estate site: listings and property services | Unique" },
    metaDescription: { ar: "دراسة حالة: موقع شركة عقارات يعرض الوحدات والخدمات العقارية في صفحات منظمة.", en: "A real estate company site that presents listings and property services in pages built for someone searching for a property." },
    title: { ar: "موقع شركة عقارات: عرض الوحدات والخدمات العقارية", en: "A real estate site: listings and property services" },
    summary: { ar: "موقع لشركة عقارات يعرض الوحدات والخدمات العقارية في صفحات منظمة للزائر الباحث عن عقار.", en: "A real estate company site that presents listings and property services in pages built for someone searching for a property." },
    services: [{ ar: "تصميم وتطوير الموقع", en: "Website design and build" }, { ar: "صفحات الوحدات", en: "Listing pages" }],
    websiteImage: {
      src: "/elbadrrealestate.com.jpg",
      width: 1600,
      height: 2143,
      alt: { ar: "الصفحة الرئيسية لموقع البدر للعقارات", en: "The home page of Al Badr Real Estate" },
    },
    websitePoints: [{ ar: "صفحات منظمة للوحدات والخدمات", en: "Structured listing and service pages" }, { ar: "تصميم متجاوب للموبايل", en: "Responsive mobile layout" }],
    video: "case-studies/elbadr-real-estate/elbadr-real-estate-case-study.mp4",
    datePublished: "2026-12-21",
  },
  {
    slug: "elmamlaka",
    name: { ar: "مؤسسة المملكة", en: "Al Mamlaka" },
    client: { ar: "مؤسسة المملكة", en: "Al Mamlaka" },
    sector: { ar: "شركات ومؤسسات", en: "Business services" },
    location: { ar: "السعودية", en: "Saudi Arabia" },
    websiteUrl: "https://www.elmamlaka.com/",
    metaTitle: { ar: "موقع مؤسسة نقل وتخزين | مؤسسة المملكة | Unique", en: "Moving and storage company site in Saudi Arabia | Unique" },
    metaDescription: { ar: "دراسة حالة: موقع مؤسسة نقل وتخزين سعودية بخدماتها وأرقام التواصل ونموذج طلب الخدمة.", en: "A Saudi moving and storage company site: the services, phone and WhatsApp links, and a contact form to request a job." },
    title: { ar: "موقع مؤسسة نقل وتخزين: الخدمات وأرقام التواصل", en: "Moving and storage company site in Saudi Arabia" },
    summary: { ar: "موقع لمؤسسة نقل وتخزين سعودية، يعرض الخدمات مع أرقام هاتف وواتساب ونموذج تواصل للطلب.", en: "A Saudi moving and storage company site: the services, phone and WhatsApp links, and a contact form to request a job." },
    services: [{ ar: "تصميم وتطوير الموقع", en: "Website design and build" }, { ar: "نموذج طلب خدمة", en: "Service request form" }],
    websiteImage: {
      src: "/elmamlaka.com.webp",
      width: 1600,
      height: 2143,
      alt: { ar: "الصفحة الرئيسية لموقع مؤسسة المملكة", en: "The home page of Al Mamlaka" },
    },
    websitePoints: [{ ar: "نموذج تواصل لطلب الخدمة", en: "Contact form for service requests" }, { ar: "أرقام هاتف وواتساب مباشرة", en: "Phone and WhatsApp links" }, { ar: "واجهة عربية", en: "Arabic interface" }],
    evidence: [
      {
        src: "/case-studies/elmamlaka/pagespeed-desktop.jpg",
        width: 1096,
        height: 814,
        alt: { ar: "تقرير PageSpeed Insights لموقع مؤسسة المملكة على الديسكتوب", en: "PageSpeed Insights report for Al Mamlaka on desktop" },
        caption: { ar: "ديسكتوب", en: "Desktop" },
      },
      {
        src: "/case-studies/elmamlaka/pagespeed-mobile.jpg",
        width: 1071,
        height: 788,
        alt: { ar: "تقرير PageSpeed Insights لموقع مؤسسة المملكة على الموبايل", en: "PageSpeed Insights report for Al Mamlaka on mobile" },
        caption: { ar: "موبايل", en: "Mobile" },
      },
    ],
    video: "case-studies/elmamlaka/elmamlaka-case-study.mp4",
    datePublished: "2026-12-21",
  },
  {
    slug: "fastmove-kuwait",
    name: { ar: "فاست موف الكويت", en: "Fast Move Kuwait" },
    client: { ar: "فاست موف الكويت", en: "Fast Move Kuwait" },
    sector: { ar: "خدمات وشحن", en: "Moving & logistics" },
    location: { ar: "الكويت", en: "Kuwait" },
    websiteUrl: "https://fastmovekw.com/",
    metaTitle: { ar: "موقع شركة نقل وتخزين في الكويت | فاست موف | Unique", en: "A moving, packing and storage company site in Kuwait | Unique" },
    metaDescription: { ar: "دراسة حالة: موقع شركة نقل وتغليف وتخزين في الكويت بخدماتها وأرقام التواصل.", en: "A Kuwaiti moving, packing and storage company site: the service types, phone and WhatsApp links, and a contact form." },
    title: { ar: "موقع شركة نقل وتغليف وتخزين في الكويت", en: "A moving, packing and storage company site in Kuwait" },
    summary: { ar: "موقع لشركة نقل وتغليف وتخزين في الكويت، يعرض أنواع الخدمات مع أرقام هاتف وواتساب ونموذج تواصل.", en: "A Kuwaiti moving, packing and storage company site: the service types, phone and WhatsApp links, and a contact form." },
    services: [{ ar: "تصميم وتطوير الموقع", en: "Website design and build" }, { ar: "صفحات خدمات النقل والتخزين", en: "Moving and storage service pages" }],
    websiteImage: {
      src: "/fastmovekw.com.webp",
      width: 1600,
      height: 2143,
      alt: { ar: "الصفحة الرئيسية لموقع فاست موف الكويت", en: "The home page of Fast Move Kuwait" },
    },
    websitePoints: [{ ar: "شرح أنواع خدمات النقل والتغليف والتخزين", en: "The packing, moving and storage services set out" }, { ar: "أرقام هاتف قابلة للاتصال من الموبايل", en: "Tap-to-call phone numbers" }, { ar: "واتساب ونموذج تواصل", en: "WhatsApp and a contact form" }],
    video: "case-studies/fastmove-kuwait/fastmove-kuwait-case-study.mp4",
    datePublished: "2026-12-21",
  },
  {
    slug: "goldshield-sa",
    name: { ar: "جولدن شيلد السعودية", en: "Gold Shield Saudi Arabia" },
    client: { ar: "جولدن شيلد السعودية", en: "Gold Shield Saudi Arabia" },
    sector: { ar: "خدمات وحماية", en: "Pest control & cleaning" },
    location: { ar: "الرياض، السعودية", en: "Riyadh, Saudi Arabia" },
    websiteUrl: "https://goldshield-sa.com/",
    metaTitle: { ar: "موقع شركة مكافحة حشرات بالرياض | جولدن شيلد | Unique", en: "A pest control and cleaning company site in Riyadh | Unique" },
    metaDescription: { ar: "دراسة حالة: موقع شركة مكافحة حشرات وتنظيف في الرياض بخدماتها وطرق التواصل.", en: "A Riyadh pest-control and cleaning company site: the services and covered areas, with WhatsApp and direct phone numbers." },
    title: { ar: "موقع شركة مكافحة حشرات وتنظيف بالرياض", en: "A pest control and cleaning company site in Riyadh" },
    summary: { ar: "موقع لشركة مكافحة حشرات وتنظيف في الرياض، يعرض الخدمات والمناطق المخدومة مع واتساب وأرقام هاتف مباشرة.", en: "A Riyadh pest-control and cleaning company site: the services and covered areas, with WhatsApp and direct phone numbers." },
    services: [{ ar: "تصميم وتطوير الموقع", en: "Website design and build" }, { ar: "صفحات الخدمات والمناطق", en: "Service and area pages" }],
    websiteImage: {
      src: "/goldshield-sa.com.webp",
      width: 1600,
      height: 2143,
      alt: { ar: "الصفحة الرئيسية لموقع جولدن شيلد السعودية", en: "The home page of Gold Shield Saudi Arabia" },
    },
    websitePoints: [{ ar: "خدمات مكافحة الحشرات والتنظيف في صفحات منفصلة", en: "Pest control and cleaning on separate pages" }, { ar: "واتساب وأرقام هاتف مباشرة", en: "WhatsApp and phone links" }, { ar: "واجهة عربية موجهة للرياض", en: "Arabic interface aimed at Riyadh" }],
    evidence: [
      {
        src: "/case-studies/goldshield-sa/pagespeed-desktop.jpg",
        width: 1153,
        height: 808,
        alt: { ar: "تقرير PageSpeed Insights لموقع جولدن شيلد السعودية على الديسكتوب", en: "PageSpeed Insights report for Gold Shield Saudi Arabia on desktop" },
        caption: { ar: "ديسكتوب", en: "Desktop" },
      },
      {
        src: "/case-studies/goldshield-sa/pagespeed-mobile.jpg",
        width: 1125,
        height: 806,
        alt: { ar: "تقرير PageSpeed Insights لموقع جولدن شيلد السعودية على الموبايل", en: "PageSpeed Insights report for Gold Shield Saudi Arabia on mobile" },
        caption: { ar: "موبايل", en: "Mobile" },
      },
    ],
    video: "case-studies/goldshield-sa/goldshield-sa-case-study.mp4",
    datePublished: "2026-12-21",
  },
  {
    slug: "haflorry",
    name: { ar: "حفلوري للمقاولات والخدمات", en: "Haflorry Contracting" },
    client: { ar: "حفلوري للمقاولات والخدمات", en: "Haflorry Contracting" },
    sector: { ar: "نقل وخدمات", en: "Transport & contracting" },
    location: { ar: "الكويت", en: "Kuwait" },
    websiteUrl: "https://haflorry.com/",
    metaTitle: { ar: "موقع شركة نقل ومقاولات بالكويت | حفلوري | Unique", en: "A transport and contracting company site in Kuwait | Unique" },
    metaDescription: { ar: "دراسة حالة: موقع شركة نقل وخدمات ومقاولات في الكويت بخدماتها وأرقام التواصل.", en: "A Kuwaiti transport and contracting company site that presents its services with several phone numbers for quick contact." },
    title: { ar: "موقع شركة نقل ومقاولات في الكويت", en: "A transport and contracting company site in Kuwait" },
    summary: { ar: "موقع لشركة نقل وخدمات ومقاولات في الكويت، يعرض الخدمات مع أرقام هاتف متعددة للتواصل السريع.", en: "A Kuwaiti transport and contracting company site that presents its services with several phone numbers for quick contact." },
    services: [{ ar: "تصميم وتطوير الموقع", en: "Website design and build" }, { ar: "صفحات الخدمات", en: "Service pages" }],
    websiteImage: {
      src: "/haflorry.com.webp",
      width: 1600,
      height: 2143,
      alt: { ar: "الصفحة الرئيسية لموقع حفلوري للمقاولات والخدمات", en: "The home page of Haflorry Contracting" },
    },
    websitePoints: [{ ar: "أرقام هاتف متعددة لكل قسم", en: "Several phone numbers per department" }, { ar: "واجهة عربية", en: "Arabic interface" }, { ar: "تصميم متجاوب للموبايل", en: "Responsive mobile layout" }],
    evidence: [
      {
        src: "/case-studies/haflorry/pagespeed-desktop.jpg",
        width: 1065,
        height: 811,
        alt: { ar: "تقرير PageSpeed Insights لموقع حفلوري للمقاولات والخدمات على الديسكتوب", en: "PageSpeed Insights report for Haflorry Contracting on desktop" },
        caption: { ar: "ديسكتوب", en: "Desktop" },
      },
      {
        src: "/case-studies/haflorry/pagespeed-mobile.jpg",
        width: 1073,
        height: 818,
        alt: { ar: "تقرير PageSpeed Insights لموقع حفلوري للمقاولات والخدمات على الموبايل", en: "PageSpeed Insights report for Haflorry Contracting on mobile" },
        caption: { ar: "موبايل", en: "Mobile" },
      },
    ],
    video: "case-studies/haflorry/haflorry-case-study.mp4",
    datePublished: "2026-12-21",
  },
  {
    slug: "hala-salem",
    name: { ar: "موقع هالة سليم", en: "Dr. Hala Salem" },
    client: { ar: "موقع هالة سليم", en: "Dr. Hala Salem" },
    sector: { ar: "موقع شخصي", en: "Personal site" },
    location: { ar: "أونلاين", en: "Online" },
    websiteUrl: "https://www.halaselim.com/",
    metaTitle: { ar: "موقع شخصي لطبيبة استشاري | د. هالة سليم | Unique", en: "Doctor's personal site: specialty and booking | Unique" },
    metaDescription: { ar: "دراسة حالة: موقع شخصي لطبيبة استشاري يعرض التخصص والخدمات وطرق التواصل والحجز.", en: "A personal site for a consultant physician: the specialty and medical services, with WhatsApp and phone contact for appointments." },
    title: { ar: "موقع شخصي لطبيبة: التعريف والتخصص وطرق الحجز", en: "Doctor's personal site: specialty and booking" },
    summary: { ar: "موقع شخصي لطبيبة استشاري، يعرض التخصص والخدمات الطبية مع واتساب وأرقام للتواصل وحجز المواعيد.", en: "A personal site for a consultant physician: the specialty and medical services, with WhatsApp and phone contact for appointments." },
    services: [{ ar: "تصميم وتطوير الموقع", en: "Website design and build" }, { ar: "صفحات التخصص والخدمات", en: "Specialty and service pages" }],
    websiteImage: {
      src: "/halaselim.com.webp",
      width: 1600,
      height: 2143,
      alt: { ar: "الصفحة الرئيسية لموقع موقع هالة سليم", en: "The home page of Dr. Hala Salem" },
    },
    websitePoints: [{ ar: "تعريف بالتخصص والخدمات الطبية", en: "The specialty and medical services set out" }, { ar: "واتساب وأرقام للتواصل", en: "WhatsApp and phone links" }, { ar: "واجهة عربية واضحة", en: "Clear Arabic interface" }],
    evidence: [
      {
        src: "/case-studies/hala-salem/pagespeed-desktop.jpg",
        width: 974,
        height: 817,
        alt: { ar: "تقرير PageSpeed Insights لموقع موقع هالة سليم على الديسكتوب", en: "PageSpeed Insights report for Dr. Hala Salem on desktop" },
        caption: { ar: "ديسكتوب", en: "Desktop" },
      },
      {
        src: "/case-studies/hala-salem/pagespeed-mobile.jpg",
        width: 1033,
        height: 823,
        alt: { ar: "تقرير PageSpeed Insights لموقع موقع هالة سليم على الموبايل", en: "PageSpeed Insights report for Dr. Hala Salem on mobile" },
        caption: { ar: "موبايل", en: "Mobile" },
      },
    ],
    video: "case-studies/hala-salem/hala-salem-case-study.mp4",
    datePublished: "2026-12-21",
  },
  {
    slug: "elsubaie",
    name: { ar: "مؤسسة السبيعي للإنشاءات", en: "Al Subaie Contracting" },
    client: { ar: "مؤسسة السبيعي للإنشاءات", en: "Al Subaie Contracting" },
    sector: { ar: "مقاولات وإنشاءات", en: "Contracting" },
    location: { ar: "السعودية", en: "Saudi Arabia" },
    websiteUrl: "http://elsubaie.com/",
    metaTitle: { ar: "موقع مؤسسة مقاولات | السبيعي للإنشاءات | Unique", en: "Contracting site: shades, fences and construction | Unique" },
    metaDescription: { ar: "دراسة حالة: موقع مؤسسة مقاولات سعودية للمظلات والسواتر وأعمال الإنشاء.", en: "A Saudi contracting company site covering shades, fences and construction: the work, the services, WhatsApp and a contact form." },
    title: { ar: "موقع مؤسسة مقاولات: المظلات والسواتر وأعمال الإنشاء", en: "Contracting site: shades, fences and construction" },
    summary: { ar: "موقع لمؤسسة مقاولات سعودية تعمل في المظلات والسواتر وأعمال الإنشاء، يعرض الأعمال والخدمات مع واتساب ونموذج تواصل.", en: "A Saudi contracting company site covering shades, fences and construction: the work, the services, WhatsApp and a contact form." },
    services: [{ ar: "تصميم وتطوير الموقع", en: "Website design and build" }, { ar: "عرض الأعمال", en: "Work showcase" }],
    websiteImage: {
      src: "/httpselsubaie.com.webp",
      width: 1792,
      height: 2400,
      alt: { ar: "الصفحة الرئيسية لموقع مؤسسة السبيعي للإنشاءات", en: "The home page of Al Subaie Contracting" },
    },
    websitePoints: [{ ar: "عرض أنواع الأعمال والخدمات", en: "The types of work and services laid out" }, { ar: "واتساب ونموذج تواصل", en: "WhatsApp and a contact form" }, { ar: "أرقام هاتف مباشرة", en: "Direct phone numbers" }],
    evidence: [
      {
        src: "/case-studies/elsubaie/pagespeed-desktop.jpg",
        width: 1161,
        height: 815,
        alt: { ar: "تقرير PageSpeed Insights لموقع مؤسسة السبيعي للإنشاءات على الديسكتوب", en: "PageSpeed Insights report for Al Subaie Contracting on desktop" },
        caption: { ar: "ديسكتوب", en: "Desktop" },
      },
      {
        src: "/case-studies/elsubaie/pagespeed-mobile.jpg",
        width: 1022,
        height: 819,
        alt: { ar: "تقرير PageSpeed Insights لموقع مؤسسة السبيعي للإنشاءات على الموبايل", en: "PageSpeed Insights report for Al Subaie Contracting on mobile" },
        caption: { ar: "موبايل", en: "Mobile" },
      },
    ],
    video: "case-studies/elsubaie/elsubaie-case-study.mp4",
    datePublished: "2026-12-21",
  },
  {
    slug: "jinan-travels",
    name: { ar: "جنان للسياحة والسفر", en: "Jinan Travels" },
    client: { ar: "جنان للسياحة والسفر", en: "Jinan Travels" },
    sector: { ar: "سياحة وسفر", en: "Travel & tourism" },
    location: { ar: "أونلاين", en: "Online" },
    websiteUrl: "https://jinantravels.com/",
    metaTitle: { ar: "موقع وكالة سياحة وسفر | جنان للسياحة | Unique", en: "A travel agency site: offers and holiday packages | Unique" },
    metaDescription: { ar: "دراسة حالة: موقع وكالة سفر يعرض عروض الرحلات والبكجات مع نماذج طلب وتواصل مباشر.", en: "A travel agency site presenting trip offers and holiday packages, with booking forms and WhatsApp contact." },
    title: { ar: "موقع وكالة سفر: عروض وبكجات سياحية", en: "A travel agency site: offers and holiday packages" },
    summary: { ar: "موقع لوكالة سياحة وسفر يعرض عروض الرحلات والبكجات السياحية مع نماذج حجز وواتساب للتواصل.", en: "A travel agency site presenting trip offers and holiday packages, with booking forms and WhatsApp contact." },
    services: [{ ar: "تصميم وتطوير الموقع", en: "Website design and build" }, { ar: "نماذج طلب البكجات", en: "Package request forms" }],
    websiteImage: {
      src: "/jinantravels.com.webp",
      width: 1600,
      height: 2143,
      alt: { ar: "الصفحة الرئيسية لموقع جنان للسياحة والسفر", en: "The home page of Jinan Travels" },
    },
    websitePoints: [{ ar: "عروض وبكجات في أقسام منفصلة", en: "Offers and packages in separate sections" }, { ar: "نماذج لطلب البكج", en: "Forms to request a package" }, { ar: "واتساب للتواصل المباشر", en: "WhatsApp for direct contact" }],
    video: "case-studies/jinan-travels/jinan-travels-case-study.mp4",
    datePublished: "2026-12-21",
  },
  {
    slug: "lmsatt",
    name: { ar: "لمسات للتصميم", en: "Lamsat Design" },
    client: { ar: "لمسات للتصميم", en: "Lamsat Design" },
    sector: { ar: "تصميم وتشطيب", en: "Interior & fit-out" },
    location: { ar: "الرياض، السعودية", en: "Riyadh, Saudi Arabia" },
    websiteUrl: "https://lmsatt.com/",
    metaTitle: { ar: "موقع شركة تشطيب وعزل بالرياض | لمسات | Unique", en: "Riyadh fit-out, insulation and home-cinema site | Unique" },
    metaDescription: { ar: "دراسة حالة: موقع شركة تشطيب وعزل صوت وسينما منزلية في الرياض، يعرض الخدمات والمشاريع مع نماذج طلب واضحة للتواصل.", en: "A Riyadh company site for fit-out, sound insulation and home cinema, presenting the services with request forms." },
    title: { ar: "موقع شركة تشطيب وعزل وسينما منزلية بالرياض", en: "Riyadh fit-out, insulation and home-cinema site" },
    summary: { ar: "موقع لشركة تشطيب وعزل صوت وسينما منزلية في الرياض، يعرض الخدمات مع نماذج لطلب الخدمة.", en: "A Riyadh company site for fit-out, sound insulation and home cinema, presenting the services with request forms." },
    services: [{ ar: "تصميم وتطوير الموقع", en: "Website design and build" }, { ar: "نماذج طلب الخدمة", en: "Service request forms" }],
    websiteImage: {
      src: "/lmsatt.com.webp",
      width: 1600,
      height: 2143,
      alt: { ar: "الصفحة الرئيسية لموقع لمسات للتصميم", en: "The home page of Lamsat Design" },
    },
    websitePoints: [{ ar: "خدمات التشطيب والعزل في صفحات واضحة", en: "Fit-out and insulation services laid out clearly" }, { ar: "نماذج لطلب الخدمة", en: "Request forms" }, { ar: "واجهة عربية موجهة للرياض", en: "Arabic interface aimed at Riyadh" }],
    evidence: [
      {
        src: "/case-studies/lmsatt/pagespeed-mobile.jpg",
        width: 1226,
        height: 806,
        alt: { ar: "تقرير PageSpeed Insights لموقع لمسات للتصميم على الموبايل", en: "PageSpeed Insights report for Lamsat Design on mobile" },
        caption: { ar: "موبايل", en: "Mobile" },
      },
    ],
    video: "case-studies/lmsatt/lmsatt-case-study.mp4",
    datePublished: "2026-12-21",
  },
  {
    slug: "quraany",
    name: { ar: "منصة قرآني للتعليم", en: "Quraany" },
    client: { ar: "منصة قرآني للتعليم", en: "Quraany" },
    sector: { ar: "منصة تعليمية", en: "Education platform" },
    location: { ar: "أونلاين", en: "Online" },
    websiteUrl: "https://quraaany.com/en",
    metaTitle: { ar: "منصة تعليمية أونلاين | قرآني | Unique", en: "Online learning platform: tracks and sign-up | Unique" },
    metaDescription: { ar: "دراسة حالة: منصة تعليمية أونلاين لتعليم القرآن بمساراتها وصفحات التسجيل والتواصل.", en: "An online Quran-learning platform: the tracks, sign-up, WhatsApp and a contact form." },
    title: { ar: "منصة تعليمية: صفحات الدروس والتسجيل والتواصل", en: "Online learning platform: tracks and sign-up" },
    summary: { ar: "منصة تعليمية أونلاين لتعليم القرآن، تعرض المسارات والتسجيل مع واتساب ونموذج تواصل.", en: "An online Quran-learning platform: the tracks, sign-up, WhatsApp and a contact form." },
    services: [{ ar: "تصميم وتطوير المنصة", en: "Platform design and build" }, { ar: "صفحات التسجيل", en: "Sign-up pages" }],
    websiteImage: {
      src: "/quraaany.com.webp",
      width: 1600,
      height: 2143,
      alt: { ar: "الصفحة الرئيسية لموقع منصة قرآني للتعليم", en: "The home page of Quraany" },
    },
    websitePoints: [{ ar: "واجهة إنجليزية للمنصة", en: "English platform interface" }, { ar: "واتساب ونموذج تواصل", en: "WhatsApp and a contact form" }, { ar: "صفحات مسارات تعليمية", en: "Learning-track pages" }],
    evidence: [
      {
        src: "/case-studies/quraany/pagespeed-mobile.jpg",
        width: 1113,
        height: 811,
        alt: { ar: "تقرير PageSpeed Insights لموقع منصة قرآني للتعليم على الموبايل", en: "PageSpeed Insights report for Quraany on mobile" },
        caption: { ar: "موبايل", en: "Mobile" },
      },
    ],
    video: "case-studies/quraany/quraany-case-study.mp4",
    datePublished: "2026-12-21",
  },
  {
    slug: "rahal-ar",
    name: { ar: "رحال للعلاقات والسفر", en: "Rahal Al Arab" },
    client: { ar: "رحال للعلاقات والسفر", en: "Rahal Al Arab" },
    sector: { ar: "سياحة وسفر", en: "Travel & tourism" },
    location: { ar: "أونلاين", en: "Online" },
    websiteUrl: "https://rahalar.com/",
    metaTitle: { ar: "موقع دليل سفر عربي | الرحال العربي | Unique", en: "Arabic travel guide: destinations and services | Unique" },
    metaDescription: { ar: "دراسة حالة: موقع دليل سفر عربي يعرض الوجهات والخدمات السياحية بأقسام منظمة ونماذج تواصل تسهّل على الزائر طلب الرحلة.", en: "An Arabic travel guide that presents destinations and travel services with contact forms." },
    title: { ar: "موقع دليل سفر عربي: الوجهات والخدمات", en: "Arabic travel guide: destinations and services" },
    summary: { ar: "موقع دليل سفر عربي يعرض الوجهات والخدمات السياحية مع نماذج للتواصل.", en: "An Arabic travel guide that presents destinations and travel services with contact forms." },
    services: [{ ar: "تصميم وتطوير الموقع", en: "Website design and build" }, { ar: "صفحات الوجهات", en: "Destination pages" }],
    websiteImage: {
      src: "/rahalar.com.webp",
      width: 1600,
      height: 2143,
      alt: { ar: "الصفحة الرئيسية لموقع رحال للعلاقات والسفر", en: "The home page of Rahal Al Arab" },
    },
    websitePoints: [{ ar: "محتوى عربي عن الوجهات", en: "Arabic destination content" }, { ar: "نماذج تواصل", en: "Contact forms" }, { ar: "تصميم متجاوب للموبايل", en: "Responsive mobile layout" }],
    evidence: [
      {
        src: "/case-studies/rahal-ar/pagespeed-desktop.jpg",
        width: 1096,
        height: 824,
        alt: { ar: "تقرير PageSpeed Insights لموقع رحال للعلاقات والسفر على الديسكتوب", en: "PageSpeed Insights report for Rahal Al Arab on desktop" },
        caption: { ar: "ديسكتوب", en: "Desktop" },
      },
      {
        src: "/case-studies/rahal-ar/pagespeed-mobile.jpg",
        width: 994,
        height: 818,
        alt: { ar: "تقرير PageSpeed Insights لموقع رحال للعلاقات والسفر على الموبايل", en: "PageSpeed Insights report for Rahal Al Arab on mobile" },
        caption: { ar: "موبايل", en: "Mobile" },
      },
    ],
    video: "case-studies/rahal-ar/rahal-ar-case-study.mp4",
    datePublished: "2026-12-21",
  },
  {
    slug: "riyadh-gateway",
    name: { ar: "بوابة الرياض", en: "Riyadh Gateway" },
    client: { ar: "بوابة الرياض", en: "Riyadh Gateway" },
    sector: { ar: "دليل وخدمات", en: "Directory & services" },
    location: { ar: "الرياض، السعودية", en: "Riyadh, Saudi Arabia" },
    websiteUrl: "https://riyadhgateway.com/",
    metaTitle: { ar: "موقع خدمات بالرياض | بوابة الرياض | Unique", en: "Riyadh services site: categories and contact | Unique" },
    metaDescription: { ar: "دراسة حالة: موقع شركة خدمات في الرياض، بأقسام واضحة للخدمات ورقم تواصل مباشر ونموذج طلب يسهّل الوصول إلى الفريق.", en: "A Riyadh services company site that presents its categories and services with a contact number and a form." },
    title: { ar: "موقع خدمات بالرياض: الأقسام ورقم التواصل", en: "Riyadh services site: categories and contact" },
    summary: { ar: "موقع لشركة خدمات في الرياض، يعرض الأقسام والخدمات مع رقم تواصل ونموذج.", en: "A Riyadh services company site that presents its categories and services with a contact number and a form." },
    services: [{ ar: "تصميم وتطوير الموقع", en: "Website design and build" }, { ar: "صفحات الأقسام", en: "Category pages" }],
    websiteImage: {
      src: "/riyadhgateway.com.webp",
      width: 1600,
      height: 2143,
      alt: { ar: "الصفحة الرئيسية لموقع بوابة الرياض", en: "The home page of Riyadh Gateway" },
    },
    websitePoints: [{ ar: "أقسام خدمات منفصلة", en: "Separate service categories" }, { ar: "واتساب ونموذج تواصل", en: "WhatsApp and a contact form" }, { ar: "واجهة عربية موجهة للرياض", en: "Arabic interface aimed at Riyadh" }],
    evidence: [
      {
        src: "/case-studies/riyadh-gateway/pagespeed-desktop.jpg",
        width: 1014,
        height: 829,
        alt: { ar: "تقرير PageSpeed Insights لموقع بوابة الرياض على الديسكتوب", en: "PageSpeed Insights report for Riyadh Gateway on desktop" },
        caption: { ar: "ديسكتوب", en: "Desktop" },
      },
      {
        src: "/case-studies/riyadh-gateway/pagespeed-mobile.jpg",
        width: 1162,
        height: 831,
        alt: { ar: "تقرير PageSpeed Insights لموقع بوابة الرياض على الموبايل", en: "PageSpeed Insights report for Riyadh Gateway on mobile" },
        caption: { ar: "موبايل", en: "Mobile" },
      },
    ],
    video: "case-studies/riyadh-gateway/riyadh-gateway-case-study.mp4",
    datePublished: "2026-12-21",
  },
  {
    slug: "taxi24-kuwait",
    name: { ar: "تاكسي 24 الكويت", en: "Taxi 24 Kuwait" },
    client: { ar: "تاكسي 24 الكويت", en: "Taxi 24 Kuwait" },
    sector: { ar: "نقل وتوصيل", en: "Ride & delivery" },
    location: { ar: "الكويت", en: "Kuwait" },
    websiteUrl: "https://taxi24-kw.com/",
    metaTitle: { ar: "موقع خدمة تاكسي بالكويت | تاكسي 24 | Unique", en: "A 24-hour taxi service site in Kuwait | Unique" },
    metaDescription: { ar: "دراسة حالة: موقع خدمة تاكسي تعمل 24 ساعة في الكويت، بأرقام هاتف وواتساب مباشر لطلب السيارة في أي وقت.", en: "A Kuwaiti 24-hour taxi service site: the services, with phone numbers and WhatsApp for an immediate booking." },
    title: { ar: "موقع خدمة تاكسي 24 ساعة في الكويت", en: "A 24-hour taxi service site in Kuwait" },
    summary: { ar: "موقع لخدمة تاكسي تعمل 24 ساعة في الكويت، يعرض الخدمات مع أرقام هاتف وواتساب للطلب الفوري.", en: "A Kuwaiti 24-hour taxi service site: the services, with phone numbers and WhatsApp for an immediate booking." },
    services: [{ ar: "تصميم وتطوير الموقع", en: "Website design and build" }, { ar: "أرقام طلب مباشرة", en: "Direct booking numbers" }],
    websiteImage: {
      src: "/taxi24-kw.com.webp",
      width: 1600,
      height: 2143,
      alt: { ar: "الصفحة الرئيسية لموقع تاكسي 24 الكويت", en: "The home page of Taxi 24 Kuwait" },
    },
    websitePoints: [{ ar: "أرقام هاتف للطلب الفوري", en: "Phone numbers for immediate booking" }, { ar: "واتساب للتواصل", en: "WhatsApp contact" }, { ar: "واجهة عربية", en: "Arabic interface" }],
    evidence: [
      {
        src: "/case-studies/taxi24-kuwait/pagespeed-desktop.jpg",
        width: 975,
        height: 824,
        alt: { ar: "تقرير PageSpeed Insights لموقع تكسي 24 الكويت على الديسكتوب", en: "PageSpeed Insights report for Taxi 24 Kuwait on desktop" },
        caption: { ar: "ديسكتوب", en: "Desktop" },
      },
      {
        src: "/case-studies/taxi24-kuwait/pagespeed-mobile.jpg",
        width: 913,
        height: 822,
        alt: { ar: "تقرير PageSpeed Insights لموقع تكسي 24 الكويت على الموبايل", en: "PageSpeed Insights report for Taxi 24 Kuwait on mobile" },
        caption: { ar: "موبايل", en: "Mobile" },
      },
    ],
    video: "case-studies/taxi24-kuwait/taxi24-kuwait-case-study.mp4",
    datePublished: "2026-12-21",
  },
  {
    slug: "lighthouse-diving",
    name: { ar: "ذا لايت هاوس (الغوص والسياحة)", en: "The Light House Diving" },
    client: { ar: "ذا لايت هاوس (الغوص والسياحة)", en: "The Light House Diving" },
    sector: { ar: "سياحة وغوص", en: "Diving & tourism" },
    location: { ar: "الغردقة، مصر", en: "Hurghada, Egypt" },
    websiteUrl: "https://www.thelighthousee.com/en",
    metaTitle: { ar: "موقع مركز غوص بالغردقة | ذا لايت هاوس | Unique", en: "A Hurghada diving centre site in English | Unique" },
    metaDescription: { ar: "دراسة حالة: موقع مركز غوص وسياحة في الغردقة بواجهة إنجليزية وطرق تواصل مباشرة.", en: "An English-language site for a Hurghada diving and tourism centre: the trips, the courses, and WhatsApp contact." },
    title: { ar: "موقع مركز غوص في الغردقة بواجهة إنجليزية", en: "A Hurghada diving centre site in English" },
    summary: { ar: "موقع لمركز غوص وسياحة في الغردقة بواجهة إنجليزية، يعرض الرحلات والدورات وواتساب للتواصل.", en: "An English-language site for a Hurghada diving and tourism centre: the trips, the courses, and WhatsApp contact." },
    services: [{ ar: "تصميم وتطوير الموقع", en: "Website design and build" }, { ar: "صفحات الرحلات والدورات", en: "Trip and course pages" }],
    websiteImage: {
      src: "/thelighthousee.webp",
      width: 1600,
      height: 2143,
      alt: { ar: "الصفحة الرئيسية لموقع ذا لايت هاوس (الغوص والسياحة)", en: "The home page of The Light House Diving" },
    },
    websitePoints: [{ ar: "واجهة إنجليزية موجهة للزائر الأجنبي", en: "English interface for international visitors" }, { ar: "رحلات ودورات غوص في صفحات منفصلة", en: "Dive trips and courses on separate pages" }, { ar: "واتساب للتواصل", en: "WhatsApp contact" }],
    evidence: [
      {
        src: "/case-studies/lighthouse-diving/pagespeed-desktop.jpg",
        width: 974,
        height: 823,
        alt: { ar: "تقرير PageSpeed Insights لموقع ذا لايت هاوس للغوص على الديسكتوب", en: "PageSpeed Insights report for The Light House diving on desktop" },
        caption: { ar: "ديسكتوب", en: "Desktop" },
      },
      {
        src: "/case-studies/lighthouse-diving/pagespeed-mobile.jpg",
        width: 978,
        height: 818,
        alt: { ar: "تقرير PageSpeed Insights لموقع ذا لايت هاوس للغوص على الموبايل", en: "PageSpeed Insights report for The Light House diving on mobile" },
        caption: { ar: "موبايل", en: "Mobile" },
      },
    ],
    video: "case-studies/lighthouse-diving/lighthouse-diving-case-study.mp4",
    datePublished: "2026-12-21",
  },
  {
    slug: "raneen",
    name: { ar: "موقع رنين التجاري", en: "Raneen" },
    client: { ar: "موقع رنين التجاري", en: "Raneen" },
    sector: { ar: "متجر إلكتروني", en: "E-commerce" },
    location: { ar: "أونلاين", en: "Online" },
    websiteUrl: "https://www.raneen.com/ar/",
    metaTitle: { ar: "متجر إلكتروني بواجهة عربية | رنين | Unique", en: "An online store with an Arabic interface | Unique" },
    metaDescription: { ar: "دراسة حالة: متجر إلكتروني بواجهة عربية، بأقسام وصفحات منتجات مرتبة للتصفح من الهاتف وإتمام الطلب بسهولة.", en: "An online store with an Arabic interface, with categories and products laid out for browsing on a phone." },
    title: { ar: "متجر إلكتروني بواجهة عربية", en: "An online store with an Arabic interface" },
    summary: { ar: "متجر إلكتروني بواجهة عربية، يعرض الأقسام والمنتجات في صفحات مخصصة للتصفح من الموبايل.", en: "An online store with an Arabic interface, with categories and products laid out for browsing on a phone." },
    services: [{ ar: "تصميم وتطوير المتجر", en: "Store design and build" }, { ar: "صفحات الأقسام والمنتجات", en: "Category and product pages" }],
    websiteImage: {
      src: "/www.raneen.comar.webp",
      width: 1600,
      height: 2143,
      alt: { ar: "الصفحة الرئيسية لموقع موقع رنين التجاري", en: "The home page of Raneen" },
    },
    websitePoints: [{ ar: "واجهة عربية للمتجر", en: "Arabic store interface" }, { ar: "أقسام منتجات منظمة", en: "Organised product categories" }],
    video: "case-studies/raneen/raneen-case-study.mp4",
    datePublished: "2026-12-21",
  },
  {
    slug: "travel-friend",
    name: { ar: "ترافل فريند", en: "Travel Friend" },
    client: { ar: "ترافل فريند", en: "Travel Friend" },
    sector: { ar: "منصة إلكترونية", en: "Online platform" },
    location: { ar: "أونلاين", en: "Online" },
    websiteUrl: "https://www.travelfriend-ag.com/",
    metaTitle: { ar: "منصة سفر إلكترونية | ترافل فريند | Unique", en: "An online travel platform: search and booking | Unique" },
    metaDescription: { ar: "دراسة حالة: منصة سفر إلكترونية تعرض الرحلات والخدمات، مع أرقام تواصل وواتساب لطلب الرحلة والاستفسار.", en: "An online travel platform that presents trips and services with phone numbers and WhatsApp." },
    title: { ar: "منصة سفر إلكترونية: البحث والحجز", en: "An online travel platform: search and booking" },
    summary: { ar: "منصة سفر إلكترونية تعرض الرحلات والخدمات مع أرقام تواصل وواتساب.", en: "An online travel platform that presents trips and services with phone numbers and WhatsApp." },
    services: [{ ar: "تصميم وتطوير المنصة", en: "Platform design and build" }, { ar: "صفحات الرحلات", en: "Trip pages" }],
    websiteImage: {
      src: "/travelfriend.webp",
      width: 1024,
      height: 1371,
      alt: { ar: "الصفحة الرئيسية لموقع ترافل فريند", en: "The home page of Travel Friend" },
    },
    websitePoints: [{ ar: "واجهة منصة للرحلات", en: "A platform interface for trips" }, { ar: "أرقام هاتف وواتساب", en: "Phone numbers and WhatsApp" }, { ar: "تصميم متجاوب", en: "Responsive layout" }],
    evidence: [
      {
        src: "/case-studies/travel-friend/pagespeed-desktop.jpg",
        width: 1095,
        height: 831,
        alt: { ar: "تقرير PageSpeed Insights لموقع ترافل فريند على الديسكتوب", en: "PageSpeed Insights report for Travel Friend on desktop" },
        caption: { ar: "ديسكتوب", en: "Desktop" },
      },
      {
        src: "/case-studies/travel-friend/pagespeed-mobile.jpg",
        width: 1098,
        height: 888,
        alt: { ar: "تقرير PageSpeed Insights لموقع ترافل فريند على الموبايل", en: "PageSpeed Insights report for Travel Friend on mobile" },
        caption: { ar: "موبايل", en: "Mobile" },
      },
    ],
    video: "case-studies/travel-friend/travel-friend-case-study.mp4",
    datePublished: "2026-12-21",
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
