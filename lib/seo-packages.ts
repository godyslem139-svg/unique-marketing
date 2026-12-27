// The three SEO packages, copied verbatim from the service pages so the pricing
// pages can present the same packages the rest of the site already sells.
export type SeoPackage = {
  id: string;
  name: string;
  badge: string;
  price: string;
  cycle: string;
  idealFor: string;
  keywords?: string;
  features: string[];
  whatsappMsg: string;
  isPopular?: boolean;
};

export const SEO_PACKAGES_AR: SeoPackage[] = [
  {
    id: "seo-starter",
    name: "باقة الانطلاق والسيو المحلي",
    badge: "للشركات الناشئة والعيادات",
    price: "250",
    cycle: "دولار / شهرياً",
    idealFor: "مثالية للمواقع التعريفية، العيادات، والمكاتب الساعية لتصدر مدينتها وخرائط جوجل.",
    keywords: "حتى 20 كلمة تجارية مستهدفة",
    features: [
      "فحص سيو تقني شامل وإصلاح أخطاء Search Console",
      "تحسين وإدارة ملف خرائط جوجل (Google Business Profile)",
      "تحسين 5 صفحات خدمات رئيسية + Schema JSON-LD",
      "كتابة 4 مقالات سيو متخصصة شهرياً",
      "بناء روابط خلفية آمنة وإشارات محلية + تقرير شهري من GSC",
    ],
    whatsappMsg: "مرحباً UNIQUE، أرغب في الاشتراك أو الاستفسار عن باقة الانطلاق للسيو ($250 شهرياً).",
  },
  {
    id: "seo-growth",
    name: "باقة النمو للشركات والمتاجر",
    badge: "الأكثر طلباً",
    price: "450",
    cycle: "دولار / شهرياً",
    idealFor: "الأنسب للمتاجر الإلكترونية (سلة، زد، شوبيفاي، ووكومرس) والشركات المنافسة.",
    isPopular: true,
    keywords: "حتى 50 كلمة تجارية وتصنيفية",
    features: [
      "سيو تقني متقدم + تحسين Core Web Vitals وSchema شامل",
      "تحسين مستمر لصفحات التصنيفات والخدمات البيعية لرفع التحويل",
      "كتابة 8 مقالات وصفحات هبوط تجارية شهرياً (Topical Map)",
      "حملة بناء روابط خلفية White-Hat شهرية قوية",
      "تهيئة كاملة للظهور في ChatGPT وGoogle AI Overviews (GEO)",
      "تقرير شهري مفصّل من GSC وGA4 + اجتماع مراجعة شهري",
    ],
    whatsappMsg: "مرحباً UNIQUE، أرغب في حجز باقة النمو للسيو ($450 شهرياً) لموقعي.",
  },
  {
    id: "seo-enterprise",
    name: "باقة السيطرة والمؤسسات (Enterprise)",
    badge: "للشركات الكبرى والأسواق الإقليمية",
    price: "850",
    cycle: "دولار / شهرياً",
    idealFor: "للمطورين العقاريين، المصانع المصدّرة، والمتاجر الضخمة المستهدفة لعدة دول بلغتين.",
    keywords: "+100 كلمة تجارية (عربي وإنجليزي)",
    features: [
      "استراتيجية سيو متعددة اللغات (عربي/إنجليزي) لمصر والخليج",
      "إنتاج 16 صفحة ومقالاً متخصصاً شهرياً لبناء سلطة موضوعية كاملة",
      "حملة Digital PR وروابط خلفية عالية السلطة + تحسين CRO",
      "استراتيجية GEO وllms.txt وWebMCP للريادة في محركات AI",
      "دعم هندسي مباشر مع فريق البرمجة ولوحة متابعة حية (Looker Studio)",
    ],
    whatsappMsg: "مرحباً UNIQUE، أرغب في مناقشة باقة السيطرة والمؤسسات للسيو ($850 شهرياً).",
  },
];

export const SEO_PACKAGES_EN: SeoPackage[] = [
  {
    id: "seo-starter",
    name: "Starter & Local SEO",
    badge: "Startups & Clinics",
    price: "250",
    cycle: "USD / month",
    idealFor: "Ideal for corporate sites, clinics, and local offices aiming to dominate city searches & Google Maps.",
    keywords: "Up to 20 Commercial Keywords",
    features: [
      "Full Technical SEO Audit & Search Console error fixes",
      "Google Business Profile optimization & Local 3-Pack signals",
      "Optimization of 5 core service pages + JSON-LD Schema",
      "4 SEO-engineered articles published per month",
      "Safe backlinks & local citations + monthly GSC report",
    ],
    whatsappMsg: "Hello UNIQUE, I would like to start or inquire about the Starter & Local SEO package ($250/month).",
  },
  {
    id: "seo-growth",
    name: "Growth SEO for Brands & Stores",
    badge: "Most Popular",
    price: "450",
    cycle: "USD / month",
    idealFor: "Built for e-commerce stores (Salla, Zid, Shopify, WooCommerce) and competitive service brands.",
    isPopular: true,
    keywords: "Up to 50 Commercial Keywords",
    features: [
      "Advanced Technical SEO, Core Web Vitals & full Schema suite",
      "Ongoing category & money-page optimization for higher conversions",
      "8 commercial landing pages & topical articles per month",
      "Dedicated monthly White-Hat backlink campaign",
      "Full AI Search optimization (GEO, llms.txt & AI Overviews)",
      "Detailed GSC + GA4 reporting & monthly strategy review call",
    ],
    whatsappMsg: "Hello UNIQUE, I want to book the Growth SEO package ($450/month) for my website.",
  },
  {
    id: "seo-enterprise",
    name: "Enterprise & Regional Dominance",
    badge: "Multi-Market & Bilingual",
    price: "850",
    cycle: "USD / month",
    idealFor: "For real estate developers, exporters, and large stores targeting multiple countries in Arabic & English.",
    keywords: "100+ Keywords (AR & EN)",
    features: [
      "Bilingual Arabic & English SEO strategy across Egypt & GCC",
      "16 specialized pages & articles monthly for complete topical authority",
      "Digital PR, high-authority backlink outreach & CRO testing",
      "Full GEO, dynamic llms.txt & Chrome WebMCP AI readiness",
      "Direct developer collaboration & live Looker Studio KPI dashboard",
    ],
    whatsappMsg: "Hello UNIQUE, I would like to discuss the Enterprise SEO package ($850/month).",
  },
];
