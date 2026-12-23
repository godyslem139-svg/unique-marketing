// Title/description rewrites from the SEO audit (seo-audit/fixes/04-titles-and-descriptions.csv).
// These Sanity pages had duplicate, truncated or wrong-language metadata. An entry here
// wins over the Sanity "seo" fields; delete an entry once the same text is entered in Sanity.

type MetaOverride = { title: string; description: string };

const seoCity = (city: string): MetaOverride => ({
  title: `SEO Company in ${city} | Local SEO & Visibility | Unique`,
  description: `SEO company in ${city}: technical SEO, local SEO, content and link building to win more ${city} customers. Get a free site audit from Unique today.`,
});

const webCity = (city: string): MetaOverride => ({
  title: `Web Design Company in ${city} | WordPress & Next.js | Unique`,
  description: `Web design company in ${city}: fast, mobile-first WordPress, Next.js and e-commerce websites built for SEO and conversions. Request a free quote.`,
});

const OVERRIDES: Record<string, MetaOverride> = {
  "/en/SEOCompanyAlexandria": seoCity("Alexandria"),
  "/en/SEOCompanyCairo": seoCity("Cairo"),
  "/en/SEOCompanyDubai": seoCity("Dubai"),
  "/en/SEOCompanyKuwait": seoCity("Kuwait"),
  "/en/SEOCompanySharjah": seoCity("Sharjah"),
  "/en/WebsiteDesignCompanyAlexandria": webCity("Alexandria"),
  "/en/WebsiteDesignCompanyCairo": webCity("Cairo"),
  "/en/WebsiteDesignCompanyDubai": webCity("Dubai"),
  "/en/WebsiteDesignCompanyJeddah": webCity("Jeddah"),
  "/en/WebsiteDesignCompanyKuwait": webCity("Kuwait"),
  "/en/WebsiteDesignCompanyRiyadh": webCity("Riyadh"),
  "/en/WebsiteDesignCompanySaudiArabia": webCity("Saudi Arabia"),
  "/en/WebsiteDesignCompanySharjah": webCity("Sharjah"),
  "/SEOCompanyKuwait": {
    title: "شركة سيو في الكويت | تحسين محركات البحث ونمو المبيعات",
    description:
      "شركة سيو في الكويت لتحسين الظهور في بحث جوجل ونتائج الذكاء الاصطناعي. عمل تقني على الموقع، وسيو محلي، ومحتوى يجاوب على أسئلة عملائك، مع تقارير شهرية تقيس ما تحقق.",
  },
  "/WebsiteDesignCompanyKuwait": {
    title: "شركة تصميم مواقع إلكترونية في الكويت | تصميم احترافي",
    description:
      "شركة تصميم مواقع إلكترونية في الكويت. نصمم ونبني موقعاً سريعاً وسهل الإدارة، مع تحسين الظهور في بحث جوجل.",
  },
  "/WebsiteDesignCompanySaudiArabia": {
    title: "شركة تصميم مواقع في السعودية | ووردبريس و Next.js | Unique",
    description:
      "شركة تصميم مواقع إلكترونية في السعودية: مواقع سريعة ومتجاوبة ومهيأة للسيو بتقنيات WordPress وNext.js لزيادة التحويلات. اطلب عرض سعر مجاني.",
  },
  "/blog/what-seo": {
    title: "ما هو السيو SEO؟ دليل المبتدئين خطوة بخطوة | Unique",
    description:
      "تعرّف على معنى السيو (SEO) وكيف تعمل محركات البحث وأهم عناصر تحسين الموقع من الكلمات المفتاحية إلى الروابط، مع خطوات عملية للمبتدئين.",
  },
  "/blog/seo-company": {
    title: "كيف تختار شركة سيو لتحسين ظهورك في جوجل | Unique",
    description:
      "دليل عملي لاختيار شركة سيو: معايير التقييم، الخدمات التي يجب أن تتوقعها، أسئلة قبل التعاقد، وعلامات الخطر التي تستدعي الحذر.",
  },
  "/blog/seo-pricing": {
    title: "أسعار خدمات السيو: كم تكلفة تحسين محركات البحث؟ | Unique",
    description:
      "كم تكلف خدمات السيو في مصر والخليج؟ نشرح نماذج التسعير الشهري والمشروعي، والعوامل المؤثرة في السعر، وكيف تقيّم العرض قبل الدفع.",
  },
  "/en/blog/what-seo": {
    title: "What is SEO? A Step-by-Step Beginner Guide | Unique",
    description:
      "Learn what SEO is, how search engines rank pages, and the key steps from keyword research to technical fixes and links, explained for beginners.",
  },
  "/en/blog/seo-company": {
    title: "How to Choose the SEO Company for Google Rankings",
    description:
      "A practical guide to choosing an SEO company: evaluation criteria, services to expect, questions to ask before signing, and red flags to avoid.",
  },
  "/en/blog/seo-pricing": {
    title: "SEO Pricing: How Much Does SEO Cost? | Unique",
    description:
      "What SEO costs in Egypt and the Gulf: monthly vs project pricing models, factors that change the price, and how to judge a proposal.",
  },
  // Second audit (2026-12-13): 94-char title and a description duplicated from /en/blog/trusted-seo-company
  "/en/blog/is-seo-right-for-your-business": {
    title: "Is SEO Right for Your Business? Key Signs | UNIQUE",
    description:
      "When SEO is worth the investment: the business signals, timelines and budgets that decide it.",
  },
};

/** Returns the audit's title/description for a path such as "/en/SEOCompanyCairo", if any. */
export function metadataOverride(path: string): MetaOverride | undefined {
  return OVERRIDES[path];
}
