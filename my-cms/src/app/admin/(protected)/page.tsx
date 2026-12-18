import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Clock,
  Database,
  FileText,
  FolderTree,
  History,
  LayoutTemplate,
  Mail,
  ShieldCheck,
  Users,
} from "lucide-react";
import { getSession } from "@/lib/auth";
import { supabase } from "@/lib/supabase";
import { postService } from "@/services/post.service";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const [
    session,
    { items: recentPosts, total: totalPosts },
    categoriesRes,
    mediaRes,
    inquiriesRes,
    appsRes,
    usersRes,
    recentInqRes,
  ] = await Promise.all([
    getSession(),
    postService.listPosts({ limit: 7, lite: true }),
    supabase.from("gieo_categories").select("*", { count: "exact", head: true }),
    supabase.from("gieo_media").select("*", { count: "exact", head: true }),
    supabase.from("gieo_inquiries").select("*", { count: "exact", head: true }),
    supabase
      .from("gieo_job_applications")
      .select("*", { count: "exact", head: true }),
    supabase.from("gieo_users").select("*", { count: "exact", head: true }),
    supabase
      .from("gieo_inquiries")
      .select("id, fullName, services, createdAt")
      .order("createdAt", { ascending: false })
      .limit(3),
  ]);

  const categoriesCount = categoriesRes.count ?? 0;
  const mediaCount = mediaRes.count ?? 0;
  const inboxCount = (inquiriesRes.count ?? 0) + (appsRes.count ?? 0);
  const usersCount = usersRes.count ?? 0;
  const publishedCount = recentPosts.filter((p) => p.status === "PUBLISHED").length;

  const statCards = [
    {
      label: "Bài viết & Dự án",
      value: String(totalPosts).padStart(2, "0"),
      statusText: `${publishedCount} công khai`,
      icon: FileText,
      href: "/admin/posts",
    },
    {
      label: "Chuyên mục",
      value: String(categoriesCount).padStart(2, "0"),
      statusText: "Đang hoạt động",
      icon: FolderTree,
      href: "/admin/categories",
    },
    {
      label: "Header & Footer",
      value: "02",
      statusText: "Logo & Menu",
      icon: LayoutTemplate,
      href: "/admin/header-footer",
    },
    {
      label: "Yêu cầu & Ứng tuyển",
      value: String(inboxCount).padStart(2, "0"),
      statusText: "Hộp thư khách hàng",
      icon: Mail,
      href: "/admin/settings",
    },
    {
      label: "Tài khoản quản trị",
      value: String(usersCount).padStart(2, "0"),
      statusText: "Phân quyền CMS",
      icon: Users,
      href: "/admin/users",
    },
    {
      label: "Trang nội dung",
      value: "09",
      statusText: "Biên tập trực tiếp",
      icon: Database,
      href: "/admin/pages/home",
    },
  ];

  const recentLogs = [
    ...recentPosts.slice(0, 3).map((p) => ({
      id: `post-${p.id}`,
      author: p.authorName || "Admin",
      action: `Cập nhật ${p.type === "PROJECT" ? "dự án" : "bài viết"}: ${p.titleVi}`,
      time: new Date(p.updatedAt).toLocaleDateString("vi-VN"),
      tag: p.status === "PUBLISHED" ? "Công khai" : "Bản nháp",
    })),
    ...(recentInqRes.data ?? []).map((inq) => ({
      id: `inq-${inq.id}`,
      author: inq.fullName,
      action: `Gửi yêu cầu tư vấn: ${inq.services}`,
      time: new Date(inq.createdAt).toLocaleDateString("vi-VN"),
      tag: "Hộp thư mới",
    })),
  ].slice(0, 5);

  return (
    <div className="mx-auto max-w-[82rem] space-y-6 pb-6">
      {/* Greeting Banner with Role Badge (inspired by LA_VIET) */}
      <header className="gieo-hero-bg relative isolate overflow-hidden rounded-2xl px-6 py-8 text-white sm:px-9 sm:py-10">
        <div className="relative flex flex-col justify-between gap-5 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <p className="mb-3 flex items-center gap-2.5 text-xs font-semibold uppercase tracking-wider text-[#00C9EF]">
              <span className="h-px w-6 bg-[#00C9EF]" aria-hidden />
              <span>KHÔNG GIAN QUẢN TRỊ GIEO &amp; PARTNER</span>
            </p>
            <h1 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
              Chào mừng, {session?.name ?? "Admin"}
            </h1>
            <p className="mt-2 text-xs leading-relaxed text-slate-200 sm:text-sm">
              Quản lý toàn bộ nội dung trang, dự án, tin tức, thư viện Cloudflare R2 và yêu cầu tư vấn.
            </p>
            <a
              href="#noi-dung-gan-day"
              className="mt-5 inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#00C9EF] px-4 text-xs font-bold text-[#050C19] transition-colors hover:bg-white"
            >
              Chọn nội dung để biên tập <ArrowDown className="h-4 w-4" aria-hidden />
            </a>
          </div>

          <div className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl border border-[#00C9EF]/40 bg-white/10 px-4 py-2 text-xs font-bold text-white backdrop-blur-md md:self-center">
            <ShieldCheck className="h-4 w-4 text-[#00C9EF]" />
            <span>Vai trò: {session?.role ?? "ADMIN"}</span>
          </div>
        </div>
      </header>

      {/* 6 Core Clickable Stats Cards (LA_VIET style) */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {statCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <Link
              key={stat.label}
              href={stat.href}
              className="group flex min-h-[132px] flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-all hover:border-[#1240FF]/50 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-[#D5E9FC]/40 text-[#1240FF] transition-colors group-hover:bg-[#1240FF] group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </div>
                <ArrowUpRight className="h-4 w-4 text-slate-400 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#1240FF]" />
              </div>

              <div className="mt-4">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  {stat.label}
                </div>
                <div className="mt-1 flex items-baseline justify-between">
                  <span className="font-display text-3xl font-bold tracking-tight text-[#050C19] tabular-nums">
                    {stat.value}
                  </span>
                  <span className="ml-2 truncate text-xs font-semibold text-[#1240FF]">
                    {stat.statusText}
                  </span>
                </div>
              </div>
            </Link>
          );
        })}
      </section>

      {/* Bottom Split: Recent Content (Left 8 cols) + Activity Logs (Right 4 cols) */}
      <div className="grid items-start gap-6 lg:grid-cols-12">
        <section
          id="noi-dung-gan-day"
          className="scroll-mt-4 rounded-2xl border border-slate-200 bg-white lg:col-span-8"
        >
          <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
            <div>
              <h2 className="font-display text-lg font-bold text-[#071D42]">
                Bài viết &amp; Dự án gần đây
              </h2>
              <p className="mt-0.5 text-xs text-slate-500">
                Mở danh sách để chỉnh sửa nội dung song ngữ VI / EN.
              </p>
            </div>
            <Link
              href="/admin/posts"
              className="text-xs font-semibold text-[#1240FF] hover:underline"
            >
              Xem tất cả
            </Link>
          </div>

          {recentPosts.length > 0 ? (
            <ul className="divide-y divide-slate-100 px-3 py-1.5">
              {recentPosts.map((post) => {
                const isPublished = post.status === "PUBLISHED";
                const Icon = post.type === "PROJECT" ? Briefcase : FileText;
                return (
                  <li key={post.id}>
                    <Link
                      href="/admin/posts"
                      className="group flex min-h-14 items-center gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-[#D5E9FC]/25"
                    >
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[#D5E9FC]/60 text-[#1240FF]">
                        <Icon className="h-4 w-4" aria-hidden />
                      </span>
                      <div className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-semibold text-[#050C19] group-hover:text-[#1240FF]">
                          {post.titleVi}
                        </span>
                        <span className="block truncate text-xs text-slate-500">
                          {post.type} · {post.categoryNameVi ?? "Chưa phân mục"}
                        </span>
                      </div>
                      <span
                        className={`flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${
                          isPublished
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden />
                        {isPublished ? "Công khai" : "Bản nháp"}
                      </span>
                      <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-[#1240FF]" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="px-5 py-8 text-sm text-slate-500">
              Chưa có bài viết nào.
            </p>
          )}
        </section>

        {/* Activity Logs Card (LA_VIET style) */}
        <section className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-4">
          <div>
            <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-3.5">
              <div className="flex items-center gap-2">
                <History className="h-4 w-4 text-[#1240FF]" />
                <h2 className="font-display text-base font-bold text-[#071D42]">
                  Hoạt động gần đây
                </h2>
              </div>
              <Link
                href="/admin/settings"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#1240FF] hover:underline"
              >
                <span>Hộp thư</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="space-y-3">
              {recentLogs.map((log) => (
                <div
                  key={log.id}
                  className="space-y-1 rounded-xl border border-slate-100 bg-slate-50/80 p-3 text-xs transition-colors hover:border-[#1240FF]/30 hover:bg-white"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-[#1240FF]">{log.author}</span>
                    <span className="inline-flex items-center gap-1 text-[11px] text-slate-400">
                      <Clock className="h-3 w-3" />
                      {log.time}
                    </span>
                  </div>
                  <p className="line-clamp-2 font-medium text-slate-700">
                    {log.action}
                  </p>
                  <span className="inline-block rounded-md border border-slate-200 bg-white px-2 py-0.5 text-[10px] font-bold text-[#071D42]">
                    {log.tag}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3.5 text-xs text-slate-500">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
              Hệ thống hoạt động bình thường
            </span>
            <span className="font-bold text-[#1240FF]">v1.0</span>
          </div>
        </section>
      </div>
    </div>
  );
}
