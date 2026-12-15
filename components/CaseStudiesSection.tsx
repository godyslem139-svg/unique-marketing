import Image from "next/image";
import Link from "next/link";
import CaseStudyTabs from "@/components/CaseStudyTabs";
import { CASE_STUDIES, caseStudyPath, type CaseStudy, type Lang } from "@/lib/case-studies";

const TEXT = {
  ar: {
    title: "دراسات حالة لعملائنا في السعودية",
    subtitle: "اختر اسم العميل لترى ما نفذناه له والنتائج كما ظهرت في تقارير جوجل.",
    tabs: "دراسات الحالة",
    cta: "اقرأ دراسة الحالة كاملة",
    visit: "زيارة موقع العميل",
  },
  en: {
    title: "Case studies from our clients in Saudi Arabia",
    subtitle: "Pick a client to see what we did and the results, as shown in Google's own reports.",
    tabs: "Case studies",
    cta: "Read the full case study",
    visit: "Visit the client's website",
  },
};

function CasePanel({ study, lang }: { study: CaseStudy; lang: Lang }) {
  const t = TEXT[lang];
  return (
    <article className="grid overflow-hidden rounded-3xl border border-neutral-800 bg-[#070B14] lg:grid-cols-2">
      <div className="p-6 sm:p-10">
        <p className="text-sm font-bold text-cyan-300">
          {study.sector[lang]} · {study.location[lang]}
        </p>
        <h3 className="mt-3 text-2xl font-black leading-snug text-white sm:text-3xl">{study.title[lang]}</h3>
        <p className="mt-4 text-base leading-relaxed text-neutral-300">{study.summary[lang]}</p>
        <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-6">
          {study.metrics.map((m) => (
            <div key={m.label.en} className="flex flex-col-reverse justify-end border-t border-neutral-800 pt-4">
              <dt className="text-sm text-neutral-300">
                {m.label[lang]}
                <span className="mt-1 block text-xs text-neutral-400">{m.note[lang]}</span>
              </dt>
              <dd dir="ltr" className="text-3xl font-black text-white rtl:text-right">
                {m.value}
              </dd>
            </div>
          ))}
        </dl>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
          <Link
            href={caseStudyPath(study.slug, lang)}
            className="rounded-xl bg-blue-600 px-6 py-3 font-bold text-white transition-colors hover:bg-blue-500"
          >
            {t.cta}
          </Link>
          <a
            href={study.websiteUrl}
            target="_blank"
            rel="noopener"
            className="font-bold text-cyan-300 underline-offset-4 hover:underline"
          >
            {t.visit}
          </a>
        </div>
      </div>
      <div className="flex flex-col justify-center gap-5 bg-[#0A1428] p-6 sm:p-10">
        <Image
          src={study.websiteImage.src}
          width={study.websiteImage.width}
          height={study.websiteImage.height}
          alt={study.websiteImage.alt[lang]}
          sizes="(min-width: 1024px) 560px, 90vw"
          className="h-auto w-full rounded-xl border border-neutral-700"
        />
        <Image
          src={study.search.image.src}
          width={study.search.image.width}
          height={study.search.image.height}
          alt={study.search.image.alt[lang]}
          sizes="(min-width: 1024px) 560px, 90vw"
          className="h-auto w-full rounded-xl border border-neutral-700"
        />
      </div>
    </article>
  );
}

export default function CaseStudiesSection({ lang }: { lang: Lang }) {
  const t = TEXT[lang];
  return (
    <section
      id="case-studies"
      dir={lang === "ar" ? "rtl" : "ltr"}
      className="relative z-10 scroll-mt-24 border-b border-neutral-900 bg-black py-20 text-start lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-black leading-tight text-white sm:text-4xl">{t.title}</h2>
        <p className="mb-8 mt-4 max-w-2xl text-base leading-relaxed text-neutral-300 sm:text-lg">{t.subtitle}</p>
        <CaseStudyTabs
          label={t.tabs}
          rtl={lang === "ar"}
          tabs={CASE_STUDIES.map((study) => ({
            id: study.slug,
            label: study.name[lang],
            panel: <CasePanel study={study} lang={lang} />,
          }))}
        />
      </div>
    </section>
  );
}
