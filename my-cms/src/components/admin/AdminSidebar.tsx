"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  FileText,
  Database,
  Globe,
  Users,
  LogOut,
  Menu,
  X,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  FolderTree,
  Palette,
  LayoutTemplate,
} from "lucide-react";
import { GieoLogo } from "@/components/ui/GieoLogo";
import { EDITABLE_PAGES } from "@/data/page-sections";
import type { AuthPayload, UserRole } from "@/types";

const roleLabels: Record<UserRole, string> = {
  ADMIN: "Quản trị viên",
  EDITOR: "Biên tập viên",
  AUTHOR: "Tác giả",
};

const navigation = [
  { href: "/admin", label: "Tổng quan", icon: LayoutDashboard },
  { href: "/admin/pages", label: "Trang nội dung", icon: FileText, isPagesGroup: true },
  { href: "/admin/posts", label: "Nội dung & Dự án", icon: Database },
  { href: "/admin/categories", label: "Chuyên mục", icon: FolderTree },
  { href: "/admin/header-footer", label: "Header & Footer", icon: LayoutTemplate },
  { href: "/admin/pages/branding", label: "Nhận diện & Chính sách", icon: Palette },
  { href: "/admin/settings", label: "Cài đặt & Hộp thư", icon: Globe },
  { href: "/admin/users", label: "Tài khoản", icon: Users, adminOnly: true },
];

function AdminNavigation({
  user,
  collapsed = false,
  onNavigate,
}: {
  user: AuthPayload;
  collapsed?: boolean;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  const router = useRouter();

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <>
      <nav
        aria-label="Điều hướng quản trị"
        className="min-h-0 flex-1 space-y-1 overflow-y-auto px-3 py-4"
      >
        {navigation.map(({ href, label, icon: Icon, adminOnly, isPagesGroup }) => {
          if (adminOnly && user.role !== "ADMIN") return null;
          const active = pathname === href;

          if (isPagesGroup) {
            if (collapsed) {
              return (
                <Link
                  key={href}
                  href="/admin/pages/home"
                  title={label}
                  className={`flex min-h-11 items-center justify-center rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    pathname.startsWith("/admin/pages/") && pathname !== "/admin/pages/branding"
                      ? "bg-[#071D42] text-white"
                      : "text-slate-700 hover:bg-slate-100 hover:text-[#1240FF]"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                </Link>
              );
            }

            return (
              <details
                key={href}
                open={
                  (pathname.startsWith("/admin/pages/") && pathname !== "/admin/pages/branding") ||
                  pathname === "/admin"
                }
              >
                <summary
                  className={`group flex min-h-11 cursor-pointer list-none items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors [&::-webkit-details-marker]:hidden ${
                    pathname.startsWith("/admin/pages/") && pathname !== "/admin/pages/branding"
                      ? "bg-[#D5E9FC]/50 text-[#1240FF]"
                      : "text-slate-700 hover:bg-slate-100 hover:text-[#1240FF]"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{label}</span>
                  <ChevronDown className="ml-auto h-4 w-4 transition-transform group-open:rotate-180" />
                </summary>
                <ul className="ml-5 mt-1 space-y-0.5 border-l border-slate-200 pl-2.5">
                  {EDITABLE_PAGES.filter((p) => p.slug !== "branding").map((p) => {
                    const pageActive = pathname === `/admin/pages/${p.slug}`;
                    return (
                      <li key={p.slug}>
                        <Link
                          href={`/admin/pages/${p.slug}`}
                          onClick={onNavigate}
                          className={`block rounded-md px-2.5 py-2 text-xs font-medium transition-colors ${
                            pageActive
                              ? "bg-[#071D42] text-white"
                              : "text-slate-600 hover:bg-slate-100 hover:text-[#1240FF]"
                          }`}
                        >
                          {p.name}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </details>
            );
          }

          return (
            <Link
              key={href}
              href={href}
              onClick={onNavigate}
              title={collapsed ? label : undefined}
              aria-current={active ? "page" : undefined}
              className={`flex min-h-11 items-center rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                collapsed ? "justify-center" : "gap-3"
              } ${
                active
                  ? "bg-[#071D42] text-white shadow-xs"
                  : "text-slate-700 hover:bg-slate-100 hover:text-[#1240FF]"
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" />
              {!collapsed && <span>{label}</span>}
            </Link>
          );
        })}
      </nav>

      <div className="flex shrink-0 items-center gap-2.5 border-t border-slate-200 p-3">
        <span
          aria-hidden
          className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#D5E9FC] text-sm font-bold text-[#071D42]"
        >
          {user.name.trim().slice(0, 1).toUpperCase() || "G"}
        </span>
        {!collapsed && (
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-[#050C19]">
              {user.name}
            </p>
            <p className="text-xs text-slate-500">{roleLabels[user.role]}</p>
          </div>
        )}
        <button
          type="button"
          onClick={handleLogout}
          aria-label="Đăng xuất"
          title="Đăng xuất"
          className="rounded-lg p-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-red-600"
        >
          <LogOut className="h-4 w-4" />
        </button>
      </div>
    </>
  );
}

export function AdminSidebar({ user, logoUrl }: { user: AuthPayload; logoUrl: string }) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={`hidden shrink-0 flex-col border-r border-slate-200 bg-white transition-all duration-300 lg:flex ${
        collapsed ? "w-20" : "w-64"
      }`}
    >
      <div className={`-mr-px flex h-16 shrink-0 items-center justify-between border-b border-white/20 bg-[#1f283a] text-white ${collapsed ? "px-2" : "px-4"}`}>
        <Link href="/admin" className="flex items-center gap-2.5 overflow-hidden">
          <GieoLogo
            src={logoUrl}
            variant="light"
            className={`shrink-0 ${collapsed ? "h-6 max-w-8" : "h-10 max-w-28"}`}
          />
          {!collapsed && (
            <span className="text-xs font-bold uppercase tracking-wider text-slate-100">
              CMS
            </span>
          )}
        </Link>
        <button
          type="button"
          onClick={() => setCollapsed(!collapsed)}
          title={collapsed ? "Mở rộng menu" : "Thu gọn menu"}
          className="rounded-lg p-1.5 text-slate-200 hover:bg-white/10 hover:text-white"
        >
          {collapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <ChevronLeft className="h-4 w-4" />
          )}
        </button>
      </div>
      <AdminNavigation user={user} collapsed={collapsed} />
    </aside>
  );
}

export function AdminMobileNav({ user, logoUrl }: { user: AuthPayload; logoUrl: string }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 64rem)");
    const closeOnDesktop = (e: MediaQueryListEvent) => {
      if (e.matches) setOpen(false);
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Mở menu quản trị"
        className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/20 text-white hover:bg-white/10 lg:hidden"
      >
        <Menu className="h-5 w-5" />
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-[#050C19]/45"
            onClick={() => setOpen(false)}
          />
          <div className="relative z-10 flex w-72 max-w-[calc(100%-2rem)] flex-col border-r border-slate-200 bg-white shadow-xl">
            <div className="flex h-16 shrink-0 items-center justify-between border-b border-white/20 bg-[#1f283a] px-4 text-white">
              <div className="flex items-center gap-2">
                <GieoLogo src={logoUrl} variant="light" className="h-10 max-w-28" />
                <span className="text-xs font-bold uppercase tracking-wider text-slate-100">
                  CMS
                </span>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Đóng menu"
                className="rounded-lg p-1.5 text-slate-200 hover:bg-white/10"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <AdminNavigation user={user} onNavigate={() => setOpen(false)} />
          </div>
        </div>
      )}
    </>
  );
}
