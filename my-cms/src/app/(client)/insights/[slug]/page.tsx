import { CmsImage } from "@/components/ui/CmsImage";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Calendar, Clock, Newspaper } from "lucide-react";
import { getServerLocale } from "@/lib/i18n";
import { postService } from "@/services/post.service";
import { getPageSectionOverrides } from "@/lib/page-content";
import { DetailShareBar } from "@/components/client/DetailShareBar";
import { SidebarAds, type SidebarAdItem } from "@/components/client/SidebarAds";

export const dynamic = "force-dynamic";

export default async function InsightDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await postService.getPublishedPostBySlug(slug);
  if (!post) notFound();

  const locale = await getServerLocale();
  const isVi = locale === "vi";

  const [{ items: related }, insightsOv] = await Promise.all([
    postService.listPosts({
      type: "INSIGHT",
      status: "PUBLISHED",
      limit: 6,
      lite: true,
    }),
    getPageSectionOverrides("insights"),
  ]);

  const relatedPosts = related.filter((p) => p.id !== post.id).slice(0, 5);
  const title = isVi ? post.titleVi : post.titleEn;
  const excerpt = isVi ? post.excerptVi : post.excerptEn;
  const content = isVi ? post.contentVi : post.contentEn;
  const categoryName = (isVi ? post.categoryNameVi : post.categoryNameEn) ?? "Insight";

  const wordCount = content.split(/\s+/).filter(Boolean).length;
  const readMinutes = Math.max(1, Math.ceil(wordCount / 200));

  const adsRaw = isVi
    ? insightsOv.ADS?.items?.vi
    : insightsOv.ADS?.items?.en || insightsOv.ADS?.items?.vi;

  let ads: SidebarAdItem[] = [
    {
      id: "ad-1",
      title: isVi ? "Khám phá các dự án của GIEO" : "Explore GIEO Projects",
      imageUrl: "",
      linkUrl: "/projects",
      variant: "overlay",
    },
    {
      id: "ad-2",
      title: isVi ? "Bắt đầu dự án cùng GIEO" : "Start a Project with GIEO",
      imageUrl: "",
      linkUrl: "/start-a-project",
      variant: "compact",
    },
  ];
  if (adsRaw) {
    try {
      const parsed = JSON.parse(adsRaw);
      if (Array.isArray(parsed)) ads = parsed;
    } catch {
      // keep default
    }
  }

  return (
    <div className="bg-slate-50 pb-20">
      {/* Editorial Banner Hero */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-[#050C19] py-16 text-white sm:py-24">
        {post.featuredImageUrl && (
          <>
            <CmsImage
              fill
              sizes="100vw"
              loading="eager"
              fetchPriority="high"
              src={post.featuredImageUrl}
              alt={title}
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-70"
            />
            <div className="pointer-events-none absolute inset-0 bg-black/25" />
          </>
        )}

        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-block rounded-full bg-[#071D42]/90 px-4 py-1 text-xs font-semibold text-[#00C9EF] backdrop-blur-xs">
            {categoryName}
          </span>
          <h1 className="mt-5 font-display text-3xl font-bold leading-tight text-white drop-shadow-sm sm:text-4xl lg:text-5xl">
            {title}
          </h1>
        </div>
      </section>

      {/* Breadcrumb + Share/Print Bar */}
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-5 sm:px-6 lg:px-8">
        <nav className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
          <Link
            href="/insights"
            className="inline-flex items-center gap-1.5 font-medium text-slate-600 hover:text-[#1240FF]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {isVi ? "Tin tức & Góc nhìn" : "News & Insights"}
          </Link>
          <span>/</span>
          <span className="font-medium text-slate-700">{categoryName}</span>
          <span>/</span>
          <span className="max-w-[240px] truncate text-slate-400">{title}</span>
        </nav>

        <DetailShareBar isVi={isVi} />
      </div>

      {/* 2-Column Editorial Layout */}
      <div className="mx-auto grid max-w-7xl items-start gap-8 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_340px] lg:px-8">
        {/* Left: Main Article Card */}
        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-10">
          {/* Author & Meta Header */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#071D42] font-display text-sm font-bold text-[#00C9EF]">
                {(post.authorName || "G").slice(0, 1).toUpperCase()}
              </div>
              <div>
                <div className="text-sm font-bold text-[#050C19]">
                  {post.authorName || "GIEO & Partner"}
                </div>
                <div className="text-xs text-slate-500">
                  Editorial · GIEO &amp; Partner
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4 text-xs text-slate-500">
              {post.publishedAt && (
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-slate-400" />
                  {new Date(post.publishedAt).toLocaleDateString(
                    isVi ? "vi-VN" : "en-US"
                  )}
                </span>
              )}
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-slate-400" />
                {readMinutes} {isVi ? "phút đọc" : "min read"}
              </span>
            </div>
          </div>

          {/* Sapo / Excerpt Callout Box */}
          {excerpt && (
            <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-5 text-sm italic leading-relaxed text-slate-700 sm:text-base">
              {excerpt}
            </div>
          )}

          {/* Featured Image */}
          {post.featuredImageUrl && (
            <div className="mt-7 overflow-hidden rounded-xl border border-slate-200">
              <img
                loading="lazy"
                decoding="async"
                src={post.featuredImageUrl}
                alt={title}
                className="w-full object-cover"
              />
            </div>
          )}

          {/* Body Content */}
          <div className="mt-7 whitespace-pre-line text-base leading-relaxed text-slate-700">
            {content}
          </div>
        </article>

        {/* Right: Sticky Sidebar (Related + Ads) */}
        <aside className="space-y-6 lg:sticky lg:top-24">
          {/* Related Posts Box */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2 font-display text-sm font-bold text-[#071D42]">
                <Newspaper className="h-4 w-4 text-[#1240FF]" />
                <span>{isVi ? "Tin tức & Góc nhìn khác" : "More Insights"}</span>
              </div>
              <span className="rounded-full bg-[#071D42] px-2 py-0.5 text-[11px] font-bold text-white">
                {relatedPosts.length} {isVi ? "bài" : "items"}
              </span>
            </div>

            <div className="mt-4 space-y-3">
              {relatedPosts.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/insights/${rel.slug}`}
                  className="group flex items-start gap-3 rounded-xl border border-slate-100 p-2.5 transition-colors hover:border-[#1240FF]/30 hover:bg-slate-50"
                >
                  <div className="h-14 w-16 shrink-0 overflow-hidden rounded-lg bg-[#071D42]">
                    {rel.featuredImageUrl ? (
                      <img
                        loading="lazy"
                        decoding="async"
                        src={rel.featuredImageUrl}
                        alt={isVi ? rel.titleVi : rel.titleEn}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="h-full w-full bg-gradient-to-br from-[#071D42] to-[#1240FF]" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-[11px] font-semibold text-[#1240FF]">
                      {(isVi ? rel.categoryNameVi : rel.categoryNameEn) ?? "Insight"}
                    </div>
                    <h3 className="mt-0.5 line-clamp-2 text-xs font-bold text-[#050C19] group-hover:text-[#1240FF]">
                      {isVi ? rel.titleVi : rel.titleEn}
                    </h3>
                    {rel.publishedAt && (
                      <div className="mt-1 text-[10px] text-slate-400">
                        {new Date(rel.publishedAt).toLocaleDateString(
                          isVi ? "vi-VN" : "en-US"
                        )}
                      </div>
                    )}
                  </div>
                </Link>
              ))}
            </div>

            <Link
              href="/insights"
              className="mt-4 flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 py-2.5 text-xs font-semibold text-[#071D42] transition-colors hover:bg-[#071D42] hover:text-white"
            >
              <span>{isVi ? "Xem tin tức khác" : "View all insights"}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Ads managed by Admin */}
          <SidebarAds ads={ads} isVi={isVi} />
        </aside>
      </div>
    </div>
  );
}
