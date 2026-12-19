"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { GieoLogo } from "@/components/ui/GieoLogo";
import type { NavigationItem } from "@/data/site-appearance";
import type { Locale } from "@/types";

export function Header({
  locale,
  logoUrl,
  navItems,
}: {
  locale: Locale;
  logoUrl: string;
  navItems: NavigationItem[];
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  const isDetailPage =
    (pathname.startsWith("/projects/") && pathname !== "/projects") ||
    (pathname.startsWith("/insights/") && pathname !== "/insights") ||
    (pathname.startsWith("/services/") && pathname !== "/services");

  const hasDarkHero =
    pathname === "/" ||
    pathname === "/about" ||
    pathname === "/advisory" ||
    pathname === "/services" ||
    pathname.startsWith("/services/") ||
    pathname === "/projects" ||
    pathname === "/insights" ||
    pathname === "/careers" ||
    pathname === "/contact" ||
    pathname === "/start-a-project";
  const lightHeaderText = hasDarkHero || scrolled;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`${
        hasDarkHero ? "fixed inset-x-0 top-0" : "sticky top-0"
      } z-50 border-b motion-safe:transition-colors ${
        scrolled ? "border-white/20 bg-[#1f283a] shadow-xs" : "border-transparent bg-transparent"
      } ${
        lightHeaderText ? "text-white" : "text-gieo-black"
      }`}
    >
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 ${
          isDetailPage ? "h-14" : "h-20"
        }`}
      >
        <Link href="/" className="flex items-center gap-3">
          <GieoLogo
            src={logoUrl}
            variant={lightHeaderText ? "light" : "dark"}
            className={isDetailPage ? "h-13" : "h-16"}
          />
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
                className={`text-sm font-medium underline-offset-4 hover:underline ${
                  isActive ? "underline" : ""
                }`}
              >
                {locale === "vi" ? item.vi : item.en}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="hidden lg:flex">
          <Link
            href="/start-a-project"
            className={`rounded-full px-5 py-2.5 text-sm font-semibold shadow-sm transition-colors ${
              lightHeaderText
                ? "bg-white text-gieo-blue hover:bg-gieo-pastel"
                : "bg-gieo-blue text-white hover:bg-gieo-navy"
            }`}
          >
            {locale === "vi" ? "Bắt đầu dự án" : "Start a Project"}
          </Link>
        </div>

        {/* Mobile Toggle */}
        <div className="flex items-center lg:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Menu"
            className="rounded-lg p-2 hover:bg-slate-500/15"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          className={`border-t px-4 pb-6 pt-4 lg:hidden ${
            scrolled ? "border-white/20" : "border-slate-200 bg-white text-gieo-black shadow-xs"
          }`}
        >
          <div className="flex flex-col space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-base font-medium hover:bg-slate-500/15"
              >
                {locale === "vi" ? item.vi : item.en}
              </Link>
            ))}
            <Link
              href="/start-a-project"
              onClick={() => setMobileOpen(false)}
              className={`mt-2 rounded-full px-5 py-3 text-center text-sm font-semibold transition-colors ${
                scrolled
                  ? "bg-white text-gieo-blue hover:bg-gieo-pastel"
                  : "bg-gieo-blue text-white hover:bg-gieo-navy"
              }`}
            >
              {locale === "vi" ? "Bắt đầu dự án" : "Start a Project"}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
