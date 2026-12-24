"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { languageSwitchPath } from "@/lib/seo";
import ar from "@/messages/ar.json";
import en from "@/messages/en.json";

export default function Navbar() {
  const pathname = usePathname();

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const isEnglish = pathname.startsWith("/en");
  const locale = isEnglish ? "en" : "ar";
  const t: any = locale === "ar" ? ar : en;

  const languageLink = languageSwitchPath(pathname);

  const getLocalizedPath = (path: string) => {
    if (path === "/") return isEnglish ? "/en" : "/";
    return isEnglish ? `/en${path}` : path;
  };

  const servicesList = [
    { name: locale === "ar" ? "تحسين محركات البحث (SEO)" : "Search Engine Optimization (SEO)", slug: "seo" },
    { name: locale === "ar" ? "بناء الروابط الخلفية (Backlinks)" : "Backlinks Building", slug: "backlinks" },
    { name: locale === "ar" ? "تصميم وتطوير المواقع (WordPress & Next.js)" : "Web Design & Development", slug: "wordpress-nextjs" },
    { name: locale === "ar" ? "إنشاء المتاجر الإلكترونية" : "E-commerce Stores", slug: "e-commerce" },
    { name: locale === "ar" ? "تطوير تطبيقات الجوال (Android)" : "Mobile Apps Development", slug: "android" },
    { name: locale === "ar" ? "كتابة المحتوى التسويقي" : "Marketing Content Writing", slug: "content-writing" },
    { name: locale === "ar" ? "إدارة وسائل التواصل الاجتماعي" : "Social Media Marketing", slug: "social-media" },
  ].map((s) => ({
    ...s,
    path: isEnglish ? `/en/services/${s.slug}` : `/services/${s.slug}`,
  }));

  return (
    <header className="sticky top-0 z-50 w-full bg-[#000000]/95 border-b border-blue-600/40 backdrop-blur-md shadow-[0_4px_30px_rgba(30,58,138,0.25)]">
      <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between ${isEnglish ? "flex-row-reverse" : ""}`}>
        
        <div className="flex items-center gap-3 sm:gap-4">
          
          <button
            onClick={() => {
              setIsMenuOpen(!isMenuOpen);
              if (isSearchOpen) setIsSearchOpen(false);
            }}
            aria-label={locale === "ar" ? "فتح القائمة الرئيسية" : "Open main menu"}
            className="p-2 rounded-xl bg-[#000000] border border-blue-500/50 text-blue-400 hover:bg-blue-600/10 transition flex items-center justify-center shadow-[0_0_12px_rgba(30,58,138,0.3)]"
          >
            {isMenuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>

          <div className="hidden lg:flex items-center gap-2 px-2 border-x border-blue-500/20">
            <a href="https://www.facebook.com/uniquews?locale=ar_AR" target="_blank" rel="noopener noreferrer" title="Facebook - Unique Agency" 
               className="w-9 h-9 rounded-full bg-black border border-blue-500/50 flex items-center justify-center text-blue-400 hover:bg-blue-600 hover:text-white hover:scale-110 transition-all duration-300 shadow-[0_0_10px_rgba(30,58,138,0.3)] hover:shadow-[0_0_20px_rgba(59,130,246,0.6)]">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"></path></svg>
            </a>
            <a href="https://www.instagram.com/unique.ws_" target="_blank" rel="noopener noreferrer" title="Instagram - Unique Agency" 
               className="w-9 h-9 rounded-full bg-black border border-blue-500/50 flex items-center justify-center text-blue-400 hover:bg-blue-600 hover:text-white hover:scale-110 transition-all duration-300 shadow-[0_0_10px_rgba(30,58,138,0.3)] hover:shadow-[0_0_20px_rgba(59,130,246,0.6)]">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
            </a>
            <a href="https://www.tiktok.com/@unique.ws" target="_blank" rel="noopener noreferrer" title="TikTok - Unique Agency" 
               className="w-9 h-9 rounded-full bg-black border border-blue-500/50 flex items-center justify-center text-blue-400 hover:bg-blue-600 hover:text-white hover:scale-110 transition-all duration-300 shadow-[0_0_10px_rgba(30,58,138,0.3)] hover:shadow-[0_0_20px_rgba(59,130,246,0.6)]">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></svg>
            </a>
            <a href="https://www.linkedin.com/in/unique-company-51b146153/" target="_blank" rel="noopener noreferrer" title="LinkedIn - Unique Agency" 
               className="w-9 h-9 rounded-full bg-black border border-blue-500/50 flex items-center justify-center text-blue-400 hover:bg-blue-600 hover:text-white hover:scale-110 transition-all duration-300 shadow-[0_0_10px_rgba(30,58,138,0.3)] hover:shadow-[0_0_20px_rgba(59,130,246,0.6)]">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"></path><circle cx="4" cy="4" r="2"></circle></svg>
            </a>
            <a href="https://www.youtube.com/@unique_ws/shorts" target="_blank" rel="noopener noreferrer" title="YouTube Channel" 
               className="w-9 h-9 rounded-full bg-black border border-blue-500/50 flex items-center justify-center text-blue-400 hover:bg-blue-600 hover:text-white hover:scale-110 transition-all duration-300 shadow-[0_0_10px_rgba(30,58,138,0.3)] hover:shadow-[0_0_20px_rgba(59,130,246,0.6)]">
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M22.54 6.42a2.78 2.78 0 00-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 00-1.94 2A29 29 0 001 11.75a29 29 0 00.46 5.33 2.78 2.78 0 001.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 001.94-2 29 29 0 00.46-5.33 29 29 0 00-.46-5.33z"></path><path d="M9.75 15.02l5.75-3.27-5.75-3.27v6.54z"></path></svg>
            </a>
            <a href="https://wa.me/201270506511" target="_blank" rel="noopener noreferrer" title="WhatsApp Contact" 
               className="w-9 h-9 rounded-full bg-black border border-blue-500/50 flex items-center justify-center text-blue-400 hover:bg-blue-600 hover:text-white hover:scale-110 transition-all duration-300 shadow-[0_0_10px_rgba(30,58,138,0.3)] hover:shadow-[0_0_20px_rgba(59,130,246,0.6)]">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
            </a>
          </div>

{languageLink && (
            <Link
              href={languageLink.href}
              hrefLang={languageLink.lang}
              lang={languageLink.lang}
              className="px-3 py-2 rounded-xl bg-[#000000] border border-blue-500/50 text-blue-400 text-xs font-bold hover:bg-blue-600/20 transition flex items-center gap-1.5 shadow-[0_0_10px_rgba(30,58,138,0.3)]"
              title={locale === "ar" ? "View this page in English" : "View this page in Arabic"}
            >
              <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
              <span>{locale === "ar" ? "English" : "عربي"}</span>
            </Link>
          )}

          <Link
            href={getLocalizedPath("/contact")}
            title={t.Navbar.contactUs}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#000000] border border-blue-500/50 text-blue-400 text-sm font-semibold hover:bg-blue-600/20 transition shadow-[0_0_15px_rgba(30,58,138,0.3)]"
          >
            <span className="text-blue-400">{locale === "ar" ? "←" : "→"}</span>
            <span>{t.Navbar.contactUs}</span>
          </Link>

          <button
            onClick={() => {
              setIsSearchOpen(!isSearchOpen);
              if (isMenuOpen) setIsMenuOpen(false);
            }}
            aria-label={locale === "ar" ? "بحث في الموقع" : "Search the site"}
            title={locale === "ar" ? "البحث" : "Search"}
            className="p-2 rounded-xl bg-[#000000] border border-blue-500/50 text-blue-400 hover:bg-blue-600/10 transition flex items-center justify-center shadow-[0_0_10px_rgba(30,58,138,0.3)]"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>

        </div>

        <Link href={getLocalizedPath("/")} title={t.Navbar.agencyName} className={`flex items-center gap-3 group ${isEnglish ? "flex-row-reverse" : ""}`}>
          <div className={`hidden sm:block ${isEnglish ? "text-left" : "text-right"}`}>
            <span className="block text-xs text-blue-400 font-bold tracking-widest">{t.Navbar.agencyName}</span>
            <span className="block text-[10px] text-gray-300">{t.Navbar.agencySub}</span>
          </div>
          <div className="relative w-20 h-20 rounded-full overflow-hidden bg-[#000000] flex items-center justify-center shadow-[0_0_30px_rgba(30,58,138,0.8)] group-hover:shadow-[0_0_45px_rgba(59,130,246,1)] transition duration-300 border border-blue-500/40">
            <Image
              src="/logo.webp"
              alt="Unique Agency Logo"
              title="Unique Agency Logo"
              width={80}
              height={80}
              className="w-full h-full object-cover"
              priority
            />
          </div>
        </Link>

      </div>

      {isSearchOpen && (
        <div className="bg-[#000000]/98 border-b border-blue-600/40 px-4 py-6 shadow-2xl transition-all animate-fadeIn">
          <div className="max-w-3xl mx-auto flex items-center gap-3">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.Navbar.searchPlaceholder}
              title={t.Navbar.searchPlaceholder}
              className="w-full px-5 py-3 rounded-xl bg-[#000000] border border-blue-500/50 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 shadow-inner text-sm"
              autoFocus
            />
            <button
              onClick={() => setIsSearchOpen(false)}
              title={t.Navbar.cancel}
              className="px-6 py-3 rounded-xl bg-blue-600 text-white font-bold text-sm hover:bg-blue-500 transition shadow-[0_0_20px_rgba(30,58,138,0.6)]"
            >
              {t.Navbar.cancel}
            </button>
          </div>
        </div>
      )}

      {isMenuOpen && (
        <div className="bg-[#000000]/98 border-b border-blue-600/50 py-8 px-6 shadow-2xl transition-all animate-fadeIn max-h-[calc(100dvh-5rem)] overflow-y-auto overscroll-contain">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            
            <div>
              <h3 className="text-blue-400 font-bold text-lg mb-4 border-b border-blue-500/30 pb-2 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                {t.Navbar.servicesTitle}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {servicesList.map((service) => (
                  <Link
                    key={service.slug}
                    href={service.path}
                    title={service.name}
                    onClick={() => setIsMenuOpen(false)}
                    className="p-3 rounded-xl bg-[#000000] border border-blue-500/30 text-gray-200 hover:text-blue-400 hover:border-blue-500 transition flex items-center justify-between group shadow-sm"
                  >
                    <span className="text-sm font-medium">{service.name}</span>
                    <span className="text-blue-400 group-hover:-translate-x-1 transition">{locale === "ar" ? "←" : "→"}</span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="lg:border-r lg:border-blue-500/30 lg:pr-8">
              <h3 className="text-blue-400 font-bold text-lg mb-4 border-b border-blue-500/30 pb-2 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                {t.Navbar.mainMenu}
              </h3>
              <ul className="space-y-3 font-semibold">
                <li>
                  <Link href={getLocalizedPath("/")} title={t.Navbar.home} onClick={() => setIsMenuOpen(false)} className="flex items-center gap-3 text-gray-200 hover:text-blue-400 transition py-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                    {t.Navbar.home}
                  </Link>
                </li>
                <li>
                  <Link href={getLocalizedPath("/portfolio")} title={t.Navbar.portfolio} onClick={() => setIsMenuOpen(false)} className="flex items-center gap-3 text-gray-200 hover:text-blue-400 transition py-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                    {t.Navbar.portfolio}
                  </Link>
                </li>
                <li>
                  <Link href={getLocalizedPath("/case-studies")} title={locale === "ar" ? "دراسات الحالة" : "Case Studies"} onClick={() => setIsMenuOpen(false)} className="flex items-center gap-3 text-gray-200 hover:text-blue-400 transition py-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                    {locale === "ar" ? "دراسات الحالة" : "Case Studies"}
                  </Link>
                </li>
                <Link href={getLocalizedPath("/media")} title={t.Navbar.media} onClick={() => setIsMenuOpen(false)} className="flex items-center gap-3 text-gray-200 hover:text-blue-400 transition py-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                    {t.Navbar.media}
                  </Link>
                <li>
                  <Link href={getLocalizedPath("/pricing")} title={locale === "ar" ? "الباقات" : "Pricing"} onClick={() => setIsMenuOpen(false)} className="flex items-center gap-3 text-gray-200 hover:text-blue-400 transition py-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                    {locale === "ar" ? "الباقات والعروض" : "Pricing Packages"}
                  </Link>
                </li>
                <li>
                  <Link href={getLocalizedPath("/blog")} title={t.Navbar.blog} onClick={() => setIsMenuOpen(false)} className="flex items-center gap-3 text-gray-200 hover:text-blue-400 transition py-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                    {t.Navbar.blog}
                  </Link>
                </li>
                <li>
                  <Link href={getLocalizedPath("/contact")} title={t.Navbar.contactUs} onClick={() => setIsMenuOpen(false)} className="flex items-center gap-3 text-gray-200 hover:text-blue-400 transition py-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                    {t.Navbar.contactUs}
                  </Link>
                </li>
                <li>
                  <Link href={getLocalizedPath("/about")} title={t.Navbar.about} onClick={() => setIsMenuOpen(false)} className="flex items-center gap-3 text-gray-200 hover:text-blue-400 transition py-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                    {t.Navbar.about}
                  </Link>
                </li>
              </ul>
              
              
              <div className="mt-8 flex flex-wrap lg:hidden items-center gap-3">
                <a href="https://www.facebook.com/uniquews?locale=ar_AR" target="_blank" rel="noopener noreferrer" title="Facebook - Unique Agency" className="w-10 h-10 rounded-full bg-black border border-blue-500/50 flex items-center justify-center text-blue-400 hover:bg-blue-600 hover:text-white transition">
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"></path></svg>
                </a>
                <a href="https://www.instagram.com/unique.ws_" target="_blank" rel="noopener noreferrer" title="Instagram - Unique Agency" className="w-10 h-10 rounded-full bg-black border border-blue-500/50 flex items-center justify-center text-blue-400 hover:bg-blue-600 hover:text-white transition">
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                </a>
                <a href="https://www.tiktok.com/@unique.ws" target="_blank" rel="noopener noreferrer" title="TikTok - Unique Agency" className="w-10 h-10 rounded-full bg-black border border-blue-500/50 flex items-center justify-center text-blue-400 hover:bg-blue-600 hover:text-white transition">
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></svg>
                </a>
                <a href="https://www.linkedin.com/in/unique-company-51b146153/" target="_blank" rel="noopener noreferrer" title="LinkedIn - Unique Agency" className="w-10 h-10 rounded-full bg-black border border-blue-500/50 flex items-center justify-center text-blue-400 hover:bg-blue-600 hover:text-white transition">
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"></path><circle cx="4" cy="4" r="2"></circle></svg>
                </a>
                <a href="https://www.youtube.com/@unique_ws/shorts" target="_blank" rel="noopener noreferrer" title="YouTube Channel" className="w-10 h-10 rounded-full bg-black border border-blue-500/50 flex items-center justify-center text-blue-400 hover:bg-blue-600 hover:text-white transition">
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M22.54 6.42a2.78 2.78 0 00-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 00-1.94 2A29 29 0 001 11.75a29 29 0 00.46 5.33 2.78 2.78 0 001.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 001.94-2 29 29 0 00.46-5.33 29 29 0 00-.46-5.33z"></path><path d="M9.75 15.02l5.75-3.27-5.75-3.27v6.54z"></path></svg>
                </a>
                <a href="https://wa.me/201270506511" target="_blank" rel="noopener noreferrer" title="WhatsApp Contact" className="w-10 h-10 rounded-full bg-black border border-blue-500/50 flex items-center justify-center text-blue-400 hover:bg-blue-600 hover:text-white transition">
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
                </a>
              </div>

            </div>

          </div>
        </div>
      )}

    </header>
  );
}