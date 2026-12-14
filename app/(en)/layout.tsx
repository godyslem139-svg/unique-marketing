import type { Metadata, Viewport } from "next";
import RootDocument from "@/components/RootDocument";
import { SITE_URL } from "@/lib/seo";

const DOMAIN = SITE_URL;

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "SEO Services & Search Engine Optimization Agency | Unique",
  description:
    "Specialized SEO agency helping you improve your Google rankings, drive targeted traffic, and acquire new customers.",
  keywords: [
    "SEO",
    "Web Design",
    "Digital Marketing",
    "Marketing Agency",
    "SEO Agency",
    "Digital Agency",
  ],
  authors: [{ name: "UNIQUE Digital Agency" }],
  publisher: "UNIQUE Digital Agency",
  metadataBase: new URL(DOMAIN),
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
    title: "SEO Services & Search Engine Optimization Agency | Unique",
    description:
      "Specialized SEO agency helping you improve your Google rankings, drive targeted traffic, and acquire new customers.",
    url: `${DOMAIN}/en`,
    siteName: "UNIQUE Digital Agency",
    locale: "en_US",
    type: "website",
  },
};

export default function EnglishRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <RootDocument lang="en" dir="ltr">
      {children}
    </RootDocument>
  );
}
