import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  Briefcase,
  Database,
  FileText,
  Globe,
  Images,
  Mail,
  Newspaper,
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
    mediaRes,
    inquiriesRes,
    appsRes,
  ] = await Promise.all([
    getSession(),
    postService.listPosts({ limit: 7 }),
    supabase.from("gieo_media").select("*", { count: "exact", head: true }),
    supabase.from("gieo_inquiries").select("*", { count: "exact", head: true }),
    supabase
      .from("gieo_job_applications")
      .select("*", { count: "exact", head: true }),
  ]);

  const mediaCount = mediaRes.count ?? 0;
  const inboxCount = (inquiriesRes.count ?? 0) + (appsRes.count ?? 0);
  const publishedCount = recentPosts.filter((p) => p.status === "PUBLISHED").length;

  const stats = [
    {
      label: "Bài viết & Dự án",
      value: `${totalPosts} (${publishedCount} công khai)`,
      icon: FileText,
      tone: "bg-[#D5E9FC]/70 text-[#1240FF]",
    },
    {
      label: "Thư viện Media (R2)",
      value: mediaCount,
      icon: Images,
      tone: "bg-cyan-50 text-cyan-700",
    },
    {
      label: "Yêu cầu & Ứng tuyển",
      value: inboxCount,
      icon: Mail,
      tone: "bg-slate-100 text-[#071D42]",
    },
  ];

  const shortcuts = [
    {
      href: "/posts",
      title: "Bài viết & Dự án",
      detail: "Soạn, sửa và xuất bản nội dung song ngữ VI/EN",
      icon: Newspaper,
    },
    {
      href: "/media",
      title: "Thư viện Media (R2)",
      detail: "Tải ảnh và video lên Cloudflare R2",
      icon: Images,
    },
    {
      href: "/categories",
      title: "Danh mục",
      detail: "Phân loại dự án, bài viết và lĩnh vực",
      icon: Database,
    },
    {
      href: "/settings",
      title: "Video Hero & Hộp thư",
      detail: "Cấu hình video trang chủ, xem yêu cầu tư vấn & CV",
      icon: Globe,
    },
    ...(session?.role === "ADMIN"
      ? [
          {
            href: "/users",
            title: "Tài khoản",
            detail: "Cấp và quản lý quyền biên tập CMS",
            icon: Users,
          },
        ]
      : []),
  ];

  return (
    <div className="mx-auto max-w-[82rem] space-y-5 pb-6 sm:space-y-6">
      {/* Hero Banner */}
      <header className="gieo-hero-bg relative isolate overflow-hidden rounded-2xl px-6 py-8 text-white sm:px-9 sm:py-10">
        <div className="relative max-w-xl">
          <p className="mb-3 flex items-center gap-2.5 text-xs font-semibold tracking-wide text-[#00C9EF]">
            <span className="h-px w-6 bg-[#00C9EF]" aria-hidden />
            <span>Xin chào, {session?.name ?? "Admin"}</span>
          </p>
          <h1 className="font-display text-3xl font-semibold tracking-tight sm:text-5xl">
            Tổng quan quản trị
          </h1>
          <a
            href="#noi-dung-gan-day"
            className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#00C9EF] px-4 text-xs font-bold text-[#050C19] transition-colors hover:bg-white"
          >
            Chọn nội dung để biên tập <ArrowDown className="h-4 w-4" aria-hidden />
          </a>
        </div>
      </header>

      {/* 3-Column Joined Stats Strip */}
      <dl
        aria-label="Tình trạng website"
        className="grid rounded-xl border border-slate-200 bg-white sm:grid-cols-3"
      >
        {stats.map(({ label, value, icon: Icon, tone }) => (
          <div
            key={label}
            className="flex min-w-0 items-center gap-3.5 border-b border-slate-200 px-5 py-4 last:border-b-0 sm:border-r sm:border-b-0 sm:last:border-r-0"
          >
            <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-lg ${tone}`}>
              <Icon className="h-[18px] w-[18px]" aria-hidden />
            </span>
            <div>
              <dt className="text-xs text-slate-500">{label}</dt>
              <dd className="mt-0.5 font-display text-xl font-bold tracking-tight text-[#071D42] tabular-nums">
                {value}
              </dd>
            </div>
          </div>
        ))}
      </dl>

      {/* 2-Column Content & Shortcuts */}
      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)] lg:gap-6">
        <section
          id="noi-dung-gan-day"
          className="min-w-0 scroll-mt-4 rounded-xl border border-slate-200 bg-white"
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
              href="/posts"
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
                      href="/posts"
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
              Chưa có bài viết nào. Hãy chạy schema.sql trên Supabase hoặc tạo mới trong mục Bài viết &amp; Dự án.
            </p>
          )}
        </section>

        <section className="min-w-0 rounded-xl border border-slate-200 bg-white">
          <div className="border-b border-slate-200 px-5 py-4">
            <h2 className="font-display text-lg font-bold text-[#071D42]">
              Truy cập nhanh
            </h2>
          </div>
          <ul className="space-y-2 p-3 sm:p-4">
            {shortcuts.map(({ title, detail, icon: Icon, href }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="group flex items-start gap-3 rounded-xl border border-slate-200/80 p-3.5 transition-colors hover:border-[#1240FF]/40 hover:bg-[#D5E9FC]/20"
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[#071D42] text-[#00C9EF]">
                    <Icon className="h-4 w-4" aria-hidden />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-semibold text-[#050C19] group-hover:text-[#1240FF]">
                      {title}
                    </div>
                    <div className="mt-0.5 text-xs text-slate-500">{detail}</div>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
