import type { Metadata } from "next";
import Link from "next/link";
import CaseStudiesSection from "@/components/CaseStudiesSection";
import { pageAlternates } from "@/lib/seo";

// ============================================================================
// 0. BUILT-IN ZERO-DEPENDENCY SVG ICONS (NO EXTERNAL LIBRARY NEEDED)
// ============================================================================
interface IconProps {
  className?: string;
}

function Sparkles({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
      <path d="M20 3v4" />
      <path d="M22 5h-4" />
    </svg>
  );
}

function Award({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <circle cx="12" cy="8" r="6" />
      <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
    </svg>
  );
}

function CheckCircle2({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

function Check({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

function ArrowUpLeft({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M7 17 17 7" />
      <path d="M17 17H7V7" />
    </svg>
  );
}

function ArrowLeft({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="m12 19-7-7 7-7" />
      <path d="M19 12H5" />
    </svg>
  );
}

function ChevronLeft({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="m15 18-6-6 6-6" />
    </svg>
  );
}

function TrendingUp({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
      <polyline points="16 7 22 7 22 13" />
    </svg>
  );
}

function MapPin({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function MessageSquare({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  );
}

function PhoneCall({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function ShoppingBag({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
      <path d="M3 6h18" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  );
}

// ============================================================================
// 1. COMPANY WHATSAPP CONFIGURATION (+20 12 70506511)
// ============================================================================
const WHATSAPP_NUMBER_DISPLAY = "01270506511";
const WHATSAPP_INTERNATIONAL = "201270506511";

function getWhatsAppUrl(customMessage: string): string {
  return `https://wa.me/${WHATSAPP_INTERNATIONAL}?text=${encodeURIComponent(customMessage)}`;
}

// ============================================================================
// 2. NEXT.JS APP ROUTER SEO METADATA (TITLE, DESCRIPTION, CANONICAL, OG)
// ============================================================================
export const metadata: Metadata = {
  title:
    "شركة سيو في جدة | تحسين محركات البحث وتصدر قوقل | Unique",
  description:
    "شركة سيو في جدة لتحسين ظهورك في جوجل وخرائط جوجل ونتائج الذكاء الاصطناعي. سيو للشركات والعيادات والمقاولات ومتاجر سلة وزد وشوبيفاي بخطة عمل واضحة وتقارير من Google Search Console.",
  keywords: [
    "شركة سيو في جدة",
    "أفضل شركة سيو في جدة",
    "شركة تحسين محركات البحث في جدة",
    "خبير سيو في جدة",
    "خدمات سيو جدة",
    "سيو المتاجر الإلكترونية في جدة",
    "سيو متاجر سلة جدة",
    "سيو متاجر زد جدة",
    "سيو شوبيفاي جدة",
    "السيو المحلي في جدة",
    "تصدر خرائط قوقل جدة",
    "أسعار السيو في جدة",
    "تحسين الظهور في نتائج الذكاء الاصطناعي جدة",
    "SEO Company Jeddah",
    "Best SEO Agency in Jeddah",
    "Local SEO Services Jeddah",
    "UNIQUE Digital Agency",
  ],
  authors: [{ name: "UNIQUE Digital Agency" }],
  publisher: "UNIQUE",
  metadataBase: new URL("https://www.uniquee-ws.com"),
  alternates: pageAlternates("/seocompanyjeddah", "/en/seocompanyjeddah", "ar"),
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    images: [{ url: "https://www.uniquee-ws.com/og-image.png", width: 1200, height: 630, alt: "UNIQUE Digital Agency" }],
    title:
      "شركة سيو في جدة | تحسين الظهور في قوقل وAI Search | Unique",
    description:
      "شريكك الاستراتيجي في جدة لتصدر نتائج البحث وخرائط جوجل ومضاعفة المبيعات. خدمات سيو تقني ومحتوى وباك لينك آمن للشركات والعيادات والمقاولات ومتاجر سلة وزد وشوبيفاي في جدة.",
    url: "https://www.uniquee-ws.com/seocompanyjeddah",
    siteName: "Unique Agency",
    locale: "ar_SA",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "شركة سيو في جدة | أفضل شركة تحسين محركات البحث SEO بجدة | Unique",
    description:
      "نتائج موثقة من Google Search Console لمضاعفة الزيارات والمبيعات العضوية للشركات والمتاجر في جدة ومنطقة مكة المكرمة.",
  },
};

// ============================================================================
// 3. TYPESCRIPT INTERFACES FOR JEDDAH SEO PAGE
// ============================================================================
interface HeroKpiCard {
  id: string;
  value: string;
  title: string;
  subtitle: string;
  accent: "emerald" | "cyan" | "blue" | "amber";
}

interface SeoServicePillar {
  id: string;
  number: string;
  badge: string;
  title: string;
  englishName: string;
  summary: string;
  businessImpactInJeddah: string;
  executionChecklist: string[];
  deliverables: string[];
  whatsappText: string;
}

interface JeddahDistrictZone {
  id: string;
  districtTitle: string;
  englishTag: string;
  commercialCharacter: string;
  targetBusinesses: string[];
  localSeoActions: string[];
  localKeywords: string[];
}

interface EcommerceSeoPlatform {
  id: string;
  platformName: string;
  marketShareTag: string;
  title: string;
  painPointSolved: string;
  technicalSolutions: string[];
  expectedGrowth: string;
  whatsappMsg: string;
}

interface GscCaseStudy {
  id: string;
  sector: string;
  districtInJeddah: string;
  platform: string;
  projectTitle: string;
  timeframe: string;
  clicksBefore: string;
  clicksAfter: string;
  impressionsAfter: string;
  revenueGrowth: string;
  topKeywordsRanked: string[];
  summary: string;
}

interface SeoVsAdsRow {
  criterion: string;
  uniqueSeo: string;
  paidAds: string;
  traditionalOrCheapSeo: string;
}

interface JeddahSectorItem {
  id: string;
  sectorName: string;
  projectsCount: string;
  avgGrowth: string;
  description: string;
  keySeoFocus: string[];
  whatsappMsg: string;
}

interface NinetyDayPhase {
  phaseNum: string;
  timeframe: string;
  title: string;
  description: string;
  tasks: string[];
  milestoneOutput: string;
}

interface JeddahSeoPackageSAR {
  id: string;
  packageName: string;
  badgeText: string;
  priceSAR: string;
  billingCycle: string;
  idealFor: string;
  isPopular: boolean;
  keywordsCount: string;
  includedServices: string[];
  technicalAndContentFeatures: string[];
  reportingAndSupport: string;
  whatsappMsg: string;
}

interface ChatGptClientQuestion {
  tag: string;
  q: string;
  a: string;
}

interface JeddahSeoFaq {
  id: string;
  category: string;
  question: string;
  answer: string;
}

// ============================================================================
// 4. COMPREHENSIVE JEDDAH SEO DATA ARRAYS (HYPER-LOCALIZED FOR JEDDAH)
// ============================================================================

const HERO_KPIS: HeroKpiCard[] = [
  {
    id: "kpi-jeddah-local",
    value: "خرائط جوجل",
    title: "ملف نشاط موثّق على خرائط جدة",
    subtitle: "عنوان حقيقي وفئة صحيحة وأقسام خدمات مرتبطة بأحياء الخدمة",
    accent: "cyan",
  },
  {
    id: "kpi-jeddah-tourism",
    value: "زائر ومقيم",
    title: "صفحات تخاطب الاثنين",
    subtitle: "زائر يبحث بالإنجليزية عن الخدمة، ومقيم يبحث بالعربية عن الحي",
    accent: "emerald",
  },
  {
    id: "kpi-jeddah-trade",
    value: "ميناء واستيراد",
    title: "سيو للشركات والتوريد",
    subtitle: "صفحات خدمات ومصانع وشركات استيراد تخاطب المشتري المؤسسي",
    accent: "amber",
  },
];

const CORE_SEO_SERVICES_JEDDAH: SeoServicePillar[] = [
  {
    id: "jed-seo-technical",
    number: "01",
    badge: "الأساس التقني",
    title: "الفحص التقني وإصلاح ما يمنع الأرشفة",
    englishName: "Technical SEO & Indexation Engineering",
    summary:
      "قبل أي محتوى جديد، نتأكد أن جوجل يستطيع قراءة الموقع أصلاً: صفحات لا تُؤرشف، ووسوم Canonical خاطئة، وسلاسل تحويلات، وخريطة موقع لا تعكس المنشور، وأخطاء Search Console مفتوحة. ننفذ الإصلاحات بأيدينا على Next.js وووردبريس وسلة وزد وشوبيفاي.",
    businessImpactInJeddah:
      "النتيجة التي تُقاس: صفحات أكثر مؤرشفة، وزحف منتظم، وسرعة تحميل على شبكة الجوال لا تُفقد الزائر قبل أن يقرأ العرض.",
    executionChecklist: [
      "إصلاح صفحات Non-Indexable ووسوم Canonical الخاطئة وصفحات 404 وسلاسل 301",
      "معالجة أخطاء Search Console المفتوحة وتنظيف ما يهدر ميزانية الزحف",
      "تحسين Core Web Vitals على الجوال: سرعة العرض واستقرار التخطيط والاستجابة",
      "ضبط خريطة الموقع وملف Robots وتحديثهما مع كل مقال أو منتج جديد",
      "بيانات منظمة LocalBusiness وProduct وArticle بإحداثيات جدة وبيانات النشاط",
    ],
    deliverables: [
      "تقرير فحص تقني قبل الإصلاح وبعده بالبنود والحالة",
      "وصول الصفحات المهمة إلى حالة الأرشفة",
      "بيانات منظمة صالحة في أداة اختبار النتائج الغنية",
    ],
    whatsappText: "مرحباً Unique، أرغب في فحص تقني لموقعي في جدة.",
  },
  {
    id: "jed-seo-local",
    number: "02",
    badge: "العميل الذي يقف في الحي",
    title: "السيو المحلي وملف النشاط على خرائط جوجل",
    englishName: "Jeddah Local SEO & Google Business Profile",
    summary:
      "جدة مدينة طويلة على ساحل، والمسافة بين أبحر والبلد ليست تفصيلاً: عميل أبحر لا يذهب إلى عيادة في الشرفية. لذلك تُبنى الصفحات على محاور الخدمة الفعلية: التحلية والروضة، الكورنيش والشاطئ، السلامة والحمراء، البلد، وأبحر. ولكل محور صفحة بمحتوى يخصه، وملف نشاط موثّق يطابقه.",
    businessImpactInJeddah:
      "النتيجة التي تُقاس: ظهور في نتائج الخريطة عند البحث باسم المحور، ومكالمات ونقرات واتساب منشؤها الملف نفسه.",
    executionChecklist: [
      "توثيق الملف وتصحيح الاسم والعنوان والهاتف وتوحيدها في الأدلة السعودية",
      "أقسام خدمات بوصف مكتوب بعبارات يبحث بها العميل",
      "صفحات محاور: التحلية والروضة والخالدية والزهراء، الشاطئ والكورنيش وأبحر، السلامة والحمراء والنعيم، البلد، المنطقة الصناعية",
      "نظام جمع تقييمات والرد على التقييم السلبي",
      "ربط الملف بالموقع وبالصفحات المحلية وبيانات منظمة مطابقة",
    ],
    deliverables: [
      "ملف نشاط مكتمل ومطابق للموقع",
      "صفحات المحاور منشورة وقابلة للأرشفة",
      "تقرير شهري بما تحرك في الخريطة والبحث",
    ],
    whatsappText: "مرحباً Unique، أرغب في خدمة السيو المحلي وملف خرائط جوجل لنشاطي في جدة.",
  },
  {
    id: "jed-seo-tourism",
    number: "03",
    badge: "مدينة يقصدها الزائر",
    title: "صفحات تخاطب الزائر والمقيم في وقت واحد",
    englishName: "Bilingual Search for Visitors and Residents",
    summary:
      "جدة تستقبل زواراً طوال العام، وكثير من الخدمات فيها يُبحث عنها بالإنجليزية قبل العربية: سكن، نقل، مطاعم، جولات، خدمات للزوار. الصفحة التي تخاطب المقيم فقط تخسر نصف الطلب. نبني نسخة إنجليزية مكتوبة لا مترجمة، وصفحات تخدم سؤال الزائر، وربطاً صحيحاً بين النسختين.",
    businessImpactInJeddah:
      "النتيجة التي تُقاس: ظهور في البحث الإنجليزي إلى جانب العربي، وزائر يصل إلى صفحة تفهم ما يبحث عنه.",
    executionChecklist: [
      "نسخة إنجليزية مكتوبة لسؤال الزائر لا ترجمة حرفية للعربية",
      "ربط hreflang صحيح بين النسختين، وتوحيد الاسم والعنوان بالإنجليزية",
      "صفحات للخدمات الموسمية: مواسم العمرة، الإجازات، الفعاليات",
      "بيانات منظمة بالإنجليزية والعربية معاً",
      "محتوى يوضح الوصول والمواعيد وما يحتاجه الزائر فعلاً",
    ],
    deliverables: [
      "نسخة إنجليزية مكتوبة للصفحات الأساسية",
      "ربط لغوي صحيح بين النسختين",
      "تقرير بالكلمات الإنجليزية التي دخلت بها الصفحات إلى النتائج",
    ],
    whatsappText: "مرحباً Unique، أرغب في تحسين ظهور نشاطي في جدة للزوار والمقيمين.",
  },
  {
    id: "jed-seo-trade",
    number: "04",
    badge: "المشتري المؤسسي والميناء",
    title: "سيو الشركات والتوريد والاستيراد",
    englishName: "B2B SEO for Trade, Import and Logistics",
    summary:
      "ميناء جدة الإسلامي والمنطقة الصناعية يجعلان جزءاً كبيراً من اقتصاد المدينة تجارة واستيراداً ولوجستيات. هذا البحث مؤسسي: مواصفة، وطاقة، ومدة تسليم، ووثائق. يحتاج صفحات خدمات وخطوط إنتاج بنطاق واضح، ونسخة إنجليزية بمستوى العربية، ومسار استفسار ينتهي برد.",
    businessImpactInJeddah:
      "النتيجة التي تُقاس: استفسارات مؤسسية من جهات تبحث عن مورّد لا عن معلومة.",
    executionChecklist: [
      "صفحة لكل خدمة أو خط إنتاج بمواصفات ونطاق تغطية",
      "صفحات قطاعات: استيراد، توريد، نقل، تخليص، صناعة، عقار",
      "نسخة إنجليزية كاملة للمشتري الخارجي",
      "بيانات Organization وService وربطها بالموقع الجغرافي",
      "مسار استفسار واضح: نموذج وبريد ورقم مع وقت رد",
    ],
    deliverables: [
      "بنية صفحات خدمات وقطاعات جاهزة للتوسع",
      "محتوى مؤسسي مكتوب لسؤال المشتري",
      "تقرير بالكلمات التي دخلت بها الصفحات إلى النتائج",
    ],
    whatsappText: "مرحباً Unique، أرغب في خدمة سيو لشركة أو نشاط تجاري في جدة.",
  },
];

const JEDDAH_DISTRICTS_ZONES: JeddahDistrictZone[] = [
  {
    id: "zone-tahlia",
    districtTitle: "التحلية والروضة والخالدية والزهراء",
    englishTag: "Tahlia St, Al Rawdah, Al Khalidiyah & Al Zahra",
    commercialCharacter:
      "مركز الأعمال والخدمات في جدة: مكاتب، عيادات، مطاعم، وعلامات تجارية. البحث يبدأ باسم الجهة أو التخصص، ثم بالحي.",
    targetBusinesses: ["عيادات ومراكز طبية", "مكاتب واستشارات", "مطاعم وعلامات تجارية"],
    localSeoActions: [
      "صفحة تخصص لكل خدمة، لا صفحة واحدة تجمعها",
      "ملف نشاط بعنوان مطابق للمقر وساعات عمل واضحة",
      "محتوى يذكر الخدمة والحي في العنوان والوصف",
    ],
    localKeywords: ["عيادة التحلية", "مكتب استشارات الروضة", "مطعم الخالدية"],
  },
  {
    id: "zone-corniche",
    districtTitle: "الشاطئ والكورنيش وأبحر",
    englishTag: "Al Shati, Corniche & Obhur",
    commercialCharacter:
      "ضيافة وترفيه ومطاعم وأنشطة بحرية، وسكن راقٍ. جزء كبير من الطلب يأتي من زوار المدينة ويبحث بالإنجليزية.",
    targetBusinesses: ["مطاعم وكافيهات", "أنشطة بحرية وترفيه", "شاليهات وضيافة"],
    localSeoActions: [
      "نسخة إنجليزية مكتوبة لسؤال الزائر",
      "صور حقيقية للمكان والخدمة، لا صور عامة",
      "بيانات منظمة بالمواعيد والأسعار ونطاق الخدمة",
    ],
    localKeywords: ["مطعم على الكورنيش", "شاليه أبحر", "sea trip Jeddah"],
  },
  {
    id: "zone-salamah",
    districtTitle: "السلامة والحمراء والنعيم والفيصلية",
    englishTag: "Al Salamah, Al Hamra, Al Naeem & Al Faisaliyah",
    commercialCharacter:
      "أحياء سكنية وتجارية كثيفة، والبحث فيها بكلمة الخدمة مضافاً إليها اسم الحي، والقرار سريع.",
    targetBusinesses: ["عيادات", "خدمات منزلية وصيانة", "تجزئة ومتاجر"],
    localSeoActions: [
      "صفحة لكل خدمة مع اسم الحي",
      "تحويل المسار إلى واتساب برقم واحد موحّد",
      "محتوى يجيب على السعر ومدة الوصول",
    ],
    localKeywords: ["صيانة السلامة", "عيادة الحمراء", "متجر النعيم"],
  },
  {
    id: "zone-balad",
    districtTitle: "البلد وجدة التاريخية",
    englishTag: "Al Balad & Historic Jeddah",
    commercialCharacter:
      "تجارة تقليدية وسياحة ثقافية، وبحث عربي وإنجليزي عن المعالم والأسواق والخدمات القريبة منها.",
    targetBusinesses: ["تجارة تقليدية", "مطاعم شعبية", "سياحة وخدمات زوار"],
    localSeoActions: [
      "محتوى يربط النشاط بالمعالم القريبة منه",
      "نسخة إنجليزية للزائر",
      "بيانات نشاط دقيقة للعنوان داخل الأزقة",
    ],
    localKeywords: ["مطعم البلد", "سوق الندى", "Historic Jeddah guide"],
  },
  {
    id: "zone-industrial-port",
    districtTitle: "المنطقة الصناعية وميناء جدة الإسلامي",
    englishTag: "Jeddah Industrial City & Islamic Port",
    commercialCharacter:
      "مصانع ومستودعات واستيراد وتخليص ونقل. البحث مؤسسي وبالإنجليزية غالباً، ويبدأ بمواصفة أو خدمة لوجستية.",
    targetBusinesses: ["مصانع", "استيراد وتخليص", "نقل ومستودعات"],
    localSeoActions: [
      "صفحة لكل خدمة بمواصفات ونطاق تسليم",
      "نسخة إنجليزية مكتوبة لا مترجمة",
      "بيانات Service وOrganization مع نطاق التغطية",
    ],
    localKeywords: ["تخليص جمركي جدة", "مصنع جدة", "شركة نقل جدة"],
  },
  {
    id: "zone-obhur-north",
    districtTitle: "أبحر الشمالية والجامعة",
    englishTag: "North Obhur & Al Jamiah",
    commercialCharacter:
      "سكن جديد وعائلات شابة، وخدمات منزلية ومتاجر صغيرة تبيع عبر واتساب وإنستغرام أكثر من موقع.",
    targetBusinesses: ["خدمات منزلية", "متاجر صغيرة", "تعليم وتدريب"],
    localSeoActions: [
      "صفحة محور واحدة تخدم الأحياء المتقاربة",
      "ربط الموقع بالخريطة ورقم واحد للطلب",
      "محتوى يوضح مناطق التوصيل والمواعيد",
    ],
    localKeywords: ["خدمات منزلية أبحر", "متجر الجامعة جدة", "توصيل أبحر الشمالية"],
  },
];

const ECOMMERCE_SEO_PLATFORMS_JEDDAH: EcommerceSeoPlatform[] = [
  {
    id: "jed-ecom-salla",
    platformName: "سيو متاجر سلة في جدة (Salla SEO)",
    marketShareTag: "المنصة المفضلة لتجار جدة",
    title: "مضاعفة المبيعات العضوية لمتاجر سلة في جدة والمملكة",
    painPointSolved:
      "الكثير من متاجر سلة في جدة تمتلك منتجات ممتازة لكنها تعتمد كلياً على إعلانات سناب وتيك توك، وبمجرد توقف الحملة تتوقف المبيعات بسبب غياب التهيئة لمحركات البحث.",
    technicalSolutions: [
      "ضبط إعدادات السيو المتقدمة في متجر سلة وربط Search Console و Analytics",
      "إعادة كتابة عناوين وأوصاف التصنيفات والمنتجات بالكلمات الشرائية عالية البحث في جدة والسعودية",
      "تخصيص واجهة متجر سلة بـ Custom CSS لرفع سرعة التصفح ومعدل الإضافة للسلة",
      "بناء مدونة تسويقية داخل المتجر تجلب الباحثين عن الهدايا، العطور، الأزياء، والمنتجات مباشرة لمتجرك",
    ],
    expectedGrowth: "زيادة تدريجية في الزيارات والطلبات غير الإعلانية تُقاس كل شهر",
    whatsappMsg: "مرحباً Unique، أمتلك متجر سلة في جدة وأرغب في تحسين السيو ومضاعفة المبيعات من قوقل.",
  },
  {
    id: "jed-ecom-zid",
    platformName: "سيو متاجر زد في جدة (Zid SEO)",
    marketShareTag: "نمو متسارع لقطاع التجزئة",
    title: "تحسين ظهور متاجر زد في نتائج البحث الشرائي بجدة",
    painPointSolved:
      "غياب الهيكلة الهرمية للتصنيفات وضعف المحتوى النصي في صفحات الأقسام يمنع متاجر زد من المنافسة في الكلمات العامة الكبرى.",
    technicalSolutions: [
      "بناء شجرة أقسام وتصنيفات فرعية ذكية تغطي كافة كلمات البحث التجاري في جدة والمملكة",
      "ضغط الصور وتحسين سرعة تحميل صفحات المنتجات على الجوال",
      "إضافة محتوى دلالي غني في صفحات التصنيفات لتعزيز صلتها الموضوعية لدى جوجل",
      "تفعيل بيانات Product Schema بالريال السعودي وبناء روابط خلفية قوية للأقسام الرئيسية",
    ],
    expectedGrowth: "ظهور أقوى للكلمات التجارية في نتائج البحث وخفض تكلفة التسويق",
    whatsappMsg: "مرحباً Unique، أمتلك متجر زد في جدة وأرغب في خطة سيو متكاملة.",
  },
  {
    id: "jed-ecom-shopify-woo",
    platformName: "سيو شوبيفاي وووكومرس وإيزي أوردر",
    marketShareTag: "للبراندات والمتاجر المخصصة",
    title: "هندسة سيو احترافية لمتاجر Shopify و WooCommerce في جدة",
    painPointSolved:
      "مشاكل تكرار الروابط في شوبيفاي وثقل الإضافات في ووكومرس التي تبطئ المتجر وتمنع أرشفة المجموعات بشكل سليم.",
    technicalSolutions: [
      "إصلاح بنية الروابط القانونية (Canonicals) في شوبيفاي لمنع تكرار صفحات المنتجات داخل المجموعات",
      "تسريع الكود البرمجي وتحقيق 95+ على PageSpeed مع تفعيل تقييمات النجوم والأسعار في قوقل",
      "تهيئة المتجر باللغتين العربية والإنجليزية لمخاطبة كافة سكان وزوار مدينة جدة",
      "تحسين مسار سلة الشراء والدفع (تابي، تمارا، Apple Pay) لرفع معدل التحويل (CRO)",
    ],
    expectedGrowth: "هيمنة شاملة على كلمات البراند والمنتجات في جدة وجميع مناطق السعودية",
    whatsappMsg: "مرحباً Unique، أمتلك متجر شوبيفاي / ووكومرس في جدة وأريد تطوير السيو والمبيعات.",
  },
];

const GSC_DOCUMENTED_RESULTS_JEDDAH: GscCaseStudy[] = [
  {
    id: "jed-gsc-1",
    sector: "مجمع عيادات أسنان وتجميل وجلدية",
    districtInJeddah: "جدة - حي الروضة والتحلية",
    platform: "WordPress & Elementor Pro",
    projectTitle: "الانتقال من الصفحة الرابعة إلى النتيجة #1 في جدة ومضاعفة حجوزات العيادة",
    timeframe: "خلال 75 يوماً",
    clicksBefore: "1,380 نقرة/شهر",
    clicksAfter: "29,600 نقرة/شهر",
    impressionsAfter: "390,000+ ظهور لباحثين في جدة",
 revenueGrowth: " زيادة في حجوزات المواعيد عبر واتساب والهاتف",
    topKeywordsRanked: ["أفضل عيادة أسنان بجدة", "ابتسامة هوليوود جدة", "عيادة ليزر وتجميل جدة"],
    summary:
      "بناء صفحات مستقلة لكل خدمة علاجية وطبيب مع تطبيق معايير جوجل الطبية E-E-A-T وتطوير ملف خرائط قوقل للسيطرة على الـ Local 3-Pack في جدة.",
  },
  {
    id: "jed-gsc-2",
    sector: "شركة مقاولات عامة ومظلات وساندوتش بانل وهناجر",
    districtInJeddah: "جدة ومكة المكرمة",
    platform: "Next.js 16 + Sanity CMS",
    projectTitle: "تصدر أكثر من 55 كلمة خدمية عالية العائد في قطاع المقاولات بجدة",
    timeframe: "خلال 60 يوماً",
    clicksBefore: "490 نقرة/شهر",
    clicksAfter: "24,300 نقرة/شهر",
    impressionsAfter: "310,000+ ظهور لعملاء وشركات",
 revenueGrowth: " نمو في طلبات المعاينة وعروض الأسعار (RFQ)",
    topKeywordsRanked: ["مظلات وسواتر جدة", "تركيب ساندوتش بانل جدة", "مقاول هناجر ومستودعات بجدة"],
    summary:
      "تطوير صفحات خدمات فائقة السرعة (99/100 PageSpeed) مدعومة بمعارض أعمال وفيديوهات مضغوطة وأكواد LocalBusiness Schema مخصصة لجدة.",
  },
  {
    id: "jed-gsc-3",
    sector: "براند عطور وبخور وهدايا فاخرة",
    districtInJeddah: "جدة (شحن لكافة مناطق المملكة)",
    platform: "متجر سلة (Salla)",
    projectTitle: "تحقيق 36,400+ نقرة شرائية شهرياً من قوقل دون الاعتماد على إعلانات سناب",
    timeframe: "خلال 90 يوماً",
    clicksBefore: "1,120 نقرة/شهر",
    clicksAfter: "36,400 نقرة/شهر",
    impressionsAfter: "445,000+ ظهور تجاري في قوقل السعودية",
 revenueGrowth: " نمو في المبيعات العضوية الصافية",
    topKeywordsRanked: ["متجر عطور في جدة", "أفضل بخور وعود ملكي", "هدايا عطور فخمة جدة"],
    summary:
      "إعادة هيكلة تصنيفات المتجر، كتابة أوصاف حسية مقنعة لـ 160 منتجاً، تفعيل Product Schema بالريال السعودي، وبناء روابط خلفية آمنة.",
  },
];

const SEO_VS_ADS_COMPARISON_JEDDAH: SeoVsAdsRow[] = [
  {
    criterion: "استمرارية الزيارات والعملاء في جدة",
    uniqueSeo: "نتائج طويلة الأمد ومستدامة تجلب لك عملاء مجاناً 24/7 حتى بعد انتهاء الحملة",
    paidAds: "نتائج فورية مؤقتة تتوقف في نفس اللحظة التي ينتهي فيها رصيد الإعلان",
    traditionalOrCheapSeo: "وصول محدود أو ارتفاع مؤقت يعقبه عقاب من جوجل بسبب الروابط العشوائية",
  },
  {
    criterion: "التكلفة والعائد على الاستثمار (ROI)",
    uniqueSeo: "لا تدفع مقابل كل نقرة؛ تكلفة العميل الواحد تنخفض شهرياً وعائد الاستثمار يتضاعف",
    paidAds: "تدفع مقابل كل نقرة (CPC مرتفع جداً في جدة) وتزداد التكلفة مع شراسة المنافسة",
    traditionalOrCheapSeo: "هدر للميزانية والوقت في محتوى منسوخ لا يحقق أي مبيعات فعلية",
  },
  {
    criterion: "ثقة ومصداقية العلامة التجارية لدى العميل الجداوي",
    uniqueSeo: "ثقة عالية جداً؛ الظهور في نتائج البحث الطبيعية وخرائط قوقل يعزز مكانة شركتك",
    paidAds: "كثير من المستخدمين في جدة يتجاوزون النتائج المكتوب عليها (إعلان / Sponsored)",
    traditionalOrCheapSeo: "أخطاء تقنية وبطء في الموقع يضعفان انطباع العميل عن شركتك",
  },
  {
    criterion: "تحسين الموقع وتجربة المستخدم والذكاء الاصطناعي",
    uniqueSeo: "يرفع سرعة الموقع (99/100)، يحسن تجربة الجوال، ويرفع فرص ظهورك في إجابات ChatGPT و AI Overviews",
    paidAds: "يركز على الظهور الإعلاني فقط ولا يصلح عيوب موقعك أو يبني له سلطة رقمية",
    traditionalOrCheapSeo: "يفتقر للخبرة البرمجية في Next.js و WordPress وسلة وزد وتقنيات AI SEO",
  },
];

const JEDDAH_12_SECTORS: JeddahSectorItem[] = [
  {
    id: "jsec-clinics",
    sectorName: "العيادات الطبية، الأسنان، الجلدية والتجميل في جدة",
    projectsCount: "+65 عيادة ومجمع",
 avgGrowth: " حجوزات مواعيد",
    description: "تصدر بحث المرضى في التحلية، الروضة، والسلامة عن خدمات الأسنان، الليزر، الفيلر، والجلدية.",
    keySeoFocus: ["صفحات الأطباء والخدمات", "خرائط قوقل جدة", "معايير E-E-A-T الطبية"],
    whatsappMsg: "مرحباً Unique، أرغب في خطة سيو لعيادة / مركز طبي في جدة.",
  },
  {
    id: "jsec-contracting",
    sectorName: "شركات المقاولات، المظلات، السواتر، الساندوتش بانل والهناجر",
    projectsCount: "+75 شركة ومؤسسة",
 avgGrowth: " اتصالات وطلبات تسعير",
    description: "السيطرة على كلمات الإنشاءات، المظلات، الساندوتش بانل، والمستودعات في جدة ومكة.",
    keySeoFocus: ["صفحات خدمات محلية", "معارض أعمال وفيديو", "سرعة جوال 99/100"],
    whatsappMsg: "مرحباً Unique، أرغب في خطة سيو لشركة مقاولات / مظلات وهناجر في جدة.",
  },
  {
    id: "jsec-ecommerce",
    sectorName: "المتاجر الإلكترونية في جدة (سلة، زد، شوبيفاي)",
    projectsCount: "+95 متجر إلكتروني",
 avgGrowth: " مبيعات عضوية",
    description: "مضاعفة الطلبات اليومية من جوجل للعطور، الأزياء، العبايات، الإلكترونيات، والهدايا.",
    keySeoFocus: ["Product Schema بالريال", "هيكلة الأقسام", "معالجة تكرار الفلاتر"],
    whatsappMsg: "مرحباً Unique، أرغب في خطة سيو لمتجر إلكتروني في جدة.",
  },
  {
    id: "jsec-realestate",
    sectorName: "التطوير العقاري، شقق التمليك، والتصميم الداخلي بجدة",
    projectsCount: "+50 شركة عقارية",
 avgGrowth: " عملاء ومستثمرون",
    description: "تصدر كلمات شراء الشقق والفلل في أبحر، الشاطئ، وشمال جدة بالإضافة لشركات الديكور والتشطيب.",
    keySeoFocus: ["صفحات أحياء جدة", "كتالوجات المشاريع", "استهداف كلمات التمليك"],
    whatsappMsg: "مرحباً Unique، أرغب في خطة سيو لشركة عقارية / تصميم داخلي في جدة.",
  },
  {
    id: "jsec-tourism-yachts",
    sectorName: "المنتجعات البحرية، الفنادق، تأجير اليخوت والسيارات، والعمرة",
    projectsCount: "+45 شركة ومنتجع",
 avgGrowth: " حجوزات مباشرة",
    description: "استقطاب السياح والزوار والمعتمرين عبر سيو محلي ودولي متعدد اللغات في جدة ومكة.",
    keySeoFocus: ["سيو متعدد اللغات", "خرائط الكورنيش وأبحر", "سرعة الحجز الفوري"],
    whatsappMsg: "مرحباً Unique، أرغب في خطة سيو لشركة سياحة / منتجع / تأجير سيارات في جدة.",
  },
  {
    id: "jsec-logistics",
    sectorName: "شركات الشحن، التخليص الجمركي، والخدمات اللوجستية",
    projectsCount: "+35 شركة لوجستية",
 avgGrowth: " عقود شركات B2B",
    description: "تصدر بحث التجار والمستوردين الباحثين عن تخليص جمركي وشحن ومستودعات في ميناء جدة الإسلامي.",
    keySeoFocus: ["كلمات B2B الصناعية", "نماذج طلب عروض أسعار", "سلطة دومين عالية"],
    whatsappMsg: "مرحباً Unique، أرغب في خطة سيو لشركة شحن وتخليص جمركي في جدة.",
  },
];

const NINETY_DAY_ROADMAP_JEDDAH: NinetyDayPhase[] = [
  {
    phaseNum: "01",
    timeframe: "الأسبوع 1 - 2",
    title: "تحليل Search Console والإصلاح التقني الشامل",
    description:
      "نفحص موقعك بالكامل عبر Screaming Frog، نصلح أخطاء الأرشفة والـ Canonical، ونرفع سرعة الموقع على الجوال إلى 99/100.",
    tasks: ["فحص تقني شامل", "ضبط Canonical & Sitemap", "تحسين Core Web Vitals", "تركيب Schema جدة"],
 milestoneOutput: "موقع سليم برمجياً وجاهز للأرشفة في قوقل جدة",
  },
  {
    phaseNum: "02",
    timeframe: "الأسبوع 2 - 3",
    title: "دراسة منافسي جدة وخريطة الكلمات المفتاحية",
    description:
      "نحلل أقوى المنافسين في جدة ونستخرج الكلمات الشرائية والخدمية والمحلية الأعلى عائداً، ونوزعها على صفحات موقعك.",
    tasks: ["بحث كلمات جدة ومكة", "تحليل فجوة المنافسين", "هيكلة شجرة الصفحات", "منع التنافس الداخلي"],
    milestoneOutput: "خطة كلمات مفتاحية وهيكلة صفحات معتمدة وموجهة نحو البيع",
  },
  {
    phaseNum: "03",
    timeframe: "الأسبوع 4 - 6",
    title: "إعادة بناء صفحات الخدمات والسيو الداخلي (On-Page & CTR)",
    description:
      "نطور عناوين الميتا لرفع نسبة النقر (CTR)، ونعيد صياغة صفحات الخدمات والمنتجات والربط الداخلي وأزرار التحويل للواتساب.",
    tasks: ["عناوين ترفع الـ CTR", "تطوير صفحات الخدمات", "بناء الربط الداخلي", "تحسين الصور WebP"],
    milestoneOutput: "ارتفاع واضح في مرات الظهور والترتيب الأولي للكلمات في جدة",
  },
  {
    phaseNum: "04",
    timeframe: "الأسبوع 6 - 10",
    title: "السيو المحلي لخرائط جدة وتصدر الذكاء الاصطناعي (AI SEO)",
    description:
      "نطور ملف Google Business Profile لتصدر خرائط جدة، وننشر مقالات محلية ونهيئ المحتوى للظهور في ChatGPT و AI Overviews.",
    tasks: ["تصدر خرائط قوقل جدة", "مقالات محلية لجدة ومكة", "تهيئة AI Search (GEO)", "إدارة التقييمات"],
    milestoneOutput: "دخول الكلمات الرئيسية للصفحة الأولى وتدفق الاتصالات والطلبات",
  },
  {
    phaseNum: "05",
    timeframe: "الأسبوع 8 - 12+",
    title: "بناء الروابط الموثوقة وتعزيز الترتيب (White-Hat Authority)",
    description:
      "نعزز سلطة موقعك بروابط خلفية آمنة (Dofollow Guest Posts) من مواقع سعودية وعربية موثوقة مع تقارير شهرية شفافة.",
    tasks: ["روابط Guest Posts قوية", "متابعة أسبوعية في GSC", "رفع معدل التحويل CRO", "تقارير أداء ومبيعات"],
    milestoneOutput: "تحسن مستمر في ترتيب الكلمات المستهدفة بجدة ونمو في الطلبات العضوية",
  },
];

const JEDDAH_SEO_PACKAGES_SAR: JeddahSeoPackageSAR[] = [
  {
    id: "jed-pkg-starter",
    packageName: "باقة جدة المحلية والانطلاق (Local & Starter SEO)",
    badgeText: "مثالية للعيادات، المكاتب، والشركات الخدمية في جدة",
    priceSAR: "$250",
    billingCycle: "دولار / شهرياً (بدون عقود إلزامية طويلة)",
    idealFor: "الشركات الخدمية، العيادات، المطاعم، والمشاريع الناشئة المستهدفة لمدينة جدة",
    isPopular: false,
    keywordsCount: "استهداف حتى 20 كلمة مفتاحية محلية وشرائية في جدة",
    includedServices: [
      "فحص وإصلاح كامل لأخطاء السيو التقني والأرشفة في Google Search Console",
      "تحسين سرعة الموقع ومؤشرات Core Web Vitals على الجوال",
      "تحسين السيو الداخلي (On-Page SEO) لعدد 10 صفحات رئيسية وخدمية",
      "إعداد وتطوير ملف خرائط قوقل (Google Business Profile) لتصدر البحث المحلي في جدة",
      "كتابة 6 مقالات أو صفحات هبوط محلية شهرياً متوافقة مع نية البحث في جدة",
      "بناء روابط خلفية آمنة وعالية الجودة (White-Hat Backlinks) لرفع سلطة الموقع",
    ],
    technicalAndContentFeatures: [
      "ضبط كامل للـ Meta Titles, Descriptions, Dynamic Canonicals & Local Schema",
      "بناء خطة الربط الداخلي وتحسين الصور بصيغ WebP السريعة",
    ],
    reportingAndSupport: "تقرير أداء شهري مفصل من Google Search Console + دعم مباشر عبر واتساب",
    whatsappMsg: "مرحباً شركة Unique، أرغب في الاشتراك في (باقة جدة المحلية والانطلاق للسيو - $250 شهرياً).",
  },
  {
    id: "jed-pkg-pro",
    packageName: "باقة السيطرة في جدة والمتاجر (Jeddah Pro & E-Commerce SEO)",
    badgeText: "الأكثر طلباً للشركات الطموحة ومتاجر سلة وزد وشوبيفاي في جدة",
    priceSAR: "$450",
    billingCycle: "دولار / شهرياً (خطة شاملة لتصدر جدة والمملكة)",
    idealFor: "المتاجر الإلكترونية (سلة، زد، شوبيفاي)، شركات المقاولات والعقارات، والمجمعات الطبية في جدة",
    isPopular: true,
    keywordsCount: "استهداف حتى 45 كلمة مفتاحية تنافسية وشرائية في جدة والسعودية",
    includedServices: [
      "كل مزايا باقة الانطلاق + فحص هندسي متعمق عبر Screaming Frog وإصلاح كافة الثغرات البرمجية",
      "تهيئة شاملة لسيو المتاجر والمواقع (الأقسام، الفلاتر، Product Schema، وتحسين 30+ صفحة/منتج شهرياً)",
      "خطة بناء سلطة موضوعية مع كتابة 12 مقالاً أو صفحة بيعية متخصصة شهرياً",
      "استهداف شامل لأحياء جدة ومحور مكة المكرمة وتصدر نتائج الخرائط (Local 3-Pack)",
 "حملة بناء باك لينك وجيست بوست قوية وآمنة من مواقع سعودية وعربية موثوقة",
      "تهيئة الموقع للظهور في إجابات الذكاء الاصطناعي (Google AI Overviews & ChatGPT Search)",
    ],
    technicalAndContentFeatures: [
      "تحسين معدل التحويل (CRO) ومسارات الشراء والتواصل عبر واتساب لمضاعفة المبيعات",
      "تحليل شهري لتحركات المنافسين في جدة واقتناص الفرص البحثية الجديدة",
    ],
    reportingAndSupport: "تقارير أداء نصف شهرية وشهرية موثقة من GSC & GA4 + مدير مشروع مخصص على واتساب",
    whatsappMsg: "مرحباً شركة Unique، أرغب في الاشتراك في (باقة السيطرة في جدة والمتاجر للسيو - $450 شهرياً).",
  },
  {
    id: "jed-pkg-enterprise",
    packageName: "باقة الهيمنة الشاملة والمؤسسات (Enterprise & National KSA)",
    badgeText: "للمتاجر الكبرى والمنصات العقارية والسياحية والشركات متعددة الفروع",
    priceSAR: "$850",
    billingCycle: "دولار / شهرياً (حلول مخصصة للعلامات الرائدة)",
    idealFor: "المتاجر الضخمة، شركات التطوير العقاري والسياحة، والشركات التي تستهدف جدة والرياض وكافة مناطق المملكة",
    isPopular: false,
    keywordsCount: "استهداف مفتوح (80+ كلمة مفتاحية وعناقيد بحثية كاملة)",
    includedServices: [
      "إدارة سيو تقني وهندسي مستمر للمنصات الكبيرة (Next.js, WordPress, Shopify Plus, Salla/Zid)",
      "تحسين شامل ومستمر لمئات المنتجات والتصنيفات وصفحات الفروع والمدن في جدة والمملكة",
      "إنتاج 20+ قطعة محتوى بيعي وموسوعي شهرياً باللغتين العربية والإنجليزية",
      "حملة علاقات عامة رقمية (Digital PR) وبناء روابط مرجعية عالية السلطة",
      "تطوير برمجي مستمر لسرعة الموقع، البنية التحتية، ومعدلات التحويل البيعية (CRO)",
      "تهيئة السيو الدولي ومتعدد اللغات لقطاعات السياحة، الفنادق، والعقارات في جدة",
    ],
    technicalAndContentFeatures: [
      "أولوية قصوى في التنفيذ والتطوير البرمجي مع فريق هندسي وتسويقي متكامل",
      "لوحة تحكم وتقارير لحظية لمتابعة نمو الزيارات، الترتيب، والعائد على الاستثمار (ROI)",
    ],
    reportingAndSupport: "اجتماعات وتقارير أسبوعية مباشرة + دعم فني واستشاري VIP على مدار الساعة",
    whatsappMsg: "مرحباً شركة Unique، أرغب في الاستفسار عن (باقة الهيمنة الشاملة والمؤسسات للسيو في جدة - $850 شهرياً).",
  },
];

const JEDDAH_CHATGPT_QUESTIONS: ChatGptClientQuestion[] = [
  {
    tag: "الظهور في ChatGPT و AI Search بجدة",
    q: "كيف تساعدني شركة سيو في جدة على الظهور في إجابات ChatGPT وملخصات Google AI Overviews؟",
    a: "عندما يسأل عميل في جدة الذكاء الاصطناعي: «ما هي أفضل عيادة / شركة مقاولات / متجر في جدة؟»، فإن نماذج الذكاء الاصطناعي تبحث عن المواقع التي تمتلك محتوى موثوقاً ومهيكلاً بوضوح، وبيانات منظمة (Schema.org)، وإشارات ثقة محلية قوية. نحن نطبق تقنيات AI Visibility Optimization (GEO & AEO) ليفهم الذكاء الاصطناعي تخصص نشاطك في جدة وتزيد فرص ترشيحك في إجاباته.",
  },
  {
    tag: "المنافسة المحلية في أحياء جدة",
    q: "لماذا أحتاج إلى استراتيجية سيو مخصصة لمدينة جدة وليس مجرد سيو عام؟",
    a: "سلوك المستهلك في جدة له طابع خاص؛ فالباحث يقرن طلبه باسم المدينة أو الحي (مثل: عيادة في التحلية، شقق في أبحر، مقاول في جدة، أو شحن من ميناء جدة). تخصيص صفحات موقعك وملف خرائط قوقل (Google Business Profile) لاستهداف هذه الكلمات الجغرافية يمنحك عملاء محليين جاهزين للشراء والزيارة الفورية بمعدل تحويل أعلى بـ 3 أضعاف من البحث العام.",
  },
  {
    tag: "الميزة الهندسية لوكالة Unique",
    q: "ما الذي يميز وكالة Unique عن باقي شركات وخبراء السيو في جدة؟",
    a: "أغلب مكاتب السيو تكتفي بإرسال نصائح نظرية أو بناء روابط عشوائية دون المساس بالكود البرمجي للموقع. في Unique، نحن شركة تطوير برمجيات (Next.js, WordPress, Shopify, Salla, Zid) ووكالة سيو في آنٍ واحد؛ أي أننا نصلح مشاكل السرعة، الـ Canonical، والـ Schema برمجياً بأيدينا، ونكتب المحتوى البيعي، ونربط كل ذلك بتقارير شفافة من Google Search Console.",
  },
  {
    tag: "مضاعفة نسبة النقر CTR",
    q: "كيف تزيدون فرص نقر العميل في جدة على موقعي بدلاً من مواقع المنافسين؟",
    a: "نحن لا نتوقف عند رفع الترتيب فقط، بل نطبق هندسة رفع نسبة النقر (CTR Optimization): نكتب عناوين ميتا تتضمن عروضاً ومحفزات نفسية قوية، ونفعل المقتطفات الغنية (Rich Snippets) لإظهار التقييمات (★★★★★ 5.0) والأسعار بالريال السعودي تحت رابط موقعك في قوقل، مما يجعلك الخيار الأكثر جاذبية وموثوقية في صفحة النتائج.",
  },
];

const JEDDAH_SEO_FAQS: JeddahSeoFaq[] = [
  {
    id: "faq-jed-remote",
    category: "طريقة العمل",
    question: "هل تعملون مع نشاط في جدة عن بعد؟",
    answer:
      "نعم. التنفيذ تقني ومحتوى، ويحتاج وصولاً إلى الموقع وSearch Console وملف النشاط. الزيارة ليست شرطاً، والاجتماعات تُدار عن بعد.",
  },
  {
    id: "faq-jed-areas",
    category: "الأحياء",
    question: "جدة مدينة طويلة، هل تصنعون صفحة لكل حي؟",
    answer:
      "لا. نصنع صفحة لكل محور تخدمه فعلاً: التحلية والروضة، الكورنيش وأبحر، السلامة والحمراء، البلد، المنطقة الصناعية. الحي الذي لا تخدمه لا يُكتب له صفحة.",
  },
  {
    id: "faq-jed-english",
    category: "اللغتين",
    question: "نشاطي يستقبل زواراً، هل أحتاج نسخة إنجليزية؟",
    answer:
      "إذا كان الزائر يبحث عن خدمتك بالإنجليزية، نعم. ونكتبها كتابة لا ترجمة، لأن الزائر يبحث بكلمات مختلفة عن المقيم.",
  },
  {
    id: "faq-jed-season",
    category: "المواسم",
    question: "هل المواسم تؤثر على الترتيب؟",
    answer:
      "تؤثر على الطلب لا على الترتيب. نجهز الصفحات قبل الموسم، لأن الصفحة التي تُنشر في أوله لا تلحق به.",
  },
  {
    id: "faq-jed-time",
    category: "المدة",
    question: "كم يستغرق ظهور النتيجة؟",
    answer:
      "الفهرسة تبدأ في الأسابيع الأولى بعد الإصلاحات. الترتيب على كلمات فيها منافسة يحتاج أشهراً، ويعتمد على حالة الموقع والمنافسين في نفس المحور.",
  },
  {
    id: "faq-jed-guarantee",
    category: "الضمان",
    question: "هل تضمنون الترتيب الأول؟",
    answer:
      "لا، ولا يضمنه أحد. ما نضمنه أن نعمل على ما يؤثر فعلاً، وأن نقول بصراحة إن كانت كلمة خارج متناول الموقع في وضعه الحالي.",
  },
  {
    id: "faq-jed-content",
    category: "المحتوى",
    question: "هل تكتبون المحتوى أم نكتبه؟",
    answer:
      "نكتبه. نجمع معرفة الخدمة وسؤال العميل منك في جلسة واحدة، ثم نكتب ونراجع معك.",
  },
  {
    id: "faq-jed-start",
    category: "البدء",
    question: "ما الذي تحتاجه مني للبدء؟",
    answer:
      "وصول إلى الموقع وSearch Console وملف النشاط، وقائمة الخدمات التي تبيعها فعلاً، والمحاور التي تخدمها.",
  },
  {
    id: "faq-jed-nothing",
    category: "عند التعثر",
    question: "ماذا يحدث إن لم يتحرك شيء؟",
    answer:
      "نقولها في التقرير الشهري، ونوضح السبب: منافسة، أو مشكلة تقنية، أو أن الكلمة ليست كلمة شراء، ونقترح البديل.",
  },
];

const JEDDAH_SEMANTIC_KEYWORDS: string[] = [
  "شركة سيو في جدة",
  "أفضل شركة سيو في جدة",
  "خبير سيو في جدة",
  "شركة تحسين محركات البحث بجدة",
  "سيو المتاجر الإلكترونية في جدة",
  "سيو متاجر سلة جدة",
  "سيو متاجر زد جدة",
  "سيو شوبيفاي جدة",
  "تصدر خرائط قوقل جدة",
  "السيو المحلي في جدة ومكة",
  "تحسين الظهور في نتائج الذكاء الاصطناعي AI SEO",
  "أسعار السيو في جدة",
  "شركة تسويق وسيو بجدة",
  "تصدر نتائج بحث قوقل السعودية",
  "بناء باك لينك وجيست بوست سعودي",
  "السيو التقني Technical SEO جدة",
];

// ============================================================================
// 5. JSON-LD STRUCTURED DATA SCHEMAS FOR JEDDAH, SAUDI ARABIA (AR-SA)
// ============================================================================
const jsonLdSchemas = [
  {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": "https://www.uniquee-ws.com/seocompanyjeddah#agency",
    name: "Unique Digital Agency - شركة سيو في جدة",
    alternateName: "يونيك أفضل شركة تحسين محركات البحث SEO في جدة ومكة",
    url: "https://www.uniquee-ws.com/seocompanyjeddah",
    telephone: "+201270506511",
    description:
      "أفضل شركة سيو في جدة متخصصة في تحسين محركات البحث SEO وتصدر قوقل ونتائج الذكاء الاصطناعي AI Search للشركات، العيادات، المقاولات، ومتاجر سلة وزد وشوبيفاي في جدة.",
    geo: {
      "@type": "GeoCoordinates",
      latitude: 21.5433,
      longitude: 39.1728,
    },
    areaServed: [
      { "@type": "City", name: "Jeddah" },
      { "@type": "City", name: "Makkah" },
      { "@type": "AdministrativeArea", name: "Makkah Province" },
      { "@type": "Country", name: "Saudi Arabia" },
    ],
    priceRange: "$250 - $850",
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+201270506511",
      contactType: "sales and SEO consultation",
      areaServed: "SA",
      availableLanguage: ["Arabic", "English"],
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "خدمات تحسين محركات البحث SEO في جدة",
    provider: {
      "@type": "Organization",
      name: "UNIQUE Digital Agency",
      url: "https://www.uniquee-ws.com",
      telephone: "+201270506511",
    },
    areaServed: {
      "@type": "City",
      name: "Jeddah",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "باقات السيو وتحسين محركات البحث في جدة (USD)",
      itemListElement: JEDDAH_SEO_PACKAGES_SAR.map((pkg) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: pkg.packageName,
          description: pkg.idealFor,
        },
        priceCurrency: "USD",
        price: pkg.priceSAR.replace(/[^0-9.]/g, ""),
      })),
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: JEDDAH_SEO_FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "الرئيسية",
        item: "https://www.uniquee-ws.com/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "شركة سيو في السعودية",
        item: "https://www.uniquee-ws.com/SEOCompanySaudiArabia",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "شركة سيو في جدة",
        item: "https://www.uniquee-ws.com/seocompanyjeddah",
      },
    ],
  },
];

// ============================================================================
// 6. REUSABLE UI SUB-COMPONENTS (SERVER-SAFE, RTL, ZERO RED ACCENTS)
// ============================================================================

function SectionHeader({
  badge,
  title,
  highlightedWord,
  subtitle,
  align = "center",
}: {
  badge: string;
  title: string;
  highlightedWord?: string;
  subtitle: string;
  align?: "center" | "right";
}) {
  return (
    <div
      className={`mb-14 ${
        align === "center" ? "mx-auto max-w-4xl text-center" : "max-w-4xl text-right"
      }`}
    >
      <div
        className={`inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1.5 text-xs font-bold tracking-wide text-cyan-300 shadow-[0_0_25px_rgba(6,182,212,0.15)] ${
          align === "center" ? "mx-auto" : ""
        }`}
      >
        <Sparkles className="h-3.5 w-3.5 text-amber-400" />
        <span>{badge}</span>
      </div>
      <h2 className="mt-5 text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
        {title}{" "}
        {highlightedWord && (
          <span className="bg-gradient-to-l from-cyan-400 via-emerald-300 to-amber-300 bg-clip-text text-transparent">
            {highlightedWord}
          </span>
        )}
      </h2>
      <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
        {subtitle}
      </p>
    </div>
  );
}

// ============================================================================
// 7. MAIN PAGE COMPONENT (JEDDAH SEO COMPANY LANDING PAGE)
// ============================================================================
export default function JeddahSeoPage() {
  const mainWhatsAppLink = getWhatsAppUrl(
    "مرحباً شركة Unique، أرغب في الحصول على استشارة وفحص سيو مجاني لموقعي / متجري في جدة."
  );

  return (
    <main
      dir="rtl"
      lang="ar"
      className="relative min-h-screen bg-[#000000] text-white selection:bg-blue-600 selection:text-white overflow-x-hidden"
    >
      {/* Structured Data JSON-LD for Google.com.sa (Jeddah Geo-Targeted) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdSchemas) }}
      />

      {/* Ambient Background Glow Effects (Cyan, Emerald, Blue, Gold - Zero Red) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div className="absolute -top-48 -right-48 h-[520px] w-[520px] rounded-full bg-cyan-600/12 blur-[150px]" />
        <div className="absolute top-1/3 -left-48 h-[460px] w-[460px] rounded-full bg-emerald-600/10 blur-[150px]" />
        <div className="absolute bottom-10 right-1/4 h-[420px] w-[420px] rounded-full bg-amber-500/8 blur-[160px]" />
      </div>

      {/* Floating Direct WhatsApp Action Button (Fixed Bottom Left) */}
      <a
        href={mainWhatsAppLink}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="تواصل معنا عبر واتساب 01270506511"
        className="fixed bottom-6 left-6 z-50 flex items-center gap-3 rounded-full border border-emerald-400/40 bg-gradient-to-l from-emerald-600 to-teal-500 px-5 py-3.5 text-xs font-black text-white shadow-[0_0_35px_rgba(16,185,129,0.45)] transition-all hover:scale-105"
      >
        <MessageSquare className="h-5 w-5" />
        <span className="hidden sm:inline">فحص سيو جدة مجاناً:</span>
        <span dir="ltr" className="font-mono text-sm">
          {WHATSAPP_NUMBER_DISPLAY}
        </span>
      </a>

      {/* =====================================================================
          SECTION 1: TOP STICKY NAVIGATION BAR
      ===================================================================== */}
      {/* Section anchors only. The site header above already carries the logo, the
          language toggle and the contact CTA, so this page no longer repeats them. */}
      <nav
        aria-label="التنقل السريع داخل صفحة شركة سيو في جدة"
        className="border-b border-neutral-900/90"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center gap-x-6 gap-y-2 py-3 text-xs sm:text-sm font-medium text-neutral-400">
          <a href="#jeddah-seo-services" className="hover:text-cyan-300 transition">خدمات السيو في جدة</a>
          <a href="#jeddah-districts" className="hover:text-cyan-300 transition">أحياء ومناطق جدة</a>
          <a href="#jeddah-ecommerce-seo" className="hover:text-cyan-300 transition">سيو متاجر سلة وزد</a>
          <a href="#jeddah-gsc-results" className="hover:text-cyan-300 transition">نتائج Search Console</a>
          <a href="#jeddah-sectors" className="hover:text-cyan-300 transition">القطاعات المستهدفة</a>
          <a href="#jeddah-pricing" className="hover:text-cyan-300 transition">الباقات بالدولار (USD)</a>
          <a href="#jeddah-faq" className="hover:text-cyan-300 transition">الأسئلة الشائعة</a>
        </div>
      </nav>

      {/* =====================================================================
          SECTION 2: CREATIVE JEDDAH HERO SECTION WITH GSC & LOCAL MAP PACK SIMULATOR
      ===================================================================== */}
      <header className="relative z-10 overflow-hidden border-b border-white/10 pt-12 pb-20 lg:pt-20 lg:pb-28">
        {/* Background Video Layer */}
        <div className="pointer-events-none absolute inset-0 -z-10 opacity-25">
          <video
            autoPlay
            loop
            muted
            playsInline
            poster="/globe.svg"
            className="h-full w-full object-cover"
          >
            <source src="/vedio1.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-[#000000] via-[#000000]/85 to-[#000000]" />
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb Navigation */}
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex flex-wrap items-center gap-2 text-xs text-slate-400"
          >
            <Link href="/" className="transition-colors hover:text-cyan-400">
              الرئيسية
            </Link>
            <ChevronLeft className="h-3.5 w-3.5 text-slate-600" />
            <Link href="/SEOCompanySaudiArabia" className="transition-colors hover:text-cyan-400">
              شركة سيو في السعودية
            </Link>
            <ChevronLeft className="h-3.5 w-3.5 text-slate-600" />
            <span className="font-bold text-cyan-400">
              شركة سيو في جدة
            </span>
          </nav>

          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Right Column: Primary Commercial Jeddah SEO Pitch */}
            <div className="lg:col-span-12">
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-4 py-1.5 text-xs font-bold text-cyan-300">
                <Award className="h-4 w-4 text-amber-400" />
                <span>
                  شريكك الاستراتيجي لتحسين الظهور في نتائج قوقل وخرائط جوجل في عروس البحر الأحمر - جدة
                </span>
              </div>

              <h1 className="mt-6 text-3xl font-black leading-[1.22] tracking-tight text-white sm:text-5xl lg:text-6xl">
                شركة سيو في جدة{" "}
                <span className="bg-gradient-to-l from-cyan-400 via-emerald-300 to-amber-300 bg-clip-text text-transparent">
                  تحسين الظهور في قوقل وخرائط جوجل داخل جدة
                </span>
              </h1>

              <p className="mt-6 text-base leading-relaxed text-slate-300 sm:text-lg lg:text-xl">
                جدة مدينة طويلة على ساحل، والمسافة فيها ليست تفصيلاً: عميل أبحر لا
                يذهب إلى عيادة في الشرفية، والزائر الذي يبحث بالإنجليزية عن مطعم على
                الكورنيش لا يصل إلى صفحة مكتوبة للمقيم فقط. في وكالة{" "}
                <strong className="font-bold text-white">UNIQUE Digital Agency</strong>{" "}
                نبني الظهور على هذه الحقيقة:{" "}
                <strong className="text-emerald-300">سيو تقني</strong> يفتح الطريق
                للأرشفة، و<strong className="text-cyan-300">صفحات محاور</strong> لكل
                منطقة تخدمها فعلاً، وملف نشاط موثّق على خرائط جوجل، ونسخة إنجليزية
                مكتوبة للزائر لا مترجمة.
              </p>

              {/* 4 Trust Badges Grid */}
              <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />
                  <span className="text-sm font-medium text-slate-200">
                    خطة 90 يوماً موثقة في Google Search Console
                  </span>
                </div>
                <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-cyan-400" />
                  <span className="text-sm font-medium text-slate-200">
                    تصدر خرائط قوقل (Local 3-Pack) في كافة أحياء جدة
                  </span>
                </div>
                <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-blue-400" />
                  <span className="text-sm font-medium text-slate-200">
                    تخصص عميق في سيو متاجر سلة وزد وشوبيفاي وووردبريس و Next.js
                  </span>
                </div>
                <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-amber-400" />
                  <span className="text-sm font-medium text-slate-200">
                    تهيئة متقدمة للظهور في إجابات ChatGPT و Google AI Search
                  </span>
                </div>
              </div>

              {/* Hero CTAs */}
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <a
                  href={mainWhatsAppLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 rounded-2xl bg-gradient-to-l from-cyan-500 via-teal-500 to-emerald-500 px-8 py-4 text-base font-black text-black shadow-[0_0_35px_rgba(6,182,212,0.4)] transition-all hover:scale-[1.02]"
                >
                  <MessageSquare className="h-5 w-5" />
                  <span>اطلب فحص سيو مجاني لموقعك في جدة</span>
                  <ArrowUpLeft className="h-5 w-5" />
                </a>
                <a
                  href="#jeddah-gsc-results"
                  className="inline-flex items-center justify-center gap-3 rounded-2xl border border-white/15 bg-white/5 px-7 py-4 text-base font-bold text-slate-200 backdrop-blur-md transition-all hover:border-cyan-400/50 hover:bg-white/10 hover:text-white"
                >
                  <TrendingUp className="h-5 w-5 text-cyan-400" />
                  <span>شاهد نتائج عملائنا في جدة</span>
                </a>
              </div>
            </div>

                      </div>

          {/* 4 Hero KPI Cards */}
          <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {HERO_KPIS.map((kpi) => {
              const borderMap = {
                emerald: "border-emerald-500/30 hover:border-emerald-400/60",
                cyan: "border-cyan-500/30 hover:border-cyan-400/60",
                blue: "border-blue-500/30 hover:border-blue-400/60",
                amber: "border-amber-500/30 hover:border-amber-400/60",
              }[kpi.accent];

              const textMap = {
                emerald: "text-emerald-400",
                cyan: "text-cyan-400",
                blue: "text-blue-400",
                amber: "text-amber-400",
              }[kpi.accent];

              return (
                <div
                  key={kpi.id}
                  className={`rounded-2xl border bg-[#060b18]/90 p-6 transition-all duration-300 ${borderMap}`}
                >
                  <p className={`text-2xl font-black sm:text-3xl ${textMap}`}>
                    {kpi.value}
                  </p>
                  <h2 className="mt-2 text-base font-bold text-white">
                    {kpi.title}
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                    {kpi.subtitle}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </header>

      {/* =====================================================================
          SECTION 3: WHY JEDDAH BUSINESSES NEED SPECIALIZED SEO + COMPARISON TABLE
      ===================================================================== */}
      <section className="relative z-10 border-b border-white/10 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="استثمار استراتيجي يقوي حضورك في السوق التجاري بجدة"
            title="لماذا تُعد الاستعانة بشركة سيو في جدة"
            highlightedWord="الفارق بين النمو المستدام واستنزاف الإعلانات؟"
            subtitle="تتميز جدة بكونها البوابة التجارية والسياحية الكبرى على البحر الأحمر؛ حيث تشتد المنافسة بين الشركات والعيادات والمتاجر. إليك المقارنة الحاسمة بين بناء أصولك الرقمية بالسيو الاحترافي مع Unique وبين الاعتماد على الإعلانات الممولة أو السيو العشوائي."
          />

          <div className="overflow-hidden rounded-3xl border border-white/15 bg-[#050a15] shadow-2xl">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[900px] border-collapse text-right text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-white/15 bg-[#0a1328]">
                    <th className="p-5 font-black text-white w-[25%]">
                      وجه المقارنة في سوق جدة
                    </th>
                    <th className="p-5 font-black text-emerald-300 bg-emerald-600/15 border-x border-emerald-500/30 w-[30%]">
                      <div className="flex items-center gap-2">
                        <Award className="h-5 w-5 text-amber-400" />
                        <span>السيو الاحترافي مع وكالة Unique في جدة</span>
                      </div>
                    </th>
                    <th className="p-5 font-bold text-slate-300 w-[23%]">
                      الإعلانات المدفوعة فقط (PPC / Snap / Google Ads)
                    </th>
                    <th className="p-5 font-bold text-slate-400 w-[22%]">
                      التسويق التقليدي أو السيو العشوائي الرخيص
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {SEO_VS_ADS_COMPARISON_JEDDAH.map((row) => (
                    <tr
                      key={row.criterion}
                      className="transition-colors hover:bg-white/[0.02]"
                    >
                      <td className="p-4 sm:p-5 font-bold text-white bg-black/40">
                        {row.criterion}
                      </td>
                      <td className="p-4 sm:p-5 bg-emerald-600/[0.06] border-x border-emerald-500/25 font-bold text-emerald-300">
                        <div className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                          <span>{row.uniqueSeo}</span>
                        </div>
                      </td>
                      <td className="p-4 sm:p-5 text-slate-300">
                        {row.paidAds}
                      </td>
                      <td className="p-4 sm:p-5 text-amber-200/80">
                        {row.traditionalOrCheapSeo}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 4: 6 CORE SEO SERVICES IN JEDDAH
      ===================================================================== */}
      <section
        id="jeddah-seo-services"
        className="relative z-10 border-b border-white/10 bg-[#030712] py-20 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="خدمات تحسين محركات البحث المتكاملة في جدة"
            title="ماذا تقدم لك وكالة Unique كأفضل"
            highlightedWord="شركة سيو في جدة؟"
            subtitle="من الفحص الهندسي وإصلاح الكود البرمجي إلى تحسين الظهور على خرائط قوقل جدة، سيو متاجر سلة وزد وشوبيفاي، والظهور في نتائج الذكاء الاصطناعي AI Search."
          />

          <div className="space-y-10">
            {CORE_SEO_SERVICES_JEDDAH.map((srv) => (
              <article
                key={srv.id}
                className="rounded-3xl border border-white/15 bg-gradient-to-b from-[#081224] to-[#03060d] p-6 shadow-2xl sm:p-10"
              >
                <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-6 lg:flex-row lg:items-center">
                  <div>
                    <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-bold text-cyan-300">
                      <span>الخدمة الأساسية {srv.number}</span>
                      <span>•</span>
                      <span>{srv.badge}</span>
                    </div>
                    <h3 className="mt-3 text-2xl font-black text-white sm:text-3xl">
                      {srv.title}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-emerald-400">
                      {srv.englishName}
                    </p>
                  </div>

                  <a
                    href={getWhatsAppUrl(srv.whatsappText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 self-start rounded-2xl bg-gradient-to-l from-cyan-500 to-emerald-500 px-6 py-3.5 text-xs font-black text-black shadow-lg transition-transform hover:scale-[1.02] lg:self-auto"
                  >
                    <MessageSquare className="h-4 w-4" />
                    <span>اطلب هذه الخدمة عبر واتساب</span>
                  </a>
                </div>

                <div className="mt-7 grid grid-cols-1 gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-8">
                    <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
                      {srv.summary}
                    </p>

                    <h4 className="mt-6 text-sm font-black text-cyan-300">
                      المهام التنفيذية الدقيقة التي نقوم بها لموقعك في جدة:
                    </h4>
                    <ul className="mt-3 space-y-2.5">
                      {srv.executionChecklist.map((task, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 rounded-xl border border-white/5 bg-black/40 p-3.5 text-xs text-slate-200"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                          <span>{task}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="lg:col-span-4 flex flex-col justify-between rounded-2xl border border-white/10 bg-black/50 p-6">
                    <div>
                      <p className="text-xs font-bold text-amber-300 mb-2">
                        الأثر المباشر على أعمالك في جدة:
                      </p>
                      <p className="text-xs leading-relaxed text-slate-300">
                        {srv.businessImpactInJeddah}
                      </p>

                      <p className="mt-6 text-xs font-bold text-emerald-300 mb-3">
                        مخرجات الخدمة الملموسة:
                      </p>
                      <ul className="space-y-2 text-xs text-slate-200">
                        {srv.deliverables.map((deliv, dIdx) => (
                          <li key={dIdx} className="flex items-center gap-2">
                            <Check className="h-4 w-4 shrink-0 text-cyan-400" />
                            <span>{deliv}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 border-t border-white/10 pt-4">
                      <a
                        href={getWhatsAppUrl(srv.whatsappText)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex w-full items-center justify-center gap-2 rounded-xl border border-cyan-500/30 bg-cyan-500/10 py-3 text-xs font-bold text-cyan-300 transition-colors hover:bg-cyan-400 hover:text-black"
                      >
                        <PhoneCall className="h-3.5 w-3.5" />
                        <span>تواصل مباشر: {WHATSAPP_NUMBER_DISPLAY}</span>
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 5: JEDDAH COMMERCIAL DISTRICTS LOCAL SEO COVERAGE
      ===================================================================== */}
      <section
        id="jeddah-districts"
        className="relative z-10 border-b border-white/10 py-20 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="تغطية جغرافية دقيقة لأهم المحاور والأحياء التجارية في جدة"
            title="خدمات السيو المحلي وتصدر خرائط قوقل في"
            highlightedWord="التحلية، الروضة، أبحر، السلامة، وميناء جدة"
            subtitle="لا نكتفي باستهداف اسم مدينة جدة بشكل عام؛ بل نبني لك حضوراً محلياً يسيطر على عمليات البحث داخل الأحياء والمناطق التجارية الأكثر حيوية في جدة ومحور مكة المكرمة."
          />

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {JEDDAH_DISTRICTS_ZONES.map((dist) => (
              <div
                key={dist.id}
                className="rounded-3xl border border-white/12 bg-gradient-to-b from-[#091326] to-[#040812] p-7 sm:p-8"
              >
                <div className="flex items-center gap-3 border-b border-white/10 pb-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-500/15 text-cyan-400 border border-cyan-500/30">
                    <MapPin className="h-6 w-6" />
                  </span>
                  <div>
                    <h3 className="text-xl font-black text-white sm:text-2xl">
                      {dist.districtTitle}
                    </h3>
                    <p className="font-mono text-xs text-emerald-400">
                      {dist.englishTag}
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-xs leading-relaxed text-slate-300">
                  {dist.commercialCharacter}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {dist.targetBusinesses.map((tb) => (
                    <span
                      key={tb}
                      className="rounded-lg bg-white/5 px-3 py-1 text-xs font-semibold text-amber-300 border border-white/10"
                    >
                      {tb}
                    </span>
                  ))}
                </div>

                <ul className="mt-5 space-y-2 border-t border-white/10 pt-4 text-xs text-slate-200">
                  {dist.localSeoActions.map((act, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      <span>{act}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/10 pt-4">
                  {dist.localKeywords.map((kw) => (
                    <span
                      key={kw}
                      className="rounded bg-cyan-500/10 px-2.5 py-1 text-[11px] text-cyan-200 border border-cyan-500/20"
                    >
                      #{kw}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 6: JEDDAH E-COMMERCE SEO (SALLA, ZID, SHOPIFY)
      ===================================================================== */}
      <section
        id="jeddah-ecommerce-seo"
        className="relative z-10 border-b border-white/10 bg-[#030712] py-20 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="الحل الأمثل لمضاعفة مبيعات متاجر جدة بدون إعلانات"
            title="خدمات سيو المتاجر الإلكترونية في جدة:"
            highlightedWord="سلة (Salla)، زد (Zid)، وشوبيفاي (Shopify)"
            subtitle="نحول متجرك الإلكتروني في جدة إلى قناة مبيعات عضوية مستمرة تستهدف البحث الشرائي في جدة وكافة مدن المملكة."
          />

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {ECOMMERCE_SEO_PLATFORMS_JEDDAH.map((plat) => (
              <div
                key={plat.id}
                className="flex flex-col justify-between rounded-3xl border border-white/15 bg-gradient-to-b from-[#091528] to-[#040812] p-7 shadow-xl"
              >
                <div>
                  <span className="inline-block rounded-full bg-emerald-500/15 px-3.5 py-1 text-xs font-bold text-emerald-300 border border-emerald-500/30">
                    {plat.marketShareTag}
                  </span>
                  <h3 className="mt-4 text-2xl font-black text-white">
                    {plat.platformName}
                  </h3>
                  <p className="mt-1 text-xs font-bold text-cyan-300">
                    {plat.title}
                  </p>

                  <div className="mt-4 rounded-xl border border-amber-500/20 bg-amber-500/5 p-3.5 text-xs text-slate-300">
                    <strong className="text-amber-300 block mb-1">
                      المشكلة التي نحلها لمتجرك:
                    </strong>
                    {plat.painPointSolved}
                  </div>

                  <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-4 text-xs text-slate-200">
                    {plat.technicalSolutions.map((sol, sIdx) => (
                      <li key={sIdx} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                        <span>{sol}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-white/10 pt-4">
                  <p className="text-xs font-bold text-emerald-400 mb-4">
                    النتيجة المتوقعة: {plat.expectedGrowth}
                  </p>
                  <a
                    href={getWhatsAppUrl(plat.whatsappMsg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-l from-cyan-500 to-emerald-500 py-3.5 text-xs font-black text-black transition-transform hover:scale-[1.01]"
                  >
                    <ShoppingBag className="h-4 w-4" />
                    <span>اطلب خطة سيو لمتجرك في جدة</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 7: DOCUMENTED GSC RESULTS IN JEDDAH + 6 SECTORS
      ===================================================================== */}
      <section
        id="jeddah-gsc-results"
        className="relative z-10 border-b border-white/10 py-20 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="أرقام موثقة من حسابات Google Search Console لعملائنا"
            title="قصص نجاح ونتائج حقيقية لشركات ومتاجر"
            highlightedWord="في مدينة جدة ومنطقة مكة المكرمة"
            subtitle="شاهد كيف تضاعفت الزيارات والاتصالات والمبيعات العضوية لشركائنا في جدة خلال 60 إلى 90 يوماً."
          />

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                      </div>

          {/* 6 Jeddah Economic Sectors Grid */}
          <div id="jeddah-sectors" className="mt-20 scroll-mt-24">
            <h3 className="text-center text-2xl font-black text-white sm:text-3xl mb-10">
              القطاعات الاقتصادية الأكثر نمواً التي نخدمها في جدة
            </h3>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {JEDDAH_12_SECTORS.map((sec) => (
                <div
                  key={sec.id}
                  className="flex flex-col justify-between rounded-3xl border border-white/12 bg-[#071020] p-6 transition-all hover:border-cyan-400/50"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="rounded-lg bg-cyan-500/15 px-3 py-1 font-bold text-cyan-300">
                        {sec.projectsCount}
                      </span>
                    </div>
                    <h4 className="mt-4 text-lg font-black text-white">
                      {sec.sectorName}
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-slate-300">
                      {sec.description}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5 border-t border-white/10 pt-3">
                      {sec.keySeoFocus.map((f) => (
                        <span
                          key={f}
                          className="rounded bg-white/5 px-2.5 py-1 text-[11px] text-amber-300"
                        >
                          {f}
                        </span>
                      ))}
                    </div>
                  </div>
                  <a
                    href={getWhatsAppUrl(sec.whatsappMsg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-cyan-500/30 bg-cyan-500/10 py-2.5 text-xs font-bold text-cyan-300 transition-colors hover:bg-cyan-400 hover:text-black"
                  >
                    <MessageSquare className="h-3.5 w-3.5" />
                    <span>اطلب خطة سيو لهذا القطاع في جدة</span>
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CaseStudiesSection lang="ar" />

      {/* =====================================================================
          SECTION 8: 90-DAY ROADMAP FOR JEDDAH BUSINESSES
      ===================================================================== */}
      <section className="relative z-10 border-b border-white/10 bg-[#03060e] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="خطة 90 يوماً واضحة وموثقة خطوة بخطوة"
            title="كيف نحسّن ظهور موقعك في نتائج بحث جدة"
            highlightedWord="خلال أول 90 يوماً؟"
            subtitle="منهجية عملية تبدأ بإصلاح البنية التقنية في الأسبوع الأول وتمتد إلى استهداف الكلمات الشرائية وخرائط قوقل جدة، مع قياس النتائج كل شهر."
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-5">
            {NINETY_DAY_ROADMAP_JEDDAH.map((phase) => (
              <div
                key={phase.phaseNum}
                className="flex flex-col justify-between rounded-3xl border border-white/12 bg-[#070f20] p-6"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500 font-mono text-sm font-black text-black">
                      {phase.phaseNum}
                    </span>
                    <span className="rounded-full bg-white/5 px-2.5 py-1 text-[11px] font-bold text-amber-300">
                      {phase.timeframe}
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-black text-white">
                    {phase.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-300">
                    {phase.description}
                  </p>
                  <ul className="mt-4 space-y-1.5 border-t border-white/10 pt-3 text-[11px] text-slate-200">
                    {phase.tasks.map((t) => (
                      <li key={t} className="flex items-center gap-1.5">
                        <Check className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 rounded-xl bg-black/50 p-3 text-[11px] font-bold text-cyan-300 border border-white/10">
                  المخرج: {phase.milestoneOutput}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 9: TRANSPARENT JEDDAH SEO PACKAGES IN USD
      ===================================================================== */}
      <section
        id="jeddah-pricing"
        className="relative z-10 border-b border-white/10 py-20 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="باقات شفافة بالدولار الأمريكي وعائد مضاعف"
            title="باقات وأسعار شركة سيو في جدة"
            highlightedWord="بالدولار الأمريكي (USD)"
            subtitle="اختر الباقة المناسبة لنشاطك التجاري أو متجرك الإلكتروني في جدة وابدأ رحلة النمو معنا اليوم."
          />

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {JEDDAH_SEO_PACKAGES_SAR.map((pkg) => (
              <div
                key={pkg.id}
                className={`relative flex flex-col justify-between rounded-3xl p-8 transition-all ${
                  pkg.isPopular
                    ? "border-2 border-cyan-400 bg-gradient-to-b from-[#071f29] to-[#040914] shadow-[0_0_55px_rgba(6,182,212,0.22)] lg:-translate-y-3"
                    : "border border-white/15 bg-[#060c1a]"
                }`}
              >
                {pkg.isPopular && (
                  <div className="absolute -top-4 right-8 rounded-full bg-gradient-to-l from-amber-400 to-yellow-500 px-4 py-1 text-xs font-black text-black shadow-lg">
                    الأكثر طلباً للشركات والمتاجر في جدة
                  </div>
                )}

                <div>
                  <span className="text-xs font-bold text-cyan-400">
                    {pkg.badgeText}
                  </span>
                  <h3 className="mt-2 text-2xl font-black text-white">
                    {pkg.packageName}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-300">
                    {pkg.idealFor}
                  </p>

                  <div className="mt-6 rounded-2xl border border-white/10 bg-black/50 p-5">
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl font-black text-cyan-300">
                        {pkg.priceSAR}
                      </span>
                      <span className="text-sm font-bold text-amber-300">
                        دولار / شهرياً
                      </span>
                    </div>
                    <p className="mt-1.5 text-[11px] font-bold text-emerald-300">
                      {pkg.keywordsCount}
                    </p>
                  </div>

                  <ul className="mt-6 space-y-2.5 text-xs text-slate-200">
                    {pkg.includedServices.map((srv, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                        <span>{srv}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 border-t border-white/10 pt-4">
                    <p className="text-xs font-bold text-cyan-300 mb-2">
                      مزايا تقنية وتسويقية إضافية:
                    </p>
                    <ul className="space-y-2 text-xs text-slate-200">
                      {pkg.technicalAndContentFeatures.map((tf, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                          <span>{tf}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-4 rounded-xl bg-amber-500/10 p-3 text-xs font-bold text-amber-300 border border-amber-500/20">
                    {pkg.reportingAndSupport}
                  </div>
                </div>

                <a
                  href={getWhatsAppUrl(pkg.whatsappMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-8 flex w-full items-center justify-center gap-2 rounded-2xl py-4 text-sm font-black transition-all ${
                    pkg.isPopular
                      ? "bg-gradient-to-l from-cyan-500 to-emerald-500 text-black shadow-lg shadow-cyan-500/25 hover:scale-[1.01]"
                      : "border border-white/20 bg-white/5 text-white hover:bg-cyan-500 hover:text-black"
                  }`}
                >
                  <MessageSquare className="h-4 w-4" />
                  <span>اشترك الآن عبر واتساب ({WHATSAPP_NUMBER_DISPLAY})</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 10: CHATGPT / AI QUESTIONS + JEDDAH FAQ ACCORDION
      ===================================================================== */}
      <section
        id="jeddah-faq"
        className="relative z-10 border-b border-white/10 bg-[#030712] py-20 lg:py-28"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="إجابات شافية ومباشرة لعملائنا في جدة"
            title="أسئلة جوهرية حول خدمات السيو والذكاء الاصطناعي"
            highlightedWord="وتصدر نتائج قوقل في جدة"
            subtitle="إجابات دقيقة على أكثر الأسئلة التي يطرحها أصحاب الشركات والمتاجر في جدة قبل بدء حملة السيو."
          />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 mb-14">
            {JEDDAH_CHATGPT_QUESTIONS.map((item, idx) => (
              <div
                key={idx}
                className="rounded-3xl border border-white/12 bg-[#070f20] p-7"
              >
                <span className="inline-block rounded-lg bg-cyan-500/15 px-3 py-1 text-xs font-bold text-cyan-300 border border-cyan-500/25">
                  {item.tag}
                </span>
                <h3 className="mt-4 text-lg font-black text-white">
                  {item.q}
                </h3>
                <p className="mt-3 text-xs leading-relaxed text-slate-300 sm:text-sm">
                  {item.a}
                </p>
              </div>
            ))}
          </div>

          <div className="space-y-4">
            {JEDDAH_SEO_FAQS.map((faq, idx) => (
              <details
                key={faq.id}
                open={idx === 0}
                className="group rounded-2xl border border-white/12 bg-[#060c1a] p-6 transition-all open:border-cyan-500/40 open:bg-[#071524]"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-right">
                  <div className="flex items-center gap-3">
                    <span className="rounded-lg bg-cyan-500/15 px-2.5 py-1 text-xs font-bold text-cyan-300">
                      {faq.category}
                    </span>
                    <h3 className="text-base font-black text-white sm:text-lg group-open:text-cyan-300">
                      {faq.question}
                    </h3>
                  </div>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-cyan-400 transition-transform group-open:rotate-180">
                    <ChevronLeft className="h-4 w-4 -rotate-90" />
                  </span>
                </summary>
                <div className="mt-4 border-t border-white/10 pt-4 text-sm leading-relaxed text-slate-300">
                  <p>{faq.answer}</p>
                </div>
              </details>
            ))}
          </div>

          {/* Jeddah Semantic Keywords Cloud */}
          <div className="mt-14 rounded-3xl border border-white/10 bg-black/50 p-7 text-center">
            <h3 className="text-base font-black text-white">
              أهم عمليات البحث والكلمات المفتاحية المستهدفة في جدة ومنطقة مكة المكرمة
            </h3>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
              {JEDDAH_SEMANTIC_KEYWORDS.map((kw) => (
                <span
                  key={kw}
                  className="rounded-xl border border-cyan-500/20 bg-cyan-500/5 px-3.5 py-1.5 text-xs font-semibold text-cyan-300"
                >
                  {kw}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 11: FINAL FREE JEDDAH SEO AUDIT & WHATSAPP CTA BANNER
      ===================================================================== */}
      <section className="relative z-10 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-3xl border border-cyan-500/40 bg-gradient-to-b from-[#071f29] via-[#05101e] to-[#02050b] p-8 shadow-[0_0_80px_rgba(6,182,212,0.2)] sm:p-12 lg:p-16 text-center">
            <div className="mx-auto max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-1.5 text-xs font-bold text-amber-300">
                <Sparkles className="h-4 w-4" />
                <span>احصل على تقرير فحص سيو شامل ومجاني لنشاطك في جدة</span>
              </span>

              <h2 className="mt-6 text-3xl font-black leading-tight text-white sm:text-4xl lg:text-5xl">
                أرسل رابط موقعك أو متجرك الآن واعرف فرص نموك في نتائج بحث جدة
              </h2>

              <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
                سواء كنت تمتلك عيادة في التحلية، شركة مقاولات أو عقارات في جدة،
                أو متجراً إلكترونياً على{" "}
                <strong className="text-emerald-300">سلة أو زد أو شوبيفاي</strong>؛
                تواصل معنا عبر واتساب وسنرسل لك تحليلاً مفصلاً للأخطاء التقنية
                والكلمات المفتاحية الرابحة في جدة مجاناً.
              </p>

              <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                <a
                  href={mainWhatsAppLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 rounded-2xl bg-gradient-to-l from-cyan-500 to-emerald-500 px-8 py-4 text-base font-black text-black shadow-[0_0_35px_rgba(6,182,212,0.4)] transition-all hover:scale-[1.03]"
                >
                  <MessageSquare className="h-5 w-5" />
                  <span>اطلب الفحص المجاني عبر واتساب:</span>
                  <span dir="ltr" className="font-mono text-lg">
                    {WHATSAPP_NUMBER_DISPLAY}
                  </span>
                </a>

                <Link
                  href="/SEOCompanySaudiArabia"
                  className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-7 py-4 text-sm font-bold text-white transition-colors hover:bg-white/10"
                >
                  <span>شركة سيو في السعودية (الصفحة الرئيسية)</span>
                  <ArrowLeft className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}