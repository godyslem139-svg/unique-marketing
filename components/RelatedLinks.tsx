import Link from "next/link";

type Lang = "ar" | "en";

type Item = { href: string; label: string; note: string };

const AR: Item[] = [
  { href: "/services/seo", label: "خدمات السيو", note: "تحسين الظهور في جوجل ونتائج الذكاء الاصطناعي" },
  { href: "/blog/seo-case-study-amnkhaligi", label: "دراسة حالة: من 407 إلى 1,620 نقرة", note: "كيف رفع أساس الأمن الخليجي نقراته من جوجل" },
  { href: "/services/wordpress-nextjs", label: "تصميم وتطوير المواقع", note: "ووردبريس و Next.js بسرعة عالية" },
  { href: "/pricing", label: "الأسعار والباقات", note: "باقات واضحة بالتفصيل" },
  { href: "/SEOCompanySaudiArabia", label: "شركة سيو في السعودية", note: "الرياض وجدة والدمام" },
];

const EN: Item[] = [
  { href: "/en/services/seo", label: "SEO services", note: "Google and AI search visibility" },
  { href: "/en/blog/seo-case-study-amnkhaligi", label: "Case study: 407 to 1,620 clicks", note: "How a Saudi company grew its Google clicks" },
  { href: "/en/services/wordpress-nextjs", label: "Web design and development", note: "Fast WordPress and Next.js builds" },
  { href: "/en/pricing", label: "Pricing and packages", note: "Clear packages in detail" },
  { href: "/en/SEOCompanySaudiArabia", label: "SEO company in Saudi Arabia", note: "Riyadh, Jeddah and Dammam" },
];

/** Internal links block shown under every blog article, so each post carries at least five. */
export default function RelatedLinks({ lang }: { lang: Lang }) {
  const items = lang === "ar" ? AR : EN;
  return (
    <section
      className={`mt-12 rounded-3xl border border-neutral-800/90 bg-[#080B12] p-6 sm:p-8 ${lang === "ar" ? "rtl" : "ltr"}`}
      dir={lang === "ar" ? "rtl" : "ltr"}
    >
      <h2 className="mb-5 text-lg font-bold text-cyan-400 sm:text-xl">
        {lang === "ar" ? "روابط مفيدة من موقعنا" : "Useful links from our site"}
      </h2>
      <ul className="grid gap-3 sm:grid-cols-2">
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="block rounded-2xl border border-white/5 bg-[#050505] px-4 py-3 transition-all hover:border-blue-500 hover:bg-blue-600/10"
            >
              <span className="block font-medium text-white">{item.label}</span>
              <span className="mt-1 block text-sm text-gray-400">{item.note}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
