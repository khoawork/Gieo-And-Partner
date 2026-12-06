"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, Search, X, Globe } from "lucide-react";
import { GieoLogo } from "@/components/ui/GieoLogo";
import type { Locale } from "@/types";

export function Header({ locale }: { locale: Locale }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const hasDarkHero =
    pathname === "/" ||
    pathname === "/about" ||
    pathname === "/services" ||
    pathname.startsWith("/services/") ||
    pathname === "/projects" ||
    pathname === "/insights" ||
    pathname === "/careers" ||
    pathname === "/contact" ||
    pathname === "/start-a-project";
  const isTransparent = hasDarkHero && !scrolled && !mobileOpen;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navItems = [
    { href: "/", vi: "Trang chủ", en: "Home" },
    { href: "/about", vi: "Giới thiệu", en: "About Us" },
    { href: "/services", vi: "Lĩnh vực", en: "Services" },
    { href: "/projects", vi: "Dự án", en: "Projects" },
    { href: "/insights", vi: "Tin tức", en: "Insights" },
    { href: "/careers", vi: "Tuyển dụng", en: "Careers" },
    { href: "/contact", vi: "Liên hệ", en: "Contact" },
  ];

  const switchLocale = (next: Locale) => {
    document.cookie = `gieo_locale=${next}; path=/; max-age=31536000; SameSite=Lax`;
    router.refresh();
  };

  return (
    <header
      className={`${
        hasDarkHero ? "fixed inset-x-0 top-0" : "sticky top-0"
      } z-50 transition-all duration-300 ${
        isTransparent
          ? "border-b border-transparent bg-transparent text-white"
          : "border-b border-slate-200/80 bg-white/95 text-[#050C19] shadow-xs backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <GieoLogo variant={isTransparent ? "light" : "dark"} className="h-8" />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium transition-colors ${
                  isTransparent
                    ? isActive
                      ? "text-[#00C9EF]"
                      : "text-white/90 hover:text-[#00C9EF]"
                    : isActive
                      ? "text-[#1240FF]"
                      : "text-[#050C19] hover:text-[#1240FF]"
                }`}
              >
                {locale === "vi" ? item.vi : item.en}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/search"
            aria-label="Search"
            className={`rounded-lg p-2 transition-colors ${
              isTransparent
                ? "text-white/85 hover:bg-white/10 hover:text-white"
                : "text-slate-600 hover:bg-slate-100 hover:text-[#050C19]"
            }`}
          >
            <Search className="h-4 w-4" />
          </Link>

          <div
            className={`flex items-center rounded-full border p-0.5 text-xs font-semibold ${
              isTransparent
                ? "border-white/25 bg-white/10"
                : "border-slate-200 bg-slate-50"
            }`}
          >
            <button
              type="button"
              onClick={() => switchLocale("vi")}
              className={`rounded-full px-2.5 py-1 transition-colors ${
                locale === "vi"
                  ? isTransparent
                    ? "bg-white text-[#050C19]"
                    : "bg-[#050C19] text-white"
                  : isTransparent
                    ? "text-white/80 hover:text-white"
                    : "text-slate-600 hover:text-[#050C19]"
              }`}
            >
              VI
            </button>
            <button
              type="button"
              onClick={() => switchLocale("en")}
              className={`rounded-full px-2.5 py-1 transition-colors ${
                locale === "en"
                  ? isTransparent
                    ? "bg-white text-[#050C19]"
                    : "bg-[#050C19] text-white"
                  : isTransparent
                    ? "text-white/80 hover:text-white"
                    : "text-slate-600 hover:text-[#050C19]"
              }`}
            >
              EN
            </button>
          </div>

          <Link
            href="/start-a-project"
            className={`rounded-full px-5 py-2.5 text-sm font-semibold shadow-sm transition-all ${
              isTransparent
                ? "bg-white text-[#050C19] hover:bg-[#00C9EF]"
                : "bg-[#1240FF] text-white hover:bg-[#071D42]"
            }`}
          >
            {locale === "vi" ? "Bắt đầu dự án" : "Start a Project"}
          </Link>
        </div>

        {/* Mobile Toggle */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={() => switchLocale(locale === "vi" ? "en" : "vi")}
            className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-semibold ${
              isTransparent
                ? "border-white/30 text-white"
                : "border-slate-200 text-[#050C19]"
            }`}
          >
            <Globe className="h-3.5 w-3.5" />
            {locale.toUpperCase()}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Menu"
            className={`rounded-lg p-2 ${
              isTransparent
                ? "text-white hover:bg-white/10"
                : "text-[#050C19] hover:bg-slate-100"
            }`}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 pb-6 pt-4 text-[#050C19] lg:hidden">
          <div className="flex flex-col space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-base font-medium text-[#050C19] hover:bg-[#D5E9FC]/40"
              >
                {locale === "vi" ? item.vi : item.en}
              </Link>
            ))}
            <Link
              href="/search"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2.5 text-base font-medium text-slate-600 hover:bg-slate-100"
            >
              {locale === "vi" ? "Tìm kiếm" : "Search"}
            </Link>
            <Link
              href="/start-a-project"
              onClick={() => setMobileOpen(false)}
              className="mt-2 rounded-full bg-[#1240FF] px-5 py-3 text-center text-sm font-semibold text-white"
            >
              {locale === "vi" ? "Bắt đầu dự án" : "Start a Project"}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
