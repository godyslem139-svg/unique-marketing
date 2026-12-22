import Image from "next/image";
import Link from "next/link";
import { caseStudyPath, type CaseImage, type CaseStudy, type Lang } from "@/lib/case-studies";
import { SITE_URL } from "@/lib/seo";

const WHATSAPP = "201270506511";

const TEXT = {
  ar: {
    home: "الرئيسية",
    caseStudies: "دراسات الحالة",
    visit: "زيارة الموقع",
    reviewsLink: "شاهد تقييمات العملاء",
    challenge: "أين كانت المشكلة؟",
    work: "ماذا فعلنا؟",
    website: "الموقع الجديد",
    websiteText: "تصميم خاص بالعميل، يوصل الزائر لزر الاتصال أو الواتساب بسرعة.",
    speed: "سرعة الموقع في اختبار جوجل",
    speedText: "نتائج PageSpeed Insights للصفحة الرئيسية بتاريخ 15 ديسمبر 2026، والدرجة من 100.",
    metric: "المقياس",
    mobile: "الجوال",
    desktop: "الكمبيوتر",
    evidence: "ما يثبت النتيجة",
    evidenceText: "لقطات من الأدوات التي نقيس بها العمل: تقارير Google PageSpeed و Lighthouse وSearch Console. اضغط على أي صورة لعرضها بالحجم الكامل.",
    evidenceHint: "اضغط على الصورة لعرضها بالحجم الكامل",
    search: "النتائج في بحث جوجل",
    before: "قبل",
    after: "بعد",
    business: "الخريطة وتقييمات العملاء",
    businessText: "أنشأنا ملف النشاط التجاري على جوجل من الصفر. هذه تقييمات العملاء كما كتبوها.",
    reviewsCount: (n: number) => `من ${n} تقييماً على جوجل`,
    openMap: "افتح الملف على خرائط جوجل",
    mapTitle: "موقع النشاط على خرائط جوجل",
    stars: "5 من 5 نجوم",
    shots: "لقطات التقييمات من حساب النشاط على جوجل",
    video: "الفيديو: كيف نفذنا المشروع",
    videoSoon: "الفيديو قريباً",
    videoSoonText: "نجهز فيديو يشرح الموقع وما نفذناه للعميل خطوة بخطوة.",
    ctaTitle: "تريد نتيجة مشابهة لنشاطك في السعودية؟",
    ctaText: "أرسل لنا رابط موقعك أو اسم نشاطك على الخريطة، وسنخبرك بما يحتاجه. تختلف النتائج حسب المجال والمنافسة.",
    ctaButton: "تواصل معنا على واتساب",
    ctaMessage: (n: string) => `مرحباً Unique، قرأت دراسة حالة ${n} وأريد خطة مشابهة لنشاطي.`,
    seoLink: "خدمات السيو في السعودية",
    webLink: "تصميم المواقع في السعودية",
  },
  en: {
    home: "Home",
    caseStudies: "Case studies",
    visit: "Visit the website",
    reviewsLink: "See customer reviews",
    challenge: "What was the problem?",
    work: "What we did",
    website: "The new website",
    websiteText: "A custom design that gets visitors to the call or WhatsApp button quickly.",
    speed: "Website speed in Google's test",
    speedText: "PageSpeed Insights results for the home page on 15 December 2026, scored out of 100.",
    metric: "Metric",
    mobile: "Mobile",
    desktop: "Desktop",
    evidence: "What backs the result up",
    evidenceText: "Screenshots from the tools we measure the work with: Google PageSpeed, Lighthouse and Search Console reports. Tap any image to open it full size.",
    evidenceHint: "Tap the image to open it full size",
    search: "Results in Google Search",
    before: "Before",
    after: "After",
    business: "Google Maps and customer reviews",
    businessText: "We created the Google Business Profile from scratch. These customer reviews are translated from Arabic.",
    reviewsCount: (n: number) => `from ${n} Google reviews`,
    openMap: "Open the profile on Google Maps",
    mapTitle: "The business on Google Maps",
    stars: "5 out of 5 stars",
    shots: "Review screenshots from the business's Google account (in Arabic)",
    video: "Video: how we did it",
    videoSoon: "Video coming soon",
    videoSoonText: "We are preparing a video that walks through the website and the work behind it.",
    ctaTitle: "Want a similar result for your business in Saudi Arabia?",
    ctaText: "Send us your website or your business name on Google Maps and we will tell you what it needs. Results vary by industry and competition.",
    ctaButton: "Message us on WhatsApp",
    ctaMessage: (n: string) => `Hello Unique, I read the ${n} case study and want a similar plan for my business.`,
    seoLink: "SEO services in Saudi Arabia",
    webLink: "Web design in Saudi Arabia",
  },
};

const H2 = "text-2xl font-black leading-tight text-white sm:text-4xl";
const WRAP = "mx-auto max-w-6xl px-4 sm:px-6 lg:px-8";

function Shot({
  image,
  lang,
  sizes,
  frame = "rounded-2xl border border-neutral-700 bg-white",
}: {
  image: CaseImage;
  lang: Lang;
  sizes: string;
  frame?: string;
}) {
  return (
    <a href={image.src} target="_blank" rel="noopener" className="block">
      <Image
        src={image.src}
        width={image.width}
        height={image.height}
        alt={image.alt[lang]}
        sizes={sizes}
        className={`h-auto w-full ${frame}`}
      />
    </a>
  );
}

function Stars({ label, className = "h-5 w-5" }: { label: string; className?: string }) {
  return (
    <span role="img" aria-label={label} className="inline-flex gap-0.5 text-amber-400">
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} aria-hidden="true" viewBox="0 0 20 20" fill="currentColor" className={className}>
          <path d="M10 1.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L10 14.9l-5.2 2.8 1-5.9L1.5 7.7l5.9-.8z" />
        </svg>
      ))}
    </span>
  );
}

export default function CaseStudyPage({ study, lang }: { study: CaseStudy; lang: Lang }) {
  const t = TEXT[lang];
  const prefix = lang === "en" ? "/en" : "";
  const url = `${SITE_URL}${caseStudyPath(study.slug, lang)}`;
  const { business, search, pageSpeed } = study;
  const whatsapp = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(t.ctaMessage(study.name[lang]))}`;

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: study.title[lang],
        description: study.metaDescription[lang],
        inLanguage: lang,
        // Google wants a full ISO 8601 timestamp with an offset, not a bare date.
        // The entries store YYYY-MM-DD; the business runs on Cairo time.
        datePublished: /^\d{4}-\d{2}-\d{2}$/.test(study.datePublished)
          ? `${study.datePublished}T00:00:00+02:00`
          : study.datePublished,
        image: [
          study.websiteImage,
          ...(study.evidence ?? []),
          // Older entries (amnkhaligi) keep their PageSpeed shots under pageSpeed
          // rather than evidence; the schema should list them either way.
          ...(study.pageSpeed ? [study.pageSpeed.mobile, study.pageSpeed.desktop] : []),
        ]
          .filter((img, i, all) => all.findIndex((x) => x.src === img.src) === i)
          .map((img) => `${SITE_URL}${img.src}`),
        mainEntityOfPage: url,
        author: { "@id": `${SITE_URL}/#organization` },
        publisher: { "@id": `${SITE_URL}/#organization` },
        about: { "@type": "Organization", name: study.client[lang], url: study.websiteUrl },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: t.home, item: `${SITE_URL}${prefix || "/"}` },
          { "@type": "ListItem", position: 2, name: t.caseStudies, item: `${SITE_URL}${prefix}/case-studies` },
          { "@type": "ListItem", position: 3, name: study.name[lang], item: url },
        ],
      },
    ],
  };

  return (
    <article dir={lang === "ar" ? "rtl" : "ltr"} className="relative z-10 bg-black text-start text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <header className="border-b border-neutral-900 pb-16 pt-28 lg:pb-20 lg:pt-32">
        <div className={WRAP}>
          <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap gap-2 text-sm text-neutral-400">
            <Link href={prefix || "/"} className="hover:text-white">
              {t.home}
            </Link>
            <span aria-hidden="true">/</span>
            <Link href={`${prefix}/case-studies`} className="hover:text-white">
              {t.caseStudies}
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-neutral-200">{study.name[lang]}</span>
          </nav>
          <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
            <div>
              <p className="font-bold text-cyan-300">
                {study.client[lang]} · {study.location[lang]}
              </p>
              <h1 className="mt-4 text-3xl font-black leading-[1.3] sm:text-5xl sm:leading-[1.25]">{study.title[lang]}</h1>
              <p className="mt-6 text-lg leading-relaxed text-neutral-300">{study.summary[lang]}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {study.services.map((s) => (
                  <li key={s.en} className="rounded-lg bg-neutral-900 px-3 py-1.5 text-sm text-neutral-200">
                    {s[lang]}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                <a
                  href={study.websiteUrl}
                  target="_blank"
                  rel="noopener"
                  className="rounded-xl bg-blue-600 px-6 py-3 font-bold transition-colors hover:bg-blue-500"
                >
                  {t.visit}
                </a>
                {business && (
                  <a href="#reviews" className="font-bold text-cyan-300 underline-offset-4 hover:underline">
                    {t.reviewsLink}
                  </a>
                )}
              </div>
            </div>
            <Image
              src={study.websiteImage.src}
              width={study.websiteImage.width}
              height={study.websiteImage.height}
              alt={study.websiteImage.alt[lang]}
              priority
              sizes="(min-width: 1024px) 540px, 92vw"
              className="h-auto w-full rounded-2xl border border-neutral-700"
            />
          </div>
          {study.metrics && (
<dl className="mt-14 grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
            {study.metrics.map((m) => (
              <div key={m.label.en} className="flex flex-col-reverse justify-end border-t-2 border-blue-600 pt-4">
                <dt className="text-neutral-200">
                  {m.label[lang]}
                  <span className="mt-1 block text-sm text-neutral-400">{m.note[lang]}</span>
                </dt>
                <dd dir="ltr" className="text-4xl font-black sm:text-5xl rtl:text-right">
                  {m.value}
                </dd>
              </div>
            ))}
          </dl>
)}
        </div>
      </header>

      {study.challenge && (
<section className="border-b border-neutral-900 py-16 lg:py-20">
        <div className={`${WRAP} grid gap-8 lg:grid-cols-[1fr_2fr]`}>
          <h2 className={H2}>{t.challenge}</h2>
          <ul className="space-y-4 text-lg leading-relaxed text-neutral-300">
            {study.challenge.map((c) => (
              <li key={c.en} className="border-s-2 border-neutral-700 ps-5">
                {c[lang]}
              </li>
            ))}
          </ul>
        </div>
      </section>
)}

      {study.steps && (
<section className="border-b border-neutral-900 bg-[#03050A] py-16 lg:py-20">
        <div className={WRAP}>
          <h2 className={H2}>{t.work}</h2>
          <ol className="mt-10 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {study.steps.map((s, i) => (
              <li key={s.title.en}>
                <span aria-hidden="true" className="text-3xl font-black text-blue-500">
                  {i + 1}
                </span>
                <h3 className="mt-2 text-xl font-bold">{s.title[lang]}</h3>
                <p className="mt-3 leading-relaxed text-neutral-300">{s.text[lang]}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
)}

      {search && (
<section className="border-b border-neutral-900 py-16 lg:py-20">
        <div className={WRAP}>
          <h2 className={H2}>{t.search}</h2>
          <p className="mt-4 text-neutral-300">{search.period[lang]}</p>
          <table className="mt-8 w-full max-w-2xl border-collapse text-start">
            <thead>
              <tr className="border-b border-neutral-700 text-sm text-neutral-400">
                <th scope="col" className="py-3 text-start font-bold">{t.metric}</th>
                <th scope="col" className="py-3 text-start font-bold">{t.before}</th>
                <th scope="col" className="py-3 text-start font-bold">{t.after}</th>
              </tr>
            </thead>
            <tbody>
              {search.rows.map((r) => (
                <tr key={r.label.en} className="border-b border-neutral-800">
                  <th scope="row" className="py-4 text-start font-bold">{r.label[lang]}</th>
                  <td className="py-4 tabular-nums text-neutral-400">{r.before}</td>
                  <td className="py-4 text-xl font-black tabular-nums text-emerald-400">{r.after}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="mt-10">
            <Shot image={search.image} lang={lang} sizes="(min-width: 1152px) 1088px, 92vw" />
          </div>
        </div>
      </section>
)}

      {business && (
<section id="reviews" className="scroll-mt-24 border-b border-neutral-900 bg-[#03050A] py-16 lg:py-20">
        <div className={WRAP}>
          <h2 className={H2}>{t.business}</h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-neutral-300">{t.businessText}</p>

          <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_1.6fr]">
            <div className="flex flex-col justify-center rounded-2xl border border-neutral-800 bg-[#070B14] p-8">
              <p lang="ar" dir="rtl" className="text-lg font-bold leading-relaxed">
                {business.profileName}
              </p>
              <p className="mt-5 text-7xl font-black leading-none">{business.rating}</p>
              <p className="mt-4">
                <Stars label={t.stars} className="h-7 w-7" />
              </p>
              <p className="mt-2 text-neutral-300">{t.reviewsCount(business.reviewCount)}</p>
              <a
                href={business.mapUrl}
                target="_blank"
                rel="noopener"
                className="mt-7 rounded-xl bg-blue-600 px-5 py-3 text-center font-bold transition-colors hover:bg-blue-500"
              >
                {t.openMap}
              </a>
            </div>
            <iframe
              src={business.mapEmbedUrl.replace("{lang}", lang)}
              title={`${t.mapTitle}: ${study.client[lang]}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="h-[420px] w-full rounded-2xl border border-neutral-800 bg-neutral-900"
            />
          </div>

          <ul className="mt-10 gap-5 sm:columns-2 lg:columns-3">
            {business.reviews.map((r) => (
              <li key={r.name} className="mb-5 break-inside-avoid rounded-2xl bg-white p-6 text-neutral-900">
                <Stars label={t.stars} />
                <blockquote className="mt-3 leading-relaxed">{lang === "en" ? r.en : r.text}</blockquote>
                <p className="mt-4 font-bold">
                  <bdi>{r.name}</bdi>
                </p>
              </li>
            ))}
          </ul>

          <div className="mt-10">
            <Shot image={business.image} lang={lang} sizes="(min-width: 1152px) 1088px, 92vw" />
          </div>

          <h3 className="mt-12 text-xl font-bold">{t.shots}</h3>
          <div className="mt-6 grid grid-cols-2 items-start gap-4 lg:grid-cols-3">
            {business.reviewImages.map((img) => (
              <Shot key={img.src} image={img} lang={lang} sizes="(min-width: 1024px) 350px, 45vw" />
            ))}
          </div>
        </div>
      </section>
)}

      <section className="border-b border-neutral-900 py-16 lg:py-20">
        <div className={WRAP}>
          <h2 className={H2}>{t.website}</h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-neutral-300">{t.websiteText}</p>
          <ul className="mt-8 grid gap-x-10 gap-y-4 text-neutral-200 sm:grid-cols-2">
            {study.websitePoints.map((p) => (
              <li key={p.en} className="border-s-2 border-blue-600 ps-4 leading-relaxed">
                {p[lang]}
              </li>
            ))}
          </ul>

          {pageSpeed && (<>
<h3 className="mt-14 text-2xl font-black">{t.speed}</h3>
          <p className="mt-3 text-neutral-300">{t.speedText}</p>
          <table className="mt-6 w-full max-w-2xl border-collapse">
            <thead>
              <tr className="border-b border-neutral-700 text-sm text-neutral-400">
                <th scope="col" className="py-3 text-start font-bold">{t.metric}</th>
                <th scope="col" className="py-3 text-start font-bold">{t.mobile}</th>
                <th scope="col" className="py-3 text-start font-bold">{t.desktop}</th>
              </tr>
            </thead>
            <tbody>
              {pageSpeed.rows.map((r) => (
                <tr key={r.label.en} className="border-b border-neutral-800">
                  <th scope="row" className="py-3 text-start font-bold">{r.label[lang]}</th>
                  <td className="py-3 text-lg font-black tabular-nums text-emerald-400">{r.mobile}</td>
                  <td className="py-3 text-lg font-black tabular-nums text-emerald-400">{r.desktop}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="mt-8 grid items-start gap-6 sm:grid-cols-2">
            {[pageSpeed.mobile, pageSpeed.desktop].map((img) => (
              <figure key={img.src}>
                <Shot image={img} lang={lang} sizes="(min-width: 1152px) 530px, (min-width: 640px) 46vw, 92vw" />
                <figcaption className="mt-3 text-sm text-neutral-400">{img.caption?.[lang]}</figcaption>
              </figure>
            ))}
          </div>
</>)}
        </div>
      </section>

      {study.evidence && study.evidence.length > 0 && (
        <section className="border-b border-neutral-900 py-16 lg:py-20">
          <div className={WRAP}>
            <h2 className={H2}>{t.evidence}</h2>
            <p className="mt-3 max-w-2xl leading-relaxed text-neutral-300">{t.evidenceText}</p>
            <div className="mt-10 space-y-12">
              {study.evidence.map((img) => (
                <figure key={img.src} className="-mx-4 sm:mx-0">
                  <Shot
                    image={img}
                    lang={lang}
                    sizes="(min-width: 1152px) 1080px, 100vw"
                    frame="border border-neutral-700 bg-white sm:rounded-2xl"
                  />
                  <figcaption className="mt-3 px-4 text-sm leading-relaxed text-neutral-400 sm:px-0">
                    {img.caption?.[lang] ?? img.alt[lang]}
                    <span className="mt-1 block text-xs text-neutral-500 sm:hidden">{t.evidenceHint}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="border-b border-neutral-900 bg-[#03050A] py-16 lg:py-20">
        <div className={WRAP}>
          <h2 className={H2}>{t.video}</h2>
          <div className="mt-8 overflow-hidden rounded-2xl border border-neutral-700 bg-[#070B14]">
            <div aria-hidden="true" className="flex gap-2 border-b border-neutral-800 px-5 py-3">
              <span className="h-3 w-3 rounded-full bg-neutral-700" />
              <span className="h-3 w-3 rounded-full bg-neutral-700" />
              <span className="h-3 w-3 rounded-full bg-neutral-700" />
            </div>
            {study.video ? (
              <video
                controls
                playsInline
                preload="none"
                poster={study.websiteImage.src}
                aria-label={t.video}
                className="aspect-video w-full bg-black"
              >
                <source src={`/${study.video.replace(/^\/+/, "").split("/").map(encodeURIComponent).join("/")}`} />
              </video>
            ) : (
              <div className="flex aspect-video flex-col items-center justify-center px-6 text-center">
                <svg aria-hidden="true" viewBox="0 0 64 64" className="h-16 w-16 text-blue-500">
                  <circle cx="32" cy="32" r="30" fill="none" stroke="currentColor" strokeWidth="2.5" />
                  <path d="M26 21l18 11-18 11z" fill="currentColor" />
                </svg>
                <p className="mt-5 text-2xl font-black">{t.videoSoon}</p>
                <p className="mt-2 max-w-md text-neutral-400">{t.videoSoonText}</p>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className={WRAP}>
          <h2 className={`${H2} max-w-3xl`}>{t.ctaTitle}</h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-neutral-300">{t.ctaText}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
            <a
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl bg-blue-600 px-7 py-4 font-bold transition-colors hover:bg-blue-500"
            >
              {t.ctaButton}
            </a>
            <Link href={`${prefix}/SEOCompanySaudiArabia`} className="font-bold text-cyan-300 underline-offset-4 hover:underline">
              {t.seoLink}
            </Link>
            <Link href={`${prefix}/WebsiteDesignCompanySaudiArabia`} className="font-bold text-cyan-300 underline-offset-4 hover:underline">
              {t.webLink}
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
}
