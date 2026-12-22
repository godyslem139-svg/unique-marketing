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
    "شركة سيو في الرياض: تحسين الظهور في قوقل وخرائط جوجل | Unique",
  description:
    "تحسين محركات البحث للشركات والمصانع والمتاجر في الرياض: سيو تقني، وصفحات لكل حي أو قطاع، وملف نشاط موثّق على خرائط جوجل، ومحتوى عربي يخاطب عميل العاصمة.",
  keywords: [
    "شركة سيو في الرياض",
    "أفضل شركة سيو في الرياض",
    "شركة تحسين محركات البحث في الرياض",
    "خبير سيو بالرياض",
    "خدمات سيو الرياض",
    "سيو المتاجر الإلكترونية في الرياض",
    "سيو متاجر سلة الرياض",
    "سيو متاجر زد الرياض",
    "سيو شوبيفاي الرياض",
    "السيو المحلي في الرياض",
    "تصدر خرائط قوقل الرياض",
    "شركة سيو للشركات والمصانع في الرياض",
    "أسعار السيو في الرياض",
    "تحسين الظهور في نتائج الذكاء الاصطناعي الرياض",
    "SEO Company Riyadh",
    "Best SEO Agency in Riyadh",
    "Local SEO Services Riyadh",
    "UNIQUE Digital Agency",
  ],
  authors: [{ name: "UNIQUE Digital Agency" }],
  publisher: "UNIQUE",
  metadataBase: new URL("https://www.uniquee-ws.com"),
  alternates: pageAlternates("/SEOcompanyinRiyadh", "/en/SEOcompanyinRiyadh", "ar"),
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
      "شركة سيو في الرياض | تحسين الظهور في قوقل ونتائج AI Search | Unique",
    description:
      "شريكك الاستراتيجي في الرياض لتحسين الظهور في البحث وخرائط جوجل وزيادة المبيعات. خدمات سيو تقني ومحتوى وباك لينك آمن للشركات، المصانع، العيادات، العقارات، ومتاجر سلة وزد وشوبيفاي في الرياض.",
    url: "https://www.uniquee-ws.com/SEOcompanyinRiyadh",
    siteName: "Unique Agency",
    locale: "ar_SA",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "شركة سيو في الرياض | أفضل شركة تحسين محركات البحث SEO بالرياض | Unique",
    description:
      "نتائج موثقة من Google Search Console لمضاعفة الزيارات والمبيعات العضوية للشركات والمصانع والمتاجر في العاصمة الرياض.",
  },
};

// ============================================================================
// 3. TYPESCRIPT INTERFACES FOR RIYADH SEO PAGE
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
  businessImpactInRiyadh: string;
  executionChecklist: string[];
  deliverables: string[];
  whatsappText: string;
}

interface RiyadhDistrictZone {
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
  districtInRiyadh: string;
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

interface RiyadhSectorItem {
  id: string;
  sectorName: string;
  projectsCount: string;
  avgGrowth: string;
  description: string;
  keySeoFocus: string[];
  whatsappMsg: string;
}

interface SeoAuditTableGroup {
  id: string;
  tableTitle: string;
  tableBadge: string;
  items: string[];
}

interface NinetyDayPhase {
  phaseNum: string;
  timeframe: string;
  title: string;
  description: string;
  tasks: string[];
  milestoneOutput: string;
}

interface RiyadhSeoPackageSAR {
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

interface RiyadhSeoFaq {
  id: string;
  category: string;
  question: string;
  answer: string;
}

// ============================================================================
// 4. COMPREHENSIVE RIYADH SEO DATA ARRAYS (HYPER-LOCALIZED FOR RIYADH)
// ============================================================================

const HERO_KPIS: HeroKpiCard[] = [
  {
    id: "kpi-riyadh-maps",
    value: "خرائط جوجل",
    title: "ملف نشاط موثّق على خرائط الرياض",
    subtitle: "عنوان حقيقي، وفئة صحيحة، وأقسام خدمات مرتبطة بأحياء الخدمة",
    accent: "cyan",
  },
  {
    id: "kpi-riyadh-districts",
    value: "صفحات الأحياء",
    title: "صفحة لكل منطقة تخدمها فعلاً",
    subtitle: "محتوى يخص المنطقة لا اسم مدينة مبدّل في قالب واحد",
    accent: "emerald",
  },
  {
    id: "kpi-riyadh-stores",
    value: "سلة • زد • شوبيفاي",
    title: "سيو المتاجر والشركات في الرياض",
    subtitle: "هيكلة أقسام وأوصاف منتجات وبيانات منظمة بالريال",
    accent: "amber",
  },
];
];

const CORE_SEO_SERVICES_RIYADH: SeoServicePillar[] = [
  {
    id: "ryd-seo-technical",
    number: "01",
    badge: "الأساس التقني",
    title: "الفحص التقني وإصلاح ما يمنع الأرشفة",
    englishName: "Technical SEO & Indexation Engineering",
    summary:
      "نبدأ بما يمنع جوجل من قراءة موقعك أصلاً: صفحات لا تُؤرشف، ووسوم Canonical خاطئة، وسلاسل تحويلات طويلة، وخريطة موقع لا تعكس ما هو منشور فعلاً، وأخطاء في Search Console لم يعالجها أحد. نفحص الموقع كاملاً، ثم ننفذ الإصلاحات بأيدينا على Next.js وووردبريس وسلة وزد وشوبيفاي، لا نرسل لك قائمة لتنفذها بنفسك.",
    businessImpactInRiyadh:
      "النتيجة التي تُقاس: صفحات أكثر مؤرشفة، وزحف منتظم، وسرعة تحميل على شبكة الجوال لا تُفقد الزائر قبل أن يقرأ العرض.",
    executionChecklist: [
      "إصلاح صفحات Non-Indexable ووسوم Canonical الخاطئة وصفحات 404 وسلاسل 301",
      "معالجة أخطاء Search Console المفتوحة، وتنظيف ما يهدر ميزانية الزحف",
      "تحسين Core Web Vitals على الجوال: سرعة العرض واستقرار التخطيط والاستجابة",
      "ضبط خريطة الموقع وملف Robots، وتحديثهما مع كل مقال أو منتج جديد",
      "بيانات منظمة LocalBusiness وProduct وArticle، بإحداثيات الرياض وبيانات النشاط",
    ],
    deliverables: [
      "تقرير فحص تقني قبل الإصلاح وبعده، بالبنود والحالة",
      "وصول الصفحات المهمة إلى حالة الأرشفة",
      "بيانات منظمة صالحة في أداة اختبار النتائج الغنية من جوجل",
    ],
    whatsappText: "مرحباً Unique، أرغب في فحص تقني لموقعي في الرياض.",
  },
  {
    id: "ryd-seo-local",
    number: "02",
    badge: "العميل الذي يقف في الحي",
    title: "السيو المحلي وملف النشاط على خرائط جوجل",
    englishName: "Riyadh Local SEO & Google Business Profile",
    summary:
      "كثير من عملاء الرياض يبدأون من الخريطة لا من نتائج البحث. نضبط ملف النشاط التجاري: العنوان الحقيقي، والفئة الصحيحة، وساعات العمل، وأقسام الخدمات، والصور، ورقم واحد موحّد، ثم نعمل على التقييمات والرد عليها. ونبني صفحات للمناطق التي يخدمها النشاط فعلاً، كل صفحة بمحتوى يخصها: ما يُنفَّذ هناك، وما يميّز الخدمة في تلك المنطقة، وأسئلة يطرحها من يقيم فيها.",
    businessImpactInRiyadh:
      "النتيجة التي تُقاس: ظهور في نتائج الخريطة عند البحث باسم المنطقة، ومكالمات ونقرات واتساب منشؤها الملف نفسه لا إعلان مدفوع.",
    executionChecklist: [
      "توثيق الملف وتصحيح الاسم والعنوان والهاتف (NAP) وتوحيدها في الأدلة السعودية",
      "أقسام خدمات ووصف مكتوب بعبارات يبحث بها العميل لا بعبارات داخلية",
      "صفحات مناطق للعليا والملقا وحطين والياسمين والنرجس والصحافة والربوة والدرعية والمنطقة الصناعية الثانية",
      "نظام جمع تقييمات حقيقي: من نسأل، ومتى، وكيف نرد على التقييم السلبي",
      "ربط الملف بالموقع وبالصفحات المحلية، وبيانات منظمة تطابق ما في الملف",
    ],
    deliverables: [
      "ملف نشاط مكتمل ومطابق للموقع",
      "صفحات المناطق منشورة وقابلة للأرشفة",
      "تقرير شهري بما تحرك في الخريطة والبحث",
    ],
    whatsappText: "مرحباً Unique، أرغب في خدمة السيو المحلي وملف خرائط جوجل لنشاطي في الرياض.",
  },
  {
    id: "ryd-seo-ecommerce",
    number: "03",
    badge: "المتجر الذي يبيع بلا إعلان",
    title: "سيو المتاجر الإلكترونية في الرياض",
    englishName: "Ecommerce SEO for Salla, Zid, Shopify and WooCommerce",
    summary:
      "تكلفة الإعلان في الرياض ترتفع كل موسم، والمتجر الذي يعتمد عليها وحدها يدفع ثمن كل طلب مرتين. نعيد هيكلة المتجر ليبيع من البحث: شجرة أقسام تطابق ما يبحث به المشتري، وصفحات منتجات تحمل السعر والمواصفات والتوفر، وأدلة شراء تجلب من يقارن قبل أن يشتري، وبيانات منظمة تُظهر السعر بالريال والتقييم والتوفر في النتائج.",
    businessImpactInRiyadh:
      "النتيجة التي تُقاس: طلبات تأتي من البحث العضوي، وتراجع اعتماد المتجر على الإعلان في المواسم.",
    executionChecklist: [
      "هيكلة الأقسام والتصنيفات حسب الكلمات الشرائية لا حسب ترتيب المتجر الداخلي",
      "كتابة أوصاف وعناوين منتجات بالعربية والإنجليزية لمنتجات الأقسام الأعلى ربحية",
      "معالجة تكرار الروابط الناتج عن الفلاتر والترتيب، وهو أكثر ما يضعف أرشفة المتاجر الكبيرة",
      "بيانات Product وOffer بالريال، مع التوفر والتقييم وسياسة الشحن",
      "أدلة شراء ومقارنات تخدم مرحلة ما قبل الشراء، وربطها بصفحات المنتجات",
    ],
    deliverables: [
      "خطة محتوى للمتجر مرتبة بالأولوية حسب الربح لا حسب سهولة الكتابة",
      "صفحات منتجات وأقسام محدثة ومعالجة تقنياً",
      "تقرير بما دخل الفهرس وما بقي خارجه",
    ],
    whatsappText: "مرحباً Unique، أمتلك متجراً في الرياض وأرغب في خدمة سيو المتاجر.",
  },
  {
    id: "ryd-seo-b2b",
    number: "04",
    badge: "المشتري المؤسسي",
    title: "سيو الشركات والمصانع والمقاولات في الرياض",
    englishName: "B2B SEO for Contractors, Factories and Suppliers",
    summary:
      "في الرياض تُعقد الصفقات عبر البحث المؤسسي: مدير مشتريات يبحث عن مورّد، ومهندس يبحث عن مقاول تنفيذ، وجهة تبحث عن مصنع بمواصفات. هذه البحوث أقل عدداً وأعلى قيمة، وتحتاج صفحات تخصّصاً لا صفحة خدمات واحدة: صفحة لكل خدمة، ونطاق تنفيذ، ومشاريع منفذة، ووثائق، وطريقة تعاقد واضحة.",
    businessImpactInRiyadh:
      "النتيجة التي تُقاس: استفسارات مؤسسية تصل بالبريد أو النموذج، من جهات تبحث فعلاً عن مورّد لا عن معلومة.",
    executionChecklist: [
      "صفحة مستقلة لكل خدمة أو خط إنتاج، بمواصفات ونطاق تنفيذ ومناطق تغطية",
      "صفحات قطاعات: مقاولات، توريد، صناعة، عقار، تقنية، ولوجستيات",
      "محتوى يخاطب المشتري المؤسسي بالإنجليزية والعربية، بما يشمله من وثائق وضمانات",
      "بيانات منظمة Organization وService، وربطها بالموقع الجغرافي",
      "مسار واضح للاستفسار: نموذج وبريد ورقم، مع رد في وقت محدد",
    ],
    deliverables: [
      "بنية صفحات خدمات وقطاعات جاهزة للتوسع",
      "محتوى مؤسسي مكتوب لسؤال المشتري لا لسؤال الزائر العابر",
      "تقرير بالكلمات التي دخلت بها الصفحات إلى النتائج",
    ],
    whatsappText: "مرحباً Unique، أرغب في خدمة سيو لشركة أو مصنع في الرياض.",
  },
];
];

const RIYADH_DISTRICTS_ZONES: RiyadhDistrictZone[] = [
  {
    id: "zone-olaya",
    districtTitle: "العليا والورود",
    englishTag: "Olaya & Al Wurud",
    commercialCharacter:
      "مركز الأعمال التقليدي في الرياض: أبراج مكاتب، مكاتب محاماة واستشارات، عيادات خاصة، وشركات تقنية. البحث هنا يبدأ باسم الجهة أو التخصص أكثر مما يبدأ بالحي.",
    targetBusinesses: ["مكاتب محاماة واستشارات", "عيادات خاصة", "شركات تقنية وخدمات أعمال"],
    localSeoActions: [
      "صفحة تخصص لكل خدمة قانونية أو استشارية، لا صفحة واحدة تجمعها",
      "ملف نشاط بعنوان مطابق للمقر وساعات عمل واضحة",
      "محتوى يذكر نوع القضايا أو الخدمات لا عبارات عامة",
    ],
    localKeywords: ["مكتب محاماة بالعليا", "استشارات قانونية الرياض", "عيادة خاصة العليا"],
  },
  {
    id: "zone-malqa-hatteen",
    districtTitle: "الملقا وحطين",
    englishTag: "Al Malqa & Hittin",
    commercialCharacter:
      "أحياء سكنية راقية يتركّز فيها البحث عن الخدمة مضافاً إليها اسم الحي: عيادات أسنان وتجميل، مطاعم، وخدمات منزلية.",
    targetBusinesses: ["عيادات أسنان وتجميل", "مطاعم ومقاهي", "خدمات منزلية وصيانة"],
    localSeoActions: [
      "صفحة لكل خدمة مع اسم الحي في العنوان والمحتوى",
      "صور حقيقية للفرع أو للعمل المنفذ، لا صور عامة",
      "ربط الخريطة بالصفحة، وتقييمات تُجمع بعد كل زيارة",
    ],
    localKeywords: ["عيادة أسنان الملقا", "مطعم حطين", "صيانة منزلية الملقا"],
  },
  {
    id: "zone-yasmin-narjis",
    districtTitle: "الياسمين والنرجس والقيروان",
    englishTag: "Al Yasmin, Al Narjis & Al Qairawan",
    commercialCharacter:
      "سكن عائلي كثيف شمال الرياض، وخدمات منزلية ومتاجر صغيرة تبيع عبر واتساب أكثر مما تبيع من موقع.",
    targetBusinesses: ["خدمات منزلية", "متاجر صغيرة وتجزئة", "تعليم وتدريب"],
    localSeoActions: [
      "صفحة منطقة واحدة تخدم الأحياء الثلاثة بدل ثلاث صفحات متشابهة",
      "تحويل المسار إلى واتساب مباشرة مع رقم واحد موحّد",
      "محتوى يجيب على سؤال السعر ومدة الوصول",
    ],
    localKeywords: ["خدمات منزلية شمال الرياض", "متجر الياسمين", "صيانة النرجس"],
  },
  {
    id: "zone-sahafa-rabwa",
    districtTitle: "الصحافة والربوة والقدس",
    englishTag: "Al Sahafah, Al Rabwah & Al Quds",
    commercialCharacter:
      "أحياء عائلية فيها عيادات ومدارس وخدمات تعليمية، والبحث يقترن بالحي والمواصلات وأوقات الدوام.",
    targetBusinesses: ["عيادات", "مدارس ومراكز تعليمية", "خدمات أسرية"],
    localSeoActions: [
      "صفحات للخدمات الموسمية مثل التسجيل والاختبارات",
      "بيانات منظمة للمواعيد وساعات العمل",
      "محتوى يوضح الوصول والمواقف لمن يزور أول مرة",
    ],
    localKeywords: ["مدرسة بالصحافة", "عيادة الربوة", "مركز تعليمي القدس"],
  },
  {
    id: "zone-diriyah",
    districtTitle: "الدرعية",
    englishTag: "Diriyah",
    commercialCharacter:
      "مشاريع ثقافية وسكنية جديدة، ومقاولون ومطورون يبحثون عن مورّدين ومنفذين، والبحث فيها مؤسسي أكثر منه استهلاكي.",
    targetBusinesses: ["مقاولات وتشييد", "تطوير عقاري", "توريد وخدمات مشاريع"],
    localSeoActions: [
      "صفحات خدمات مقاولات بنطاق تنفيذ ومشاريع منفذة",
      "محتوى يخاطب المشتري المؤسسي بالإنجليزية والعربية",
      "بيانات Organization وService مرتبطة بالموقع",
    ],
    localKeywords: ["مقاول الدرعية", "شركة مقاولات الرياض", "توريد مشاريع الدرعية"],
  },
  {
    id: "zone-industrial",
    districtTitle: "المنطقة الصناعية الثانية وطريق الدمام",
    englishTag: "Second Industrial City & Dammam Road",
    commercialCharacter:
      "مصانع ومستودعات ونقل وتوريد. البحث مؤسسي وبالإنجليزية غالباً، ويبدأ بمواصفة أو طاقة إنتاج أو نوع خدمة لوجستية.",
    targetBusinesses: ["مصانع", "نقل ومستودعات", "توريد صناعي"],
    localSeoActions: [
      "صفحة لكل خط إنتاج بمواصفات وطاقة وحدود تسليم",
      "نسخة إنجليزية مكتوبة لا مترجمة آلياً",
      "بيانات منظمة للمنتج والخدمة، وربطها ببيانات النشاط",
    ],
    localKeywords: ["مصنع الرياض", "شركة نقل الرياض", "مورد صناعي الرياض"],
  },
  {
    id: "zone-downtown",
    districtTitle: "وسط الرياض: الديرة والبطحاء",
    englishTag: "Downtown Riyadh: Deira & Batha",
    commercialCharacter:
      "تجارة جملة وتجزئة قديمة، تنتقل تدريجياً إلى البيع الإلكتروني، والمنافسة فيها على السعر والتوفر.",
    targetBusinesses: ["جملة وتجزئة", "متاجر تقليدية تنتقل للبيع الإلكتروني"],
    localSeoActions: [
      "بناء متجر أو صفحات منتجات بدل الاعتماد على واتساب فقط",
      "بيانات منتج بالريال مع التوفر وسياسة الشحن",
      "محتوى يوضح الحد الأدنى للطلب ومناطق التوصيل",
    ],
    localKeywords: ["جملة الرياض", "البطحاء تجارة", "متجر جملة أونلاين"],
  },
  {
    id: "zone-kafd",
    districtTitle: "KAFD وطريق الملك فهد",
    englishTag: "KAFD & King Fahd Road",
    commercialCharacter:
      "مقرات شركات وخدمات أعمال، والبحث مؤسسي متخصص ويقارن بين مزودين لا بين عروض.",
    targetBusinesses: ["شركات وخدمات أعمال", "استشارات", "تقنية وبرمجيات"],
    localSeoActions: [
      "صفحات حلول لا صفحات خدمات عامة",
      "دراسات حالة بلا أرقام غير موثقة",
      "نسخة إنجليزية بمستوى النسخة العربية",
    ],
    localKeywords: ["شركة استشارات الرياض", "حلول تقنية KAFD", "خدمات أعمال الرياض"],
  },
];
];

const ECOMMERCE_SEO_PLATFORMS_RIYADH: EcommerceSeoPlatform[] = [
  {
    id: "ryd-ecom-salla",
    platformName: "سيو متاجر سلة بالرياض (Salla SEO)",
    marketShareTag: "المنصة رقم #1 لتجار الرياض والمملكة",
    title: "مضاعفة الطلبات العضوية لمتاجر سلة في الرياض بدون إعلانات",
    painPointSolved:
      "ارتفاع تكلفة النقرة في إعلانات سناب شات وتيك توك بالرياض يلتهم هامش ربح المتاجر، بينما تظل منتجاتها وتصنيفاتها غائبة عن الصفحة الأولى في قوقل.",
    technicalSolutions: [
      "ضبط إعدادات السيو المتقدمة في سلة، ملف robots.txt، وربط Google Search Console و GA4",
      "إعادة كتابة عناوين وأوصاف الأقسام والمنتجات بالكلمات الشرائية الأكثر بحثاً في الرياض والسعودية",
      "تخصيص تصميم متجر سلة بأكواد CSS لرفع سرعة التصفح ومعدل الإضافة للسلة على الجوال",
      "بناء مدونة متجر شرائية تجلب الباحثين عن المنتجات والهدايا وتحولهم مباشرة لإتمام الطلب",
    ],
    expectedGrowth: "زيادة تدريجية في الزيارات والمبيعات غير الإعلانية تُقاس كل شهر",
    whatsappMsg: "مرحباً Unique، أمتلك متجر سلة في الرياض وأرغب في تحسين السيو ومضاعفة المبيعات من قوقل.",
  },
  {
    id: "ryd-ecom-zid",
    platformName: "سيو متاجر زد بالرياض (Zid SEO)",
    marketShareTag: "نمو متسارع لقطاع التجزئة السعودي",
    title: "تحسين ظهور متاجر زد في نتائج البحث الشرائي في العاصمة الرياض",
    painPointSolved:
      "عدم تنظيم شجرة التصنيفات وغياب النصوص الدلالية في صفحات الأقسام يمنع متاجر زد من اقتناص الكلمات التجارية الكبرى.",
    technicalSolutions: [
      "هندسة شجرة تصنيفات وأقسام فرعية ذكية تغطي كافة كلمات البحث الشرائي في الرياض والمملكة",
      "ضغط صور المنتجات والبنرات لتحقيق سرعة فتح لحظية على شبكات الجوال",
      "إضافة أوصاف دلالية غنية بالكلمات المفتاحية في صفحات التصنيفات لرفع سلطتها لدى جوجل",
      "تفعيل Product Schema بالريال السعودي وبناء روابط خلفية قوية للأقسام الأعلى ربحية",
    ],
    expectedGrowth: "تحسن مستدام في الظهور وخفض تدريجي في تكلفة الاستحواذ على العميل",
    whatsappMsg: "مرحباً Unique، أمتلك متجر زد في الرياض وأرغب في خطة سيو متكاملة.",
  },
  {
    id: "ryd-ecom-shopify-woo",
    platformName: "سيو شوبيفاي وووكومرس وإيزي أوردر",
    marketShareTag: "للبراندات الكبرى والمتاجر المخصصة",
    title: "هندسة سيو احترافية لمتاجر Shopify و WooCommerce في الرياض",
    painPointSolved:
      "تكرار روابط المنتجات داخل المجموعات في شوبيفاي وثقل إضافات ووكومرس يضعفان مؤشرات Core Web Vitals ويؤخران الأرشفة.",
    technicalSolutions: [
      "إصلاح الروابط القانونية (Canonicals) في شوبيفاي لمنع تكرار الصفحات وهدر ميزانية الزحف",
      "تسريع الكود البرمجي لتحقيق 95+ على PageSpeed وتفعيل نجوم التقييم والأسعار بالريال في قوقل",
      "تهيئة المتجر باللغتين العربية والإنجليزية لمخاطبة كافة الشرائح والمقيمين في الرياض",
      "تحسين تجربة الدفع والشراء عبر تابي وتمارا و Apple Pay لرفع معدل التحويل (CRO)",
    ],
    expectedGrowth: "سيطرة كاملة على كلمات البراند والمنتجات في قوقل الرياض والسعودية",
    whatsappMsg: "مرحباً Unique، أمتلك متجر شوبيفاي / ووكومرس في الرياض وأريد تطوير السيو والمبيعات.",
  },
];

const GSC_DOCUMENTED_RESULTS_RIYADH: GscCaseStudy[] = [
  {
    id: "ryd-gsc-1",
    sector: "مجمع عيادات أسنان وجلدية وتجميل",
    districtInRiyadh: "شمال الرياض - حي الملقا والعليا",
    platform: "WordPress & Elementor Pro",
    projectTitle: "القفز من الصفحة الخامسة إلى النتيجة #1 بالرياض وزيادة حجوزات المرضى +320%",
    timeframe: "خلال 90 يوماً",
    clicksBefore: "1,650 نقرة/شهر",
    clicksAfter: "38,400 نقرة/شهر",
    impressionsAfter: "495,000+ ظهور لباحثين في الرياض",
    revenueGrowth: "+320% نمو في حجوزات العيادة الشهرية عبر واتساب",
    topKeywordsRanked: ["أفضل عيادة أسنان في الرياض", "ابتسامة هوليوود شمال الرياض", "عيادة تجميل وليزر الملقا"],
    summary:
      "تطوير صفحات متخصصة لكل إجراء طبي وطبيب وفق معايير جوجل الطبية E-E-A-T وتطوير ملف خرائط قوقل للسيطرة على الـ Local 3-Pack في شمال ووسط الرياض.",
  },
  {
    id: "ryd-gsc-2",
    sector: "شركة تطوير عقاري ومقاولات وهناجر ومظلات",
    districtInRiyadh: "الرياض - السلي والملقا",
    platform: "Next.js 16 + Sanity CMS",
    projectTitle: "تصدر أكثر من 70 كلمة عقارية وإنشائية عالية القيمة في سوق الرياض",
    timeframe: "خلال 75 يوماً",
    clicksBefore: "740 نقرة/شهر",
    clicksAfter: "31,200 نقرة/شهر",
    impressionsAfter: "380,000+ ظهور لعملاء ومستثمرين بالرياض",
    revenueGrowth: "+440% زيادة في اتصالات وطلبات عروض الأسعار (RFQ)",
    topKeywordsRanked: ["مقاول هناجر ومستودعات الرياض", "تركيب ساندوتش بانل الرياض", "شركة تطوير عقاري شمال الرياض"],
    summary:
      "بناء صفحات خدمات ومشاريع فائقة السرعة (99/100 PageSpeed) مع معارض أعمال مضغوطة وتطبيق LocalBusiness & Service Schema مخصصة للرياض.",
  },
  {
    id: "ryd-gsc-3",
    sector: "متجر عود وبخور وعطور فاخرة",
    districtInRiyadh: "الرياض (توصيل فوري ولكافة المملكة)",
    platform: "متجر سلة (Salla)",
    projectTitle: "الوصول إلى 46,500+ نقرة شرائية شهرياً من قوقل وخفض ميزانية الإعلانات 60%",
    timeframe: "خلال 4 أشهر",
    clicksBefore: "1,400 نقرة/شهر",
    clicksAfter: "46,500 نقرة/شهر",
    impressionsAfter: "560,000+ ظهور تجاري في قوقل السعودية",
    revenueGrowth: "+375% نمو في المبيعات العضوية الصافية بالريال",
    topKeywordsRanked: ["أفضل متجر عود في الرياض", "بخور ملكي فاخر السعودية", "عطور نيش فخمة بالرياض"],
    summary:
      "إعادة هيكلة 22 قسماً و 210 منتجات على سلة، تفعيل Product Schema بالريال السعودي، وبناء عناقيد محتوى وروابط خلفية آمنة عالية السلطة.",
  },
];

const SEO_VS_ADS_COMPARISON_RIYADH: SeoVsAdsRow[] = [
  {
    criterion: "استمرارية العملاء والمبيعات في الرياض",
    uniqueSeo: "أصل رقمي مملوك لك يجلب عملاء ومبيعات مجانية 24/7 لسنوات متواصلة",
    paidAds: "تتوقف المبيعات والاتصالات فوراً في اللحظة التي يتوقف فيها شحن الميزانية",
    traditionalOrCheapSeo: "وعود شكلية بدون خطة تقنية أو ارتفاع مؤقت يعقبه عقاب من جوجل",
  },
  {
    criterion: "التكلفة والعائد المالي (ROI)",
    uniqueSeo: "لا تدفع مقابل كل نقرة؛ تكلفة العميل تنخفض شهرياً وعائدك الصافي يتضاعف",
    paidAds: "أعلى أسعار نقرات (CPC) في المملكة بسبب شراسة المزايدة في سوق الرياض",
    traditionalOrCheapSeo: "إهدار للمال في مقالات منسوخة وباك لينك سبام يضر بسمعة الدومين",
  },
  {
    criterion: "ثقة العميل وصانع القرار في العاصمة",
    uniqueSeo: "تصدر النتائج العضوية الأولى وخرائط قوقل يمنحك ثقة تفوق الإعلان بـ 4 أضعاف",
    paidAds: "نسبة كبيرة من الباحثين والشركات يتجاهلون الروابط المكتوب عليها (إعلان)",
    traditionalOrCheapSeo: "مواقع بطيئة وأخطاء أرشفة تنفّر العميل السعودي الاحترافي",
  },
  {
    criterion: "الهندسة التقنية والظهور في الذكاء الاصطناعي",
    uniqueSeo: "تطوير سرعة 99/100، إصلاح الـ Canonical، وتصدر إجابات ChatGPT و AI Overviews",
    paidAds: "لا يصلح أي عيب تقني في موقعك ولا يبني لك حضوراً في محركات الذكاء الاصطناعي",
    traditionalOrCheapSeo: "غياب تام للخبرة البرمجية في Next.js و WordPress وسلة وزد وتقنيات GEO",
  },
];

const RIYADH_6_SECTORS: RiyadhSectorItem[] = [
  {
    id: "rsec-clinics",
    sectorName: "العيادات الطبية، الأسنان، التجميل، والجلدية بالرياض",
    projectsCount: "+80 عيادة ومجمع",
    avgGrowth: "+320% حجوزات مواعيد",
    description: "تصدر بحث المرضى في الملقا، العليا، الياسمين، والتحلية عن إجراءات الأسنان، الليزر، والجلدية.",
    keySeoFocus: ["صفحات الأطباء والخدمات", "خرائط قوقل الرياض", "معايير E-E-A-T الطبية"],
    whatsappMsg: "مرحباً Unique، أرغب في خطة سيو لعيادة / مركز طبي في الرياض.",
  },
  {
    id: "rsec-realestate-contracting",
    sectorName: "العقارات، المقاولات، الهناجر، الساندوتش بانل، والمظلات",
    projectsCount: "+90 شركة ومطور",
    avgGrowth: "+440% اتصالات وعروض أسعار",
    description: "السيطرة على كلمات الشقق والفلل في شمال الرياض، وكلمات المقاولات والمستودعات بالصناعية والسلي.",
    keySeoFocus: ["صفحات أحياء الرياض", "معارض مشاريع سريعة", "كلمات B2B والمناقصات"],
    whatsappMsg: "مرحباً Unique، أرغب في خطة سيو لشركة عقارات / مقاولات في الرياض.",
  },
  {
    id: "rsec-ecommerce",
    sectorName: "المتاجر الإلكترونية في الرياض (سلة، زد، شوبيفاي)",
    projectsCount: "+120 متجر وبراند",
    avgGrowth: "+375% مبيعات عضوية",
    description: "مضاعفة الطلبات اليومية من قوقل للعطور، العود، العبايات، الأثاث، القهوة المختصة، والإلكترونيات.",
    keySeoFocus: ["Product Schema بالريال", "هيكلة التصنيفات", "معالجة تكرار الفلاتر"],
    whatsappMsg: "مرحباً Unique، أرغب في خطة سيو لمتجر إلكتروني في الرياض.",
  },
  {
    id: "rsec-factories-b2b",
    sectorName: "المصانع، التوريدات الصناعية، والشركات اللوجستية بالرياض",
    projectsCount: "+55 مصنع وشركة",
    avgGrowth: "+310% عقود B2B",
    description: "استقطاب مديري المشتريات والشركات الباحثين عن مصانع وموردين في المدينة الصناعية الثانية والثالثة.",
    keySeoFocus: ["كتالوجات فنية B2B", "نماذج RFQ سريعة", "سلطة دومين عالية"],
    whatsappMsg: "مرحباً Unique، أرغب في خطة سيو لمصنع / شركة توريدات B2B في الرياض.",
  },
  {
    id: "rsec-law-finance",
    sectorName: "مكاتب المحاماة، الاستشارات المالية، وتأسيس الشركات",
    projectsCount: "+50 مكتب وشركة",
    avgGrowth: "+285% استشارات وعقود",
    description: "بناء مرجعية قانونية واستشارية تتصدر بحث المستثمرين والشركات في العليا ومركز الملك عبدالله المالي KAFD.",
    keySeoFocus: ["محتوى قانوني ومالي موثوق", "عناقيد موضوعية", "استهداف المستثمرين"],
    whatsappMsg: "مرحباً Unique، أرغب في خطة سيو لمكتب محاماة / استشارات في الرياض.",
  },
  {
    id: "rsec-hospitality-events",
    sectorName: "المطاعم، الكافيهات، الفنادق، وتنظيم الفعاليات بالرياض",
    projectsCount: "+65 علامة وجهة",
    avgGrowth: "+340% حجوزات وزيارات",
    description: "تصدر خرائط قوقل وبحث الفعاليات والضيافة والسياحة في مواسم الرياض والدرعية وشمال الرياض.",
    keySeoFocus: ["خرائط قوقل للفروع", "سيو متعدد اللغات", "سرعة جوال 99/100"],
    whatsappMsg: "مرحباً Unique، أرغب في خطة سيو لمطعم / كافيه / شركة فعاليات في الرياض.",
  },
];

const UNIQUE_4_SEO_TABLES_RIYADH: SeoAuditTableGroup[] = [
  {
    id: "ryd-table-audit",
    tableTitle: "1. فحص وتدقيق الموقع الشامل (Riyadh SEO Audit)",
    tableBadge: "المرحلة التأسيسية",
    items: [
      "إجراء تدقيق هندسي شامل لأداء الموقع عبر Screaming Frog قبل بدء استراتيجية السيو بالرياض",
      "تحليل ظهور الموقع الحالي في نتائج بحث قوقل السعودية (SERP) وخرائط جوجل الرياض",
      "دراسة وتحليل أقوى 10 منافسين متصدرين في الرياض في نفس قطاعك التجاري أو الصناعي",
      "تحليل أداء الصفحات الحالية وتحديد فرص التحسين السريع (Quick Wins) لرفع الترتيب",
      "البحث عن الكلمات المفتاحية الرئيسية والفرعية والمحلية لأحياء الرياض (الملقا، العليا، السلي...)",
      "اكتشاف الصفحات والمحتوى المكرر وأخطاء الـ Canonical ومعالجة المشكلات المرتبطة بها جذرياً",
      "تحليل ملف الروابط الخلفية (Backlink Profile) واكتشاف الروابط الضارة والتنصل منها",
      "فحص مؤشرات Core Web Vitals على الجوال وتصفير أسباب بطء التحميل وحمولات الشبكة",
    ],
  },
  {
    id: "ryd-table-onpage-technical",
    tableTitle: "2. تحسين الموقع داخلياً وتقنياً (On-Page & Technical SEO)",
    tableBadge: "هندسة الصفحات والكود",
    items: [
      "مراجعة وإعادة هيكلة العناوين الرئيسية والترويسات الفرعية (H1, H2, H3) وفق نية البحث في الرياض",
      "كتابة وتحسين Meta Title و Meta Description بمحفزات نقر ترفع نسبة الـ CTR في قوقل",
      "ضغط الصور بصيغ WebP/AVIF الحديثة وإضافة النصوص البديلة الوصفية (Alt Text)",
      "تحسين وتطوير المحتوى البيعي لصفحات الخدمات وأقسام ومنتجات متاجر سلة وزد وشوبيفاي",
      "تحسين بنية عناوين الروابط الدائمة (Permalinks / URLs) ومعالجة أخطاء 404 والتحويلات 301",
      "إنشاء وتحديث ملف Robots.txt وخريطة الموقع الذكية (Dynamic XML Sitemap)",
      "تطوير استراتيجية الربط الداخلي العنقودية (Internal Linking Silos) لتمرير القوة لصفحات البيع",
      "ربط وتهيئة Google Search Console و GA4 وتفعيل البيانات المنظمة Schema.org JSON-LD",
    ],
  },
  {
    id: "ryd-table-offpage-local",
    tableTitle: "3. تحسين الظهور الخارجي والمحلي (Off-Page & Riyadh Local SEO)",
    tableBadge: "السلطة والخرائط",
    items: [
      "إنشاء وتوثيق وتحسين ملف النشاط التجاري على Google Business Profile لتصدر خرائط قوقل الرياض",
      "توحيد بيانات النشاط التجاري (الاسم، العنوان بالرياض، أرقام التواصل) في الأدلة التجارية السعودية",
      "نشر مقالات استضافية (Guest Posts) بروابط Dofollow طبيعية في مواقع وصحف سعودية وعربية موثوقة",
      "تحسين جودة وتنوع النصوص الرابطة (Anchor Text Profile) لتقليل مخاطر تحديثات جوجل",
      "تهيئة المحتوى والكيانات الرقمية للظهور في إجابات الذكاء الاصطناعي (ChatGPT & Google AI Overviews)",
      "استراتيجية احترافية لزيادة التقييمات الإيجابية على خرائط جوجل في أحياء الرياض",
    ],
  },
  {
    id: "ryd-table-reporting",
    tableTitle: "4. التقارير الشفافة والمتابعة الشهرية المستمرة",
    tableBadge: "شفافية مطلقة بالأرقام",
    items: [
      "تقرير شهري مفصل لأداء الموقع في محركات البحث مستخرج مباشرة من Google Search Console",
      "تقرير تطور ترتيب وظهور الكلمات المفتاحية المستهدفة في الرياض والمملكة العربية السعودية",
      "تحليل نمو الزيارات العضوية، الاتصالات الهاتفية، نقرات الواتساب، ومبيعات المتجر الإلكتروني",
      "تقرير كامل بأعمال On-Page و Technical SEO والمحتوى المنشور والروابط المكتسبة خلال الشهر",
      "تحديد أهم فرص التوسع والخطوات الاستراتيجية المقترحة للشهر التالي للحفاظ على التحسن",
    ],
  },
];

const UNIQUE_PORTFOLIO_PROJECTS: { name: string; category: string }[] = [
  { name: "بوابة الرياض للدليل والخدمات", category: "دليل وخدمات محلية - الرياض" },
  { name: "مؤسسة المملكة للمقاولات والخدمات", category: "شركات ومؤسسات - السعودية" },
  { name: "البدر للعقارات والاستثمار", category: "عقارات وتطوير" },
  { name: "تعقيم للتنظيف والخدمات", category: "خدمات وصيانة" },
  { name: "ذا لايت هاوس (الغوص والسياحة)", category: "سياحة وحجوزات دولية (7 لغات)" },
  { name: "موقع رنين التجاري", category: "متجر إلكتروني متكامل" },
  { name: "لمسات للتصميم والوكالات", category: "تصميم وهوية رقمية" },
  { name: "منصة قرآني للتعليم", category: "منصة تعليمية" },
];

const NINETY_DAY_ROADMAP_RIYADH: NinetyDayPhase[] = [
  {
    phaseNum: "01",
    timeframe: "الأسبوع 1 - 2",
    title: "تحليل Search Console والإصلاح التقني الشامل",
    description:
      "نفحص موقعك بالكامل عبر Screaming Frog، نصلح أخطاء الأرشفة والـ Canonical، ونرفع سرعة الموقع على الجوال إلى 99/100.",
    tasks: ["فحص تقني شامل", "ضبط Canonical & Sitemap", "تحسين Core Web Vitals", "تركيب Schema الرياض"],
    milestoneOutput: "موقع سليم برمجياً 100% وجاهز للأرشفة الفورية في قوقل الرياض",
  },
  {
    phaseNum: "02",
    timeframe: "الأسبوع 2 - 3",
    title: "دراسة منافسي الرياض وخريطة الكلمات المفتاحية",
    description:
      "نحلل أقوى المنافسين في الرياض ونستخرج الكلمات الشرائية والخدمية و B2B الأعلى عائداً، ونوزعها بدقة على صفحات موقعك.",
    tasks: ["بحث كلمات الرياض وأحيائها", "تحليل فجوة المنافسين", "هيكلة شجرة الصفحات", "منع التنافس الداخلي"],
    milestoneOutput: "خطة كلمات مفتاحية وهيكلة صفحات معتمدة وموجهة نحو البيع",
  },
  {
    phaseNum: "03",
    timeframe: "الأسبوع 4 - 6",
    title: "إعادة بناء صفحات الخدمات والسيو الداخلي (On-Page & CTR)",
    description:
      "نطور عناوين الميتا لرفع نسبة النقر (CTR)، ونعيد صياغة صفحات الخدمات والمنتجات والربط الداخلي وأزرار التحويل للواتساب.",
    tasks: ["عناوين ترفع الـ CTR", "تطوير صفحات الخدمات", "بناء الربط الداخلي", "تحسين الصور WebP"],
    milestoneOutput: "ارتفاع واضح في مرات الظهور والترتيب الأولي للكلمات في الرياض",
  },
  {
    phaseNum: "04",
    timeframe: "الأسبوع 6 - 10",
    title: "السيو المحلي لخرائط الرياض وتصدر الذكاء الاصطناعي (AI SEO)",
    description:
      "نطور ملف Google Business Profile لتصدر خرائط الرياض، وننشر عناقيد محتوى متخصصة ونهيئ الظهور في ChatGPT و AI Overviews.",
    tasks: ["تصدر خرائط قوقل الرياض", "محتوى العناقيد الموضوعية", "تهيئة AI Search (GEO)", "إدارة التقييمات"],
    milestoneOutput: "دخول الكلمات الرئيسية للصفحة الأولى وتدفق الاتصالات والطلبات",
  },
  {
    phaseNum: "05",
    timeframe: "الأسبوع 8 - 12+",
    title: "بناء الروابط الموثوقة وتثبيت التحسن (White-Hat Authority)",
    description:
      "نعزز سلطة موقعك بروابط خلفية آمنة (Dofollow Guest Posts) من مواقع سعودية وعربية موثوقة مع تقارير شهرية شفافة.",
    tasks: ["روابط Guest Posts قوية", "متابعة أسبوعية في GSC", "رفع معدل التحويل CRO", "تقارير أداء ومبيعات"],
    milestoneOutput: "تحسن مستمر في ترتيب الكلمات بجوجل الرياض ونمو في العملاء العضويين",
  },
];

const RIYADH_SEO_PACKAGES_SAR: RiyadhSeoPackageSAR[] = [
  {
    id: "ryd-pkg-starter",
    packageName: "باقة الرياض المحلية والانطلاق (Riyadh Local & Starter SEO)",
    badgeText: "مثالية للعيادات، المكاتب، والشركات الخدمية في الرياض",
    priceSAR: "$250",
    billingCycle: "دولار / شهرياً (بدون عقود إلزامية طويلة)",
    idealFor: "الشركات الخدمية، العيادات، مكاتب المحاماة، والمطاعم المستهدفة لمدينة الرياض",
    isPopular: false,
    keywordsCount: "استهداف حتى 20 كلمة مفتاحية محلية وشرائية في الرياض",
    includedServices: [
      "فحص وإصلاح كامل لأخطاء السيو التقني والأرشفة في Google Search Console",
      "تحسين سرعة الموقع ومؤشرات Core Web Vitals على الجوال",
      "تحسين السيو الداخلي (On-Page SEO) لعدد 10 صفحات رئيسية وخدمية",
      "إعداد وتطوير ملف خرائط قوقل (Google Business Profile) لتصدر البحث المحلي في الرياض",
      "كتابة 6 مقالات أو صفحات هبوط محلية شهرياً متوافقة مع نية البحث في الرياض",
      "بناء روابط خلفية آمنة وعالية الجودة (White-Hat Backlinks) لرفع سلطة الموقع",
    ],
    technicalAndContentFeatures: [
      "ضبط كامل للـ Meta Titles, Descriptions, Dynamic Canonicals & Riyadh Local Schema",
      "بناء خطة الربط الداخلي وتحسين الصور بصيغ WebP السريعة",
    ],
    reportingAndSupport: "تقرير أداء شهري مفصل من Google Search Console + دعم مباشر عبر واتساب",
    whatsappMsg: "مرحباً شركة Unique، أرغب في الاشتراك في (باقة الرياض المحلية والانطلاق للسيو - $250 شهرياً).",
  },
  {
    id: "ryd-pkg-pro",
    packageName: "باقة السيطرة في الرياض والمتاجر (Riyadh Pro & E-Commerce SEO)",
    badgeText: "الأكثر طلباً للشركات التنافسية والمصانع ومتاجر سلة وزد وشوبيفاي بالرياض",
    priceSAR: "$450",
    billingCycle: "دولار / شهرياً (خطة شاملة لتصدر الرياض والمملكة)",
    idealFor: "المتاجر الإلكترونية (سلة، زد، شوبيفاي)، شركات المقاولات والعقارات والمصانع، والمجمعات الطبية بالرياض",
    isPopular: true,
    keywordsCount: "استهداف حتى 45 كلمة مفتاحية تنافسية وشرائية في الرياض والسعودية",
    includedServices: [
      "كل مزايا باقة الانطلاق + فحص هندسي متعمق عبر Screaming Frog وإصلاح كافة الثغرات البرمجية",
      "تهيئة شاملة لسيو المتاجر والمواقع (الأقسام، الفلاتر، Product Schema، وتحسين 30+ صفحة/منتج شهرياً)",
      "خطة بناء سلطة موضوعية مع كتابة 12 مقالاً أو صفحة بيعية متخصصة شهرياً",
      "استهداف شامل لمحاور الرياض (شمال الرياض، العليا، الدرعية، الصناعية) وتصدر الخرائط (Local 3-Pack)",
      "حملة بناء باك لينك وجيست بوست قوية وآمنة 100% من مواقع سعودية وعربية موثوقة",
      "تهيئة الموقع للظهور في إجابات الذكاء الاصطناعي (Google AI Overviews & ChatGPT Search)",
    ],
    technicalAndContentFeatures: [
      "تحسين معدل التحويل (CRO) ومسارات الشراء والتواصل عبر واتساب لمضاعفة المبيعات",
      "تحليل شهري لتحركات المنافسين في الرياض واقتناص الفرص البحثية الجديدة",
    ],
    reportingAndSupport: "تقارير أداء نصف شهرية وشهرية موثقة من GSC & GA4 + مدير مشروع مخصص على واتساب",
    whatsappMsg: "مرحباً شركة Unique، أرغب في الاشتراك في (باقة السيطرة في الرياض والمتاجر للسيو - $450 شهرياً).",
  },
  {
    id: "ryd-pkg-enterprise",
    packageName: "باقة الهيمنة والمؤسسات الكبرى (Enterprise & National KSA)",
    badgeText: "للمتاجر الضخمة، المطورين العقاريين، المصانع، والشركات متعددة الفروع",
    priceSAR: "$850",
    billingCycle: "دولار / شهرياً (حلول مخصصة للعلامات الرائدة)",
    idealFor: "المتاجر الكبرى، شركات التطوير العقاري والصناعي، والمؤسسات التي تستهدف الرياض وكافة مناطق المملكة",
    isPopular: false,
    keywordsCount: "استهداف مفتوح (80+ كلمة مفتاحية وعناقيد بحثية كاملة)",
    includedServices: [
      "إدارة سيو تقني وهندسي مستمر للمنصات الكبيرة (Next.js, WordPress, Shopify Plus, Salla/Zid)",
      "تحسين شامل ومستمر لمئات المنتجات والتصنيفات وصفحات الفروع والمدن في الرياض والمملكة",
      "إنتاج 20+ قطعة محتوى بيعي وموسوعي شهرياً باللغتين العربية والإنجليزية",
      "حملة علاقات عامة رقمية (Digital PR) وبناء روابط مرجعية عالية السلطة",
      "تطوير برمجي مستمر لسرعة الموقع، البنية التحتية، ومعدلات التحويل البيعية (CRO)",
      "تهيئة السيو الدولي ومتعدد اللغات للشركات المستهدفة للسعودية والخليج والمستثمرين الأجانب",
    ],
    technicalAndContentFeatures: [
      "أولوية قصوى في التنفيذ والتطوير البرمجي مع فريق هندسي وتسويقي متكامل",
      "لوحة تحكم وتقارير لحظية لمتابعة نمو الزيارات، الترتيب، والعائد على الاستثمار (ROI)",
    ],
    reportingAndSupport: "اجتماعات وتقارير أسبوعية مباشرة + دعم فني واستشاري VIP على مدار الساعة",
    whatsappMsg: "مرحباً شركة Unique، أرغب في الاستفسار عن (باقة الهيمنة والمؤسسات الكبرى للسيو في الرياض - $850 شهرياً).",
  },
];

const RIYADH_CHATGPT_QUESTIONS: ChatGptClientQuestion[] = [
  {
    tag: "الظهور في ChatGPT و AI Overviews بالرياض",
    q: "كيف تعملون على ظهور شركتي أو متجري بالرياض في إجابات ChatGPT وملخصات جوجل بالذكاء الاصطناعي؟",
    a: "تعتمد محركات الذكاء الاصطناعي التوليدي (ChatGPT Search و Google AI Overviews) على استخلاص توصياتها من المواقع التي تمتلك سلطة موضوعية حقيقية، وإجابات مباشرة واضحة، وبيانات منظمة (Schema.org JSON-LD)، وسمعة رقمية موثقة. نحن في Unique نطبق هندسة GEO & AEO ليقرأ الذكاء الاصطناعي تخصص شركتك في الرياض ويرشحك للعميل مباشرة.",
  },
  {
    tag: "شدة المنافسة في العاصمة الرياض",
    q: "المنافسة في الرياض شرسة جداً؛ كيف تتفوقون على الشركات والمواقع القديمة المتصدرة؟",
    a: "أغلب المواقع القديمة المتصدرة في الرياض تعاني من بطء شديد على الجوال، ومحتوى تقليدي متقادم، وغياب تام لتهيئة AI Search أو تقسيم أحياء الرياض. نحن نستغل هذه الثغرات عبر الجمع بين سرعة برمجية فائقة (99/100)، محتوى بيعي أعمق وأحدث، وسيو محلي دقيق لأحياء الرياض مع روابط White-Hat عالية الجودة.",
  },
  {
    tag: "الميزة الهندسية لوكالة Unique",
    q: "ما الذي يميز وكالة Unique عن باقي شركات ومؤسسات السيو في الرياض؟",
    a: "نحن لا نرسل لك مجرد ملف PDF بملاحظات تقنية ونتركك تبحث عن مبرمج لتنفيذها؛ بل نمتلك فريق تطوير برمجيات متكامل (Next.js, WordPress, Shopify, Salla, Zid) ينفذ كافة التعديلات التقنية والسرعة والـ Schema بأيديه، ويربط كل ذلك بتقارير شفافة 100% من Google Search Console.",
  },
  {
    tag: "سيو الشركات والمصانع B2B في الرياض",
    q: "هل السيو فعال للمصانع وشركات المقاولات وقطاع الأعمال B2B في الرياض؟",
    a: "بكل تأكيد! بل يُعد السيو من أقوى القنوات لجلب عقود الشركات والمناقصات في الرياض؛ لأن مديري المشتريات والمهندسين يبحثون مباشرة في جوجل عن الموردين والمصانع والمقاولين المعتمدين، وظهورك أمامهم وقت البحث يختصر أشهر من التسويق الميداني التقليدي.",
  },
];

const RIYADH_SEO_FAQS: RiyadhSeoFaq[] = [
  {
    id: "faq-remote",
    category: "طريقة العمل",
    question: "هل تعملون مع نشاط في الرياض عن بعد؟",
    answer:
      "نعم. التنفيذ تقني ومحتوى، ويحتاج منك وصولاً إلى الموقع وSearch Console وملف النشاط. الزيارة ليست شرطاً، والاجتماعات تُدار عن بعد.",
  },
  {
    id: "faq-time",
    category: "المدة",
    question: "كم يستغرق ظهور النتيجة؟",
    answer:
      "الفهرسة تبدأ في الأسابيع الأولى بعد الإصلاحات. الترتيب على كلمات فيها منافسة يحتاج أشهراً، ويعتمد على حالة الموقع قبل البدء وعلى المنافسين في نفس الحي أو القطاع.",
  },
  {
    id: "faq-guarantee",
    category: "الضمان",
    question: "هل تضمنون الترتيب الأول؟",
    answer:
      "لا، ولا يضمنه أحد. ما نضمنه أن نعمل على ما يؤثر فعلاً، وأن نقول بصراحة إن كانت كلمة ما خارج متناول الموقع في وضعه الحالي.",
  },
  {
    id: "faq-districts",
    category: "الأحياء",
    question: "نشاطي يخدم الرياض كلها، هل أحتاج صفحات أحياء؟",
    answer:
      "تحتاجها إذا كان عميلك يبحث بالحي. ابدأ بثلاث مناطق تخدمها فعلاً، وقس الأثر قبل التوسع، ولا تنشر صفحة لحي لا تخدمه.",
  },
  {
    id: "faq-ads",
    category: "الفرق عن الإعلان",
    question: "ما الفرق بين السيو والإعلان؟",
    answer:
      "الإعلان يشتري الظهور ويقف عند التوقف عن الدفع. السيو يبني صفحة تظهر بمرور الوقت وتبقى.",
  },
  {
    id: "faq-content",
    category: "المحتوى",
    question: "هل تكتبون المحتوى أم نكتبه؟",
    answer:
      "نكتبه. المحتوى الذي يبيع يحتاج معرفة بالخدمة وبسؤال العميل، ونجمعها منك في جلسة واحدة ثم نكتب ونراجع معك.",
  },
  {
    id: "faq-need",
    category: "البدء",
    question: "ما الذي تحتاجه مني للبدء؟",
    answer:
      "وصول إلى الموقع وSearch Console وملف النشاط، وقائمة الخدمات التي تبيعها فعلاً، والمناطق التي تخدمها.",
  },
  {
    id: "faq-existing",
    category: "نوع الموقع",
    question: "هل تعملون على موقع موجود أم موقع جديد؟",
    answer:
      "الاثنان. الموقع القائم يبدأ بفحص وإصلاح، والجديد يبدأ ببنية صحيحة من أول صفحة.",
  },
  {
    id: "faq-nothing",
    category: "عند التعثر",
    question: "ماذا يحدث إن لم يتحرك شيء؟",
    answer:
      "نقولها في التقرير الشهري، ونوضح السبب: منافسة، أو مشكلة تقنية، أو أن الكلمة ليست كلمة شراء، ونقترح البديل.",
  },
];
];

const RIYADH_SEMANTIC_KEYWORDS: string[] = [
  "شركة سيو في الرياض",
  "أفضل شركة سيو في الرياض",
  "خبير سيو بالرياض",
  "شركة تحسين محركات البحث بالرياض",
  "سيو المتاجر الإلكترونية في الرياض",
  "سيو متاجر سلة الرياض",
  "سيو متاجر زد الرياض",
  "سيو شوبيفاي الرياض",
  "تصدر خرائط قوقل الرياض",
  "السيو المحلي في شمال الرياض والعليا",
  "شركة سيو للشركات والمصانع بالرياض",
  "تحسين الظهور في نتائج الذكاء الاصطناعي AI SEO",
  "أسعار السيو في الرياض",
  "تصدر نتائج بحث قوقل السعودية",
  "بناء باك لينك وجيست بوست سعودي",
  "السيو التقني Technical SEO الرياض",
];

// ============================================================================
// 5. JSON-LD STRUCTURED DATA SCHEMAS FOR RIYADH, SAUDI ARABIA (AR-SA)
// ============================================================================
const jsonLdSchemas = [
  {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": "https://www.uniquee-ws.com/SEOcompanyinRiyadh#agency",
    name: "Unique Digital Agency - شركة سيو في الرياض",
    alternateName: "يونيك أفضل شركة تحسين محركات البحث SEO في الرياض",
    url: "https://www.uniquee-ws.com/SEOcompanyinRiyadh",
    telephone: "+201270506511",
    description:
      "أفضل شركة سيو في الرياض متخصصة في تحسين محركات البحث SEO وتصدر قوقل ونتائج الذكاء الاصطناعي AI Search للشركات، المصانع، العيادات، العقارات، ومتاجر سلة وزد وشوبيفاي في الرياض.",
    geo: {
      "@type": "GeoCoordinates",
      latitude: 24.7136,
      longitude: 46.6753,
    },
    areaServed: [
      { "@type": "City", name: "Riyadh" },
      { "@type": "City", name: "Diriyah" },
      { "@type": "AdministrativeArea", name: "Riyadh Province" },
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
    serviceType: "خدمات تحسين محركات البحث SEO في الرياض",
    provider: {
      "@type": "Organization",
      name: "UNIQUE Digital Agency",
      url: "https://www.uniquee-ws.com",
      telephone: "+201270506511",
    },
    areaServed: {
      "@type": "City",
      name: "Riyadh",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "باقات السيو وتحسين محركات البحث في الرياض (USD)",
      itemListElement: RIYADH_SEO_PACKAGES_SAR.map((pkg) => ({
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
    mainEntity: RIYADH_SEO_FAQS.map((faq) => ({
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
        name: "شركة سيو في الرياض",
        item: "https://www.uniquee-ws.com/SEOcompanyinRiyadh",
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
        className={`inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1.5 text-xs font-bold tracking-wide text-cyan-300 shadow-[0_0_25px_rgba(59,130,246,0.15)] ${
          align === "center" ? "mx-auto" : ""
        }`}
      >
        <Sparkles className="h-3.5 w-3.5 text-amber-400" />
        <span>{badge}</span>
      </div>
      <h2 className="mt-5 text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
        {title}{" "}
        {highlightedWord && (
          <span className="bg-gradient-to-l from-blue-400 via-cyan-300 to-amber-300 bg-clip-text text-transparent">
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
// 7. MAIN PAGE COMPONENT (RIYADH SEO COMPANY LANDING PAGE)
// ============================================================================
export default function RiyadhSeoPage() {
  const mainWhatsAppLink = getWhatsAppUrl(
    "مرحباً شركة Unique، أرغب في الحصول على استشارة وفحص سيو مجاني لموقعي / متجري في الرياض."
  );

  return (
    <main
      dir="rtl"
      lang="ar"
      className="relative min-h-screen bg-[#000000] text-white selection:bg-blue-600 selection:text-white overflow-x-hidden"
    >
      {/* Structured Data JSON-LD for Google.com.sa (Riyadh Geo-Targeted) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdSchemas) }}
      />

      {/* Ambient Background Glow Effects (Blue, Cyan, Emerald, Gold - Strictly No Red) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div className="absolute -top-48 -right-48 h-[520px] w-[520px] rounded-full bg-blue-600/12 blur-[150px]" />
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
        <span className="hidden sm:inline">فحص سيو الرياض مجاناً:</span>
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
        aria-label="التنقل السريع داخل صفحة شركة سيو في الرياض"
        className="border-b border-neutral-900/90"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center gap-x-6 gap-y-2 py-3 text-xs sm:text-sm font-medium text-neutral-400">
          <a href="#riyadh-seo-services" className="hover:text-cyan-300 transition">خدمات السيو بالرياض</a>
          <a href="#riyadh-districts" className="hover:text-cyan-300 transition">أحياء ومحاور الرياض</a>
          <a href="#riyadh-ecommerce-seo" className="hover:text-cyan-300 transition">سيو متاجر سلة وزد</a>
          <a href="#riyadh-gsc-results" className="hover:text-cyan-300 transition">نتائج Search Console</a>
          <a href="#riyadh-audit-tables" className="hover:text-cyan-300 transition">جداول الفحص والمهام</a>
          <a href="#riyadh-pricing" className="hover:text-cyan-300 transition">الباقات بالدولار (USD)</a>
          <a href="#riyadh-faq" className="hover:text-cyan-300 transition">الأسئلة الشائعة</a>
        </div>
      </nav>

      {/* =====================================================================
          SECTION 2: CREATIVE RIYADH HERO SECTION WITH GSC & LOCAL MAP PACK SIMULATOR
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
              شركة سيو في الرياض
            </span>
          </nav>

          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Right Column: Primary Commercial Riyadh SEO Pitch */}
            <div className="lg:col-span-7">
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-1.5 text-xs font-bold text-amber-300">
                <Award className="h-4 w-4 text-amber-400" />
                <span>
                  شريكك في تحسين الظهور على قوقل وخرائط جوجل داخل الرياض
                </span>
              </div>

              <h1 className="mt-6 text-3xl font-black leading-[1.22] tracking-tight text-white sm:text-5xl lg:text-6xl">
                شركة سيو في الرياض{" "}
                <span className="bg-gradient-to-l from-blue-400 via-cyan-300 to-amber-300 bg-clip-text text-transparent">
                  تحسين الظهور في قوقل وخرائط جوجل داخل الرياض
                </span>
              </h1>

              <p className="mt-6 text-base leading-relaxed text-slate-300 sm:text-lg lg:text-xl">
                الرياض سوق يُبحث فيه بالحي، لا بالمدينة. عميلك في الملقا يكتب
                «مقاول قريب مني»، وفي العليا يبحث عن مكتب محاماة بالاسم، وفي
                الصناعية عن مورّد جملة. في وكالة{" "}
                <strong className="font-bold text-white">UNIQUE Digital Agency</strong>{" "}
                نعمل على أن يظهر موقعك في هذه البحوث تحديداً:{" "}
                <strong className="text-emerald-300">سيو تقني</strong> يفتح الطريق
                للزحف والأرشفة، و
                <strong className="text-cyan-300">صفحات لكل حي أو قطاع</strong> تخدمه
                فعلاً، وملف نشاط موثّق على خرائط جوجل، ومحتوى عربي يقرأه من يشتري لا
                من يبحث فقط.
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
                    تصدر خرائط قوقل (Local 3-Pack) في أحياء الرياض
                  </span>
                </div>
                <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-blue-400" />
                  <span className="text-sm font-medium text-slate-200">
                    سيو متاجر سلة وزد وشوبيفاي + سيو المصانع والشركات B2B
                  </span>
                </div>
                <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-amber-400" />
                  <span className="text-sm font-medium text-slate-200">
                    تهيئة متقدمة للظهور في إجابات ChatGPT و Google AI Overviews
                  </span>
                </div>
              </div>

              {/* Hero CTAs */}
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <a
                  href={mainWhatsAppLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 rounded-2xl bg-gradient-to-l from-blue-600 via-blue-500 to-cyan-500 px-8 py-4 text-base font-black text-white shadow-[0_0_35px_rgba(37,99,235,0.4)] transition-all hover:scale-[1.02]"
                >
                  <MessageSquare className="h-5 w-5" />
                  <span>اطلب فحص سيو مجاني لموقعك في الرياض</span>
                  <ArrowUpLeft className="h-5 w-5" />
                </a>
                <a
                  href="#riyadh-gsc-results"
                  className="inline-flex items-center justify-center gap-3 rounded-2xl border border-white/15 bg-white/5 px-7 py-4 text-base font-bold text-slate-200 backdrop-blur-md transition-all hover:border-cyan-400/50 hover:bg-white/10 hover:text-white"
                >
                  <TrendingUp className="h-5 w-5 text-cyan-400" />
                  <span>شاهد نتائج عملائنا بالرياض</span>
                </a>
              </div>
            </div>

            {/* Left Column: Creative Live Riyadh GSC & Google Maps Local Pack Simulator */}
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl border border-blue-500/35 bg-gradient-to-b from-[#0b1329]/95 to-[#040811]/95 p-6 shadow-[0_0_65px_rgba(37,99,235,0.22)] backdrop-blur-2xl sm:p-7">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-emerald-400" />
                    <span className="h-3 w-3 rounded-full bg-amber-400" />
                    <span className="h-3 w-3 rounded-full bg-cyan-400" />
                  </div>
                  <div className="flex items-center gap-2 rounded-lg bg-black/60 px-3 py-1 text-[11px] font-mono text-cyan-300 border border-blue-500/25">
                    <MapPin className="h-3.5 w-3.5 text-emerald-400" />
                    <span>Riyadh SEO & Local Pack Telemetry</span>
                  </div>
                </div>

                {/* 4 GSC Metric Boxes */}
                <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <div className="rounded-2xl border border-blue-500/30 bg-blue-600/15 p-3">
                    <p className="text-[10px] text-blue-200">نقرات الرياض</p>
                    <p className="mt-1 font-mono text-lg font-black text-white">
                      46.5K
                    </p>
                    <span className="text-[10px] font-bold text-emerald-400">
                      +375% نمو
                    </span>
                  </div>
                  <div className="rounded-2xl border border-emerald-500/30 bg-emerald-600/15 p-3">
                    <p className="text-[10px] text-emerald-200">مرات الظهور</p>
                    <p className="mt-1 font-mono text-lg font-black text-white">
                      560K
                    </p>
                    <span className="text-[10px] font-bold text-emerald-400">
                      +430% نمو
                    </span>
                  </div>
                  <div className="rounded-2xl border border-cyan-500/30 bg-cyan-600/15 p-3">
                    <p className="text-[10px] text-cyan-200">نسبة النقر CTR</p>
                    <p className="mt-1 font-mono text-lg font-black text-white">
                      9.2%
                    </p>
                    <span className="text-[10px] font-bold text-cyan-300">
                      Rich Schema
                    </span>
                  </div>
                  <div className="rounded-2xl border border-amber-500/30 bg-amber-500/15 p-3">
                    <p className="text-[10px] text-amber-200">ترتيب الرياض</p>
                    <p className="mt-1 font-mono text-lg font-black text-amber-300">
                      #1.0
                    </p>
                    <span className="text-[10px] font-bold text-amber-300">
                      مثال توضيحي
                    </span>
                  </div>
                </div>

                {/* Simulated Google Maps Riyadh Local 3-Pack */}
                <div className="mt-5 rounded-2xl border border-white/10 bg-black/60 p-4">
                  <div className="flex items-center justify-between text-xs mb-3">
                    <span className="font-bold text-cyan-300">
                      📍 نتائج خرائط قوقل الرياض (Google Maps Local Pack)
                    </span>
                    <span className="rounded bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold text-emerald-300">
                      مثال توضيحي
                    </span>
                  </div>

                  <div className="rounded-xl border border-emerald-500/30 bg-[#071520] p-3.5">
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-black text-white">
                        1. علامتك التجارية — الرياض (الملقا / طريق الملك فهد)
                      </p>
                      <span className="text-[11px] font-bold text-amber-400">
                        ★★★★★ 4.9 (490)
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] text-slate-300">
                      مفتوح الآن • يخدم كافة أحياء الرياض والمملكة • اتصال مباشر وواتساب
                    </p>
                  </div>

                  <div className="mt-2 rounded-xl border border-white/5 bg-white/[0.02] p-2.5 opacity-60">
                    <p className="text-[11px] text-slate-400">
                      2. منافس محلي تقليدي في الرياض — ★★★★☆ 4.0
                    </p>
                  </div>
                </div>

                {/* Direct Audit Strip */}
                <div className="mt-4 flex items-center justify-between rounded-2xl border border-blue-500/30 bg-blue-950/30 px-4 py-3">
                  <div>
                    <p className="text-[11px] text-slate-300">
                      احصل على تحليل شامل لموقعك ومنافسيك في الرياض
                    </p>
                    <p dir="ltr" className="font-mono text-sm font-black text-emerald-400">
                      +20 12 70506511
                    </p>
                  </div>
                  <a
                    href={mainWhatsAppLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-xl bg-emerald-500 px-4 py-2 text-xs font-black text-black transition-transform hover:scale-105"
                  >
                    ابدأ الآن
                  </a>
                </div>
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
          SECTION 3: RIYADH SEO VS PAID ADS COMPARISON TABLE
      ===================================================================== */}
      <section className="relative z-10 border-b border-white/10 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="استثمار ذكي يضعك في صدارة السوق الاقتصادي بالعاصمة"
            title="لماذا تُعد الاستعانة بشركة سيو في الرياض"
            highlightedWord="الاستثمار الأعلى عائداً مقارنة بالإعلانات الممولة؟"
            subtitle="المنافسة في الرياض شرسة وأسعار الإعلانات في ارتفاع مستمر. قارن بين بناء أصولك الرقمية بالسيو الاحترافي مع Unique وبين الاعتماد الكلي على الإعلانات المدفوعة أو السيو العشوائي."
          />

          <div className="overflow-hidden rounded-3xl border border-white/15 bg-[#050a15] shadow-2xl">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[900px] border-collapse text-right text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-white/15 bg-[#0a1328]">
                    <th className="p-5 font-black text-white w-[25%]">
                      وجه المقارنة في سوق الرياض
                    </th>
                    <th className="p-5 font-black text-emerald-300 bg-emerald-600/15 border-x border-emerald-500/30 w-[30%]">
                      <div className="flex items-center gap-2">
                        <Award className="h-5 w-5 text-amber-400" />
                        <span>السيو الاحترافي مع وكالة Unique بالرياض</span>
                      </div>
                    </th>
                    <th className="p-5 font-bold text-slate-300 w-[23%]">
                      الإعلانات المدفوعة فقط (Google / Snap / TikTok Ads)
                    </th>
                    <th className="p-5 font-bold text-slate-400 w-[22%]">
                      التسويق التقليدي أو السيو العشوائي الرخيص
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {SEO_VS_ADS_COMPARISON_RIYADH.map((row) => (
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
          SECTION 4: 6 CORE SEO SERVICES IN RIYADH
      ===================================================================== */}
      <section
        id="riyadh-seo-services"
        className="relative z-10 border-b border-white/10 bg-[#030712] py-20 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="خدمات تحسين محركات البحث المتكاملة في العاصمة الرياض"
            title="ماذا تقدم لك وكالة Unique كأفضل"
            highlightedWord="شركة سيو في الرياض؟"
            subtitle="نغطي كافة أركان السيو الستة تحت سقف واحد: من الهندسة التقنية وسرعة الكود إلى تصدر خرائط قوقل الرياض، سيو متاجر سلة وزد وشوبيفاي، سيو المصانع و B2B، وتصدر الذكاء الاصطناعي AI Search."
          />

          <div className="space-y-10">
            {CORE_SEO_SERVICES_RIYADH.map((srv) => (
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
                    className="inline-flex items-center gap-2 self-start rounded-2xl bg-gradient-to-l from-blue-600 to-cyan-500 px-6 py-3.5 text-xs font-black text-white shadow-lg transition-transform hover:scale-[1.02] lg:self-auto"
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
                      المهام التنفيذية الدقيقة التي نقوم بها لموقعك في الرياض:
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
                        الأثر المباشر على أعمالك في الرياض:
                      </p>
                      <p className="text-xs leading-relaxed text-slate-300">
                        {srv.businessImpactInRiyadh}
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
          SECTION 5: RIYADH COMMERCIAL CORRIDORS & DISTRICTS LOCAL SEO
      ===================================================================== */}
      <section
        id="riyadh-districts"
        className="relative z-10 border-b border-white/10 py-20 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="تغطية جغرافية دقيقة لأهم الأحياء والمحاور الاقتصادية في الرياض"
            title="خدمات السيو المحلي وتصدر خرائط قوقل في"
            highlightedWord="شمال الرياض، العليا، KAFD، الدرعية، والصناعية"
            subtitle="لا نكتفي باستهداف اسم الرياض بشكل عام؛ بل نبني لك حضوراً محلياً يتصدر عمليات البحث الجغرافي في أهم المحاور التجارية والسكنية والصناعية بالعاصمة."
          />

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {RIYADH_DISTRICTS_ZONES.map((dist) => (
              <div
                key={dist.id}
                className="rounded-3xl border border-white/12 bg-gradient-to-b from-[#091326] to-[#040812] p-7 sm:p-8"
              >
                <div className="flex items-center gap-3 border-b border-white/10 pb-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500/15 text-cyan-400 border border-blue-500/30">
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
                      className="rounded bg-blue-500/10 px-2.5 py-1 text-[11px] text-cyan-200 border border-blue-500/20"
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
          SECTION 6: RIYADH E-COMMERCE SEO (SALLA, ZID, SHOPIFY)
      ===================================================================== */}
      <section
        id="riyadh-ecommerce-seo"
        className="relative z-10 border-b border-white/10 bg-[#030712] py-20 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="مضاعفة مبيعات المتاجر الإلكترونية في الرياض بدون إعلانات"
            title="خدمات سيو المتاجر الإلكترونية في الرياض:"
            highlightedWord="سلة (Salla)، زد (Zid)، وشوبيفاي (Shopify)"
            subtitle="نحول متجرك الإلكتروني في الرياض إلى ماكينة طلبات عضوية يومية تتصدر نتائج قوقل في العاصمة وكافة مناطق المملكة."
          />

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {ECOMMERCE_SEO_PLATFORMS_RIYADH.map((plat) => (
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
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-l from-blue-600 to-cyan-500 py-3.5 text-xs font-black text-white transition-transform hover:scale-[1.01]"
                  >
                    <ShoppingBag className="h-4 w-4" />
                    <span>اطلب خطة سيو لمتجرك في الرياض</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 7: DOCUMENTED GSC RESULTS IN RIYADH + 6 SECTORS
      ===================================================================== */}
      <section
        id="riyadh-gsc-results"
        className="relative z-10 border-b border-white/10 py-20 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="أرقام موثقة من حسابات Google Search Console لعملائنا"
            title="قصص نجاح ونتائج حقيقية لشركات ومتاجر"
            highlightedWord="في العاصمة الرياض"
            subtitle="شاهد كيف تضاعفت الزيارات والاتصالات والمبيعات العضوية لشركائنا في الرياض خلال 60 إلى 90 يوماً."
          />

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {GSC_DOCUMENTED_RESULTS_RIYADH.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-3xl border border-cyan-500/30 bg-gradient-to-b from-[#071928] to-[#030710] p-7 shadow-2xl"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="rounded-lg bg-cyan-500/15 px-3 py-1 font-bold text-cyan-300">
                      {item.sector}
                    </span>
                    <span className="font-mono text-slate-400">
                      {item.districtInRiyadh}
                    </span>
                  </div>

                  <h3 className="mt-4 text-xl font-black text-white">
                    {item.projectTitle}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-emerald-400">
                    المنصة: {item.platform} • المدة: {item.timeframe}
                  </p>

                  <div className="mt-5 grid grid-cols-2 gap-3 rounded-2xl border border-white/10 bg-black/60 p-4">
                    <div>
                      <p className="text-[11px] text-slate-400">النقرات قبل السيو</p>
                      <p className="mt-1 text-sm font-bold text-slate-300 line-through">
                        {item.clicksBefore}
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] text-emerald-300">
                        النقرات بعد السيو
                      </p>
                      <p className="mt-1 text-base font-black text-emerald-400">
                        {item.clicksAfter}
                      </p>
                    </div>
                    <div className="col-span-2 border-t border-white/10 pt-2.5 flex items-center justify-between text-xs">
                      <span className="text-slate-400">إجمالي الظهور الشهري:</span>
                      <span className="font-bold text-cyan-300">
                        {item.impressionsAfter}
                      </span>
                    </div>
                  </div>

                  <p className="mt-4 text-xs leading-relaxed text-slate-300">
                    {item.summary}
                  </p>

                  <div className="mt-4">
                    <p className="text-[11px] font-bold text-amber-300 mb-2">
                      أبرز الكلمات المتصدرة في الرياض:
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {item.topKeywordsRanked.map((kw) => (
                        <span
                          key={kw}
                          className="rounded-md bg-white/5 px-2.5 py-1 text-[11px] text-white border border-white/10"
                        >
                          #{kw}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-6 rounded-xl bg-emerald-500/15 p-3 text-center text-xs font-black text-emerald-300 border border-emerald-500/30">
                  {item.revenueGrowth}
                </div>
              </div>
            ))}
          </div>

          {/* 6 Riyadh Economic Sectors Grid */}
          <div className="mt-20">
            <h3 className="text-center text-2xl font-black text-white sm:text-3xl mb-10">
              القطاعات الاقتصادية الأعلى نمواً التي نخدمها في الرياض
            </h3>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {RIYADH_6_SECTORS.map((sec) => (
                <div
                  key={sec.id}
                  className="flex flex-col justify-between rounded-3xl border border-white/12 bg-[#071020] p-6 transition-all hover:border-cyan-400/50"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="rounded-lg bg-blue-500/15 px-3 py-1 font-bold text-cyan-300">
                        {sec.projectsCount}
                      </span>
                      <span className="font-bold text-emerald-400">
                        {sec.avgGrowth}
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
                    <span>اطلب خطة سيو لهذا القطاع بالرياض</span>
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CaseStudiesSection lang="ar" />

      {/* =====================================================================
          SECTION 8: UNIQUE'S 4 COMPREHENSIVE SEO CHECKLIST TABLES + LIVE TERMINAL
      ===================================================================== */}
      <section
        id="riyadh-audit-tables"
        className="relative z-10 border-b border-white/10 bg-[#040812] py-20 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="قائمة المهام الهندسية والتسويقية الشاملة في عقدك"
            title="جدول مهام خدمات تحسين محركات البحث (SEO)"
            highlightedWord="التي ننفذها لموقعك في الرياض"
            subtitle="شفافية مطلقة في كل خطوة؛ إليك قائمة الفحوصات والتحسينات الداخلية والخارجية والتقارير التي ينفذها فريق Unique Digital Agency لتحسين ظهورك في قوقل الرياض."
          />

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {UNIQUE_4_SEO_TABLES_RIYADH.map((group) => (
              <div
                key={group.id}
                className="overflow-hidden rounded-3xl border border-white/15 bg-[#070d1b] shadow-xl"
              >
                <div className="flex items-center justify-between border-b border-white/10 bg-[#0b152b] px-6 py-4">
                  <h3 className="text-base font-black text-white sm:text-lg">
                    {group.tableTitle}
                  </h3>
                  <span className="rounded-full bg-cyan-500/15 px-3 py-1 text-[11px] font-bold text-cyan-300 border border-cyan-500/30">
                    {group.tableBadge}
                  </span>
                </div>

                <div className="divide-y divide-white/10">
                  {group.items.map((itemText, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between gap-4 px-6 py-3.5 text-xs text-slate-200 transition-colors hover:bg-white/[0.02]"
                    >
                      <span>{itemText}</span>
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 font-bold text-emerald-400">
                        ✓
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Live SEO Engineering Terminal & Portfolio Showcase */}
          <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6 rounded-3xl border border-cyan-500/30 bg-black/80 p-6 font-mono text-xs">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="font-bold text-cyan-400">
                  Live SEO Tools / Next.js & WordPress Sync
                </span>
                <span className="rounded bg-emerald-500/15 px-2.5 py-0.5 text-[10px] text-emerald-300">
                  ONLINE • uniquee-ws.com
                </span>
              </div>
              <div dir="ltr" className="mt-4 space-y-2 text-left text-[11px]">
                <p className="text-emerald-400">
                  [SUCCESS] Google Search Console API verified for Riyadh property.
                </p>
                <p className="text-cyan-300">
                  [API] Screaming Frog crawler connected: 0 Broken Links, 100% Indexable.
                </p>
                <p className="text-slate-300">
                  [INFO] Checking Dynamic Canonical URLs... 100% self-referencing matched.
                </p>
                <p className="text-emerald-400">
                  [PERF] Core Web Vitals passed: LCP 0.7s | CLS 0.00 | Mobile Score 99/100.
                </p>
                <p className="text-amber-300">
                  [SCHEMA] LocalBusiness (Riyadh 24.7136, 46.6753) & Product SAR JSON-LD active.
                </p>
                <p className="text-cyan-300">
                  [AI-SEO] Generative Engine Optimization (GEO) entities synced for ChatGPT.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 rounded-3xl border border-white/15 bg-[#070f20] p-6">
              <h3 className="text-lg font-black text-white">
                من سجل إنجازات ومشاريع وكالة Unique الرقمية
              </h3>
              <p className="mt-1 text-xs text-slate-400">
                نماذج من المشاريع والمنصات التي طورناها وحققنا لها أعلى عائد بحثي ورقمي:
              </p>
              <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {UNIQUE_PORTFOLIO_PROJECTS.map((proj) => (
                  <div
                    key={proj.name}
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-black/50 px-3.5 py-2.5 text-xs"
                  >
                    <span className="font-bold text-white">{proj.name}</span>
                    <span className="text-[10px] text-cyan-300">{proj.category}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 9: 90-DAY ROADMAP FOR RIYADH BUSINESSES
      ===================================================================== */}
      <section className="relative z-10 border-b border-white/10 bg-[#03060e] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="خطة 90 يوماً واضحة وموثقة خطوة بخطوة"
            title="كيف نحسّن ظهور موقعك في نتائج بحث الرياض"
            highlightedWord="خلال أول 90 يوماً؟"
            subtitle="منهجية عملية تبدأ بإصلاح البنية التقنية في الأسبوع الأول وتمتد إلى استهداف الكلمات الشرائية وخرائط قوقل الرياض، مع قياس النتائج كل شهر."
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-5">
            {NINETY_DAY_ROADMAP_RIYADH.map((phase) => (
              <div
                key={phase.phaseNum}
                className="flex flex-col justify-between rounded-3xl border border-white/12 bg-[#070f20] p-6"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 font-mono text-sm font-black text-white">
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
          SECTION 10: TRANSPARENT RIYADH SEO PACKAGES IN USD
      ===================================================================== */}
      <section
        id="riyadh-pricing"
        className="relative z-10 border-b border-white/10 py-20 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="باقات شفافة بالدولار الأمريكي وعائد مضاعف"
            title="باقات وأسعار شركة سيو في الرياض"
            highlightedWord="بالدولار الأمريكي (USD)"
            subtitle="اختر الباقة المناسبة لشركتك أو مصنعك أو متجرك الإلكتروني في الرياض وابدأ رحلة التصدر معنا اليوم."
          />

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {RIYADH_SEO_PACKAGES_SAR.map((pkg) => (
              <div
                key={pkg.id}
                className={`relative flex flex-col justify-between rounded-3xl p-8 transition-all ${
                  pkg.isPopular
                    ? "border-2 border-cyan-400 bg-gradient-to-b from-[#0b1936] to-[#040914] shadow-[0_0_55px_rgba(6,182,212,0.22)] lg:-translate-y-3"
                    : "border border-white/15 bg-[#060c1a]"
                }`}
              >
                {pkg.isPopular && (
                  <div className="absolute -top-4 right-8 rounded-full bg-gradient-to-l from-amber-400 to-yellow-500 px-4 py-1 text-xs font-black text-black shadow-lg">
                    الأكثر طلباً للشركات والمتاجر في الرياض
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
                      ? "bg-gradient-to-l from-blue-600 to-cyan-500 text-white shadow-lg shadow-cyan-500/25 hover:scale-[1.01]"
                      : "border border-white/20 bg-white/5 text-white hover:bg-blue-600"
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
          SECTION 11: CHATGPT / AI QUESTIONS + RIYADH FAQ ACCORDION
      ===================================================================== */}
      <section
        id="riyadh-faq"
        className="relative z-10 border-b border-white/10 bg-[#030712] py-20 lg:py-28"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="إجابات شافية ومباشرة لعملائنا في الرياض"
            title="أسئلة جوهرية حول خدمات السيو والذكاء الاصطناعي"
            highlightedWord="وتصدر نتائج قوقل في الرياض"
            subtitle="إجابات دقيقة على أكثر الأسئلة التي يطرحها أصحاب الشركات والمصانع والمتاجر في الرياض قبل بدء حملة السيو."
          />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 mb-14">
            {RIYADH_CHATGPT_QUESTIONS.map((item, idx) => (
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
            {RIYADH_SEO_FAQS.map((faq, idx) => (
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

          {/* Riyadh Semantic Keywords Cloud */}
          <div className="mt-14 rounded-3xl border border-white/10 bg-black/50 p-7 text-center">
            <h3 className="text-base font-black text-white">
              أهم عمليات البحث والكلمات المفتاحية المستهدفة في العاصمة الرياض
            </h3>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
              {RIYADH_SEMANTIC_KEYWORDS.map((kw) => (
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
          SECTION 12: FINAL FREE RIYADH SEO AUDIT & WHATSAPP CTA BANNER
      ===================================================================== */}
      <section className="relative z-10 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-3xl border border-blue-500/40 bg-gradient-to-b from-[#081b33] via-[#05101e] to-[#02050b] p-8 shadow-[0_0_80px_rgba(37,99,235,0.22)] sm:p-12 lg:p-16 text-center">
            <div className="mx-auto max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-1.5 text-xs font-bold text-amber-300">
                <Sparkles className="h-4 w-4" />
                <span>احصل على تقرير فحص سيو شامل ومجاني 100% لنشاطك في الرياض</span>
              </span>

              <h2 className="mt-6 text-3xl font-black leading-tight text-white sm:text-4xl lg:text-5xl">
                أرسل رابط موقعك أو متجرك الآن واكتشف فرص نموك في بحث الرياض
              </h2>

              <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
                سواء كنت تمتلك شركة أو مصنعاً في الرياض، عيادة في الملقا والعليا،
                أو متجراً إلكترونياً على{" "}
                <strong className="text-emerald-300">سلة أو زد أو شوبيفاي</strong>؛
                تواصل معنا عبر واتساب وسنرسل لك تحليلاً مفصلاً للأخطاء التقنية
                والكلمات المفتاحية الرابحة في الرياض مجاناً.
              </p>

              <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                <a
                  href={mainWhatsAppLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 rounded-2xl bg-gradient-to-l from-emerald-500 to-teal-500 px-8 py-4 text-base font-black text-black shadow-[0_0_35px_rgba(16,185,129,0.4)] transition-all hover:scale-[1.03]"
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