import Link from "next/link";

type Lang = "ar" | "en";

/**
 * A single case-study callout that links the detailed SEO case study article.
 * Used on the home page and the SEO service page so the article is reachable
 * from the pages that carry the most internal weight.
 */
export default function CaseStudySpotlight({ lang }: { lang: Lang }) {
  const ar = lang === "ar";
  return (
    <section
      className="py-16 lg:py-20 border-b border-neutral-900"
      dir={ar ? "rtl" : "ltr"}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-neutral-800 bg-[#080B12] p-8 sm:p-10">
          <p className="mb-3 text-sm font-medium text-cyan-400">
            {ar ? "دراسة حالة" : "Case study"}
          </p>
          <h2 className="mb-4 text-2xl font-black leading-snug text-white sm:text-3xl">
            {ar
              ? "كيف رفع أساس الأمن الخليجي نقراته من جوجل من 407 إلى 1,620 في 3 أشهر"
              : "How Asas Al-Amn Al-Khaligi grew Google clicks from 407 to 1,620 in 3 months"}
          </h2>
          <p className="mb-6 text-base leading-relaxed text-gray-400 sm:text-lg">
            {ar
              ? "موقع جديد وملف نشاط على خرائط جوجل، وما تغيّر في الظهور بعد ذلك، بالأرقام وطريقة العمل خطوة بخطوة."
              : "A new website and a Google Business Profile, what changed in visibility afterwards, with the numbers and the work behind them."}
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href={ar ? "/blog/seo-case-study-amnkhaligi" : "/en/blog/seo-case-study-amnkhaligi"}
              className="rounded-2xl bg-blue-600 px-6 py-3 font-medium text-white transition-all hover:bg-blue-500"
            >
              {ar ? "اقرأ دراسة الحالة كاملة" : "Read the full case study"}
            </Link>
            <Link
              href={ar ? "/case-studies" : "/en/case-studies"}
              className="rounded-2xl border border-white/10 bg-[#050505] px-6 py-3 font-medium text-gray-300 transition-all hover:border-blue-500 hover:text-white"
            >
              {ar ? "دراسات الحالة الأخرى" : "More case studies"}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
