import { Cairo } from "next/font/google";
import "@/app/globals.css";
import LayoutWrapper from "@/components/LayoutWrapper";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import WebMcpProvider from "@/components/WebMcpProvider";
import Script from "next/script";
import { SITE_URL } from "@/lib/seo";

// Shared <html> document used by both root layouts:
// app/(ar)/layout.tsx (lang="ar") and app/(en)/layout.tsx (lang="en").

const GTM_ID = "GTM-N2JWB3HS";

const cairo = Cairo({
  subsets: ["arabic"],
  weight: ["400", "500", "700", "900"],
  display: "swap",
  variable: "--font-cairo",
  adjustFontFallback: true,
});

const DOMAIN = SITE_URL;

// Alexandria is the only address the company has. Do not add a street or a
// postal code we cannot stand behind; locality, region and country are enough
// for PostalAddress and they match the contact page.
const sharedAddress = {
  "@type": "PostalAddress",
  addressLocality: "Alexandria",
  addressRegion: "Alexandria",
  addressCountry: "EG",
};

const globalSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${DOMAIN}/#organization`,
      name: "UNIQUE Digital Agency",
      alternateName: "Unique",
      url: `${DOMAIN}/`,
      // logo.png does not exist; logo.webp is the live file
      logo: {
        "@type": "ImageObject",
        "@id": `${DOMAIN}/#logo`,
        url: `${DOMAIN}/logo.webp`,
        contentUrl: `${DOMAIN}/logo.webp`,
      },
      image: { "@id": `${DOMAIN}/#logo` },
      email: "info@uniquee-ws.com",
      telephone: ["+201270506511", "+201202987700"],
      address: sharedAddress,
      founder: {
        "@type": "Person",
        name: "بشمهندسة غادة سالم",
        jobTitle: "صاحبة الشركة",
      },
      employee: [
        {
          "@type": "Person",
          name: "بشمهندسة بسنت سالم",
          jobTitle: "مديرة الشركة",
        },
      ],
      contactPoint: {
        "@type": "ContactPoint",
        telephone: ["+201270506511", "+201202987700"],
        email: "info@uniquee-ws.com",
        contactType: "sales",
        areaServed: ["EG", "SA", "AE", "KW"],
        availableLanguage: ["Arabic", "English"],
      },
      sameAs: [
        "https://www.facebook.com/uniquews",
        "https://www.instagram.com/unique.ws_",
        "https://www.tiktok.com/@unique.ws",
        "https://www.youtube.com/@unique_ws",
        "https://www.linkedin.com/in/unique-company-51b146153/",
        "https://clutch.co/profile/unique-digital-agency",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${DOMAIN}/#website`,
      url: DOMAIN,
      name: "UNIQUE Digital Agency | SEO & Web Design",
      inLanguage: ["ar", "en"],
      publisher: { "@id": `${DOMAIN}/#organization` },
    },
    {
      "@type": "ProfessionalService",
      "@id": `${DOMAIN}/#service`,
      name: "UNIQUE Digital Agency",
      url: `${DOMAIN}/`,
      image: { "@id": `${DOMAIN}/#logo` },
      telephone: ["+201270506511", "+201202987700"],
      email: "info@uniquee-ws.com",
      priceRange: "$220 - $850",
      areaServed: [
        { "@type": "Country", name: "Egypt" },
        { "@type": "Country", name: "Saudi Arabia" },
        { "@type": "Country", name: "United Arab Emirates" },
        { "@type": "Country", name: "Kuwait" },
      ],
      address: sharedAddress,
      parentOrganization: { "@id": `${DOMAIN}/#organization` },
    },
  ],
};

export default function RootDocument({
  lang,
  dir,
  children,
}: Readonly<{
  lang: "ar" | "en";
  dir: "rtl" | "ltr";
  children: React.ReactNode;
}>) {
  return (
    <html
      lang={lang}
      dir={dir}
      className={cairo.variable}
      data-scroll-behavior="smooth"
    >
      <head>
        <meta
          httpEquiv="origin-trial"
          content="ArQ30sxfeQUSPZf96NU60KdINgAegiqDY0sVswkt8+i7Z6jRrkMqnMDm7+oybEQksgAtmqpffufLx/bpZOHGPQQAAABleyJvcmlnaW4iOiJodHRwczovL3d3dy51bmlxdWVlLXdzLmNvbTo0NDMiLCJmZWF0dXJlIjoiV2ViTUNQIiwiZXhwaXJ5IjoxODA2MzY0ODAwLCJpc1N1YmRvbWFpbiI6dHJ1ZX0="
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* Blog RSS feed in the page's language, for feed readers and freshness signals */}
        <link
          rel="alternate"
          type="application/rss+xml"
          title={lang === "en" ? "UNIQUE Digital Agency Blog" : "مدونة UNIQUE Digital Agency"}
          href={lang === "en" ? "/en/feed.xml" : "/feed.xml"}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(globalSchema) }}
        />
      </head>
      <body
        className={`bg-[#000000] text-white selection:bg-blue-600 selection:text-white ${cairo.className} antialiased overflow-x-hidden`}
      >
        {/* GTM is deferred to the browser's idle time: it is analytics, not page
            content, and loading it eagerly was costing mobile interaction time. */}
        <Script
          id="gtm-loader"
          strategy="lazyOnload"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`,
          }}
        />
        {/* GTM fallback for visitors with JavaScript disabled */}
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <LayoutWrapper>{children}</LayoutWrapper>
        <FloatingWhatsApp />
        <WebMcpProvider />
      </body>
    </html>
  );
}
