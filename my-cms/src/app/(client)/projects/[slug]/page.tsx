import { CmsImage } from "@/components/ui/CmsImage";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Briefcase, Calendar, MapPin, User } from "lucide-react";
import { getServerLocale } from "@/lib/i18n";
import { postService } from "@/services/post.service";
import { getPageSectionOverrides } from "@/lib/page-content";
import { DetailShareBar } from "@/components/client/DetailShareBar";
import { SidebarAds, type SidebarAdItem } from "@/components/client/SidebarAds";

export const dynamic = "force-dynamic";

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await postService.getPublishedPostBySlug(slug);
  if (!project || project.type !== "PROJECT") {
    notFound();
  }

  const locale = await getServerLocale();
  const isVi = locale === "vi";

  const [{ items: related }, projectsOv] = await Promise.all([
    postService.listPosts({
      type: "PROJECT",
      status: "PUBLISHED",
      limit: 6,
      lite: true,
    }),
    getPageSectionOverrides("projects"),
  ]);

  const relatedProjects = related.filter((p) => p.id !== project.id).slice(0, 5);
  const title = isVi ? project.titleVi : project.titleEn;
  const excerpt = isVi ? project.excerptVi : project.excerptEn;
  const content = isVi ? project.contentVi : project.contentEn;
  const categoryName = (isVi ? project.categoryNameVi : project.categoryNameEn) ?? "Project";

  const adsRaw = isVi
    ? projectsOv.ADS?.items?.vi
    : projectsOv.ADS?.items?.en || projectsOv.ADS?.items?.vi;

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
        {project.featuredImageUrl && (
          <>
            <CmsImage
              fill
              sizes="100vw"
              loading="eager"
              fetchPriority="high"
              src={project.featuredImageUrl}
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
            href="/projects"
            className="inline-flex items-center gap-1.5 font-medium text-slate-600 hover:text-[#1240FF]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {isVi ? "Danh mục dự án" : "Projects"}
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
        {/* Left: Main Case Study Card */}
        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-10">
          {/* Project Facts Header */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#071D42] font-display text-sm font-bold text-[#00C9EF]">
                G
              </div>
              <div>
                <div className="text-sm font-bold text-[#050C19]">
                  GIEO &amp; Partner Case Study
                </div>
                {(isVi ? project.roleVi : project.roleEn) && (
                  <div className="text-xs text-slate-500">
                    {isVi ? project.roleVi : project.roleEn}
                  </div>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
              {project.timeline && (
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-slate-400" />
                  {project.timeline}
                </span>
              )}
              {project.location && (
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-slate-400" />
                  {project.location}
                </span>
              )}
            </div>
          </div>

          {/* Sapo / Excerpt Callout Box */}
          {excerpt && (
            <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-5 text-sm italic leading-relaxed text-slate-700 sm:text-base">
              {excerpt}
            </div>
          )}

          {/* Facts Strip */}
          {(project.clientName || project.partnerName || project.roleVi) && (
            <div className="mt-6 grid gap-3 rounded-xl border border-slate-100 bg-slate-50/60 p-4 text-xs sm:grid-cols-3">
              <div>
                <div className="text-slate-400">{isVi ? "Lĩnh vực" : "Field"}</div>
                <div className="mt-0.5 font-semibold text-[#050C19]">{categoryName}</div>
              </div>
              {(isVi ? project.roleVi : project.roleEn) && (
                <div>
                  <div className="text-slate-400">{isVi ? "Vai trò GIEO" : "Our Role"}</div>
                  <div className="mt-0.5 flex items-center gap-1 font-semibold text-[#050C19]">
                    <User className="h-3.5 w-3.5 text-[#1240FF]" />
                    {isVi ? project.roleVi : project.roleEn}
                  </div>
                </div>
              )}
              {project.location && (
                <div>
                  <div className="text-slate-400">{isVi ? "Địa điểm" : "Location"}</div>
                  <div className="mt-0.5 font-semibold text-[#050C19]">{project.location}</div>
                </div>
              )}
            </div>
          )}

          {/* Featured Image */}
          {project.featuredImageUrl && (
            <div className="mt-7 overflow-hidden rounded-xl border border-slate-200">
              <img
                loading="lazy"
                decoding="async"
                src={project.featuredImageUrl}
                alt={title}
                className="w-full object-cover"
              />
            </div>
          )}

          {/* Body Content */}
          <div className="mt-7 whitespace-pre-line text-base leading-relaxed text-slate-700">
            {content}
          </div>

          {/* Closing CTA inside Card */}
          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-xl bg-[#071D42] p-6 text-white sm:flex-row sm:items-center">
            <div>
              <div className="font-display text-lg font-bold">
                {isVi ? "Bạn có một dự án cần phát triển?" : "Have a project in mind?"}
              </div>
              <p className="mt-1 text-xs text-slate-300">
                {isVi
                  ? "Hãy cùng GIEO trao đổi về mục tiêu và cách biến ý tưởng thành hiện thực."
                  : "Let’s discuss your goals and how to bring your idea to life."}
              </p>
            </div>
            <Link
              href="/start-a-project"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#00C9EF] px-5 py-2.5 text-xs font-bold text-[#050C19] hover:bg-white"
            >
              {isVi ? "Hợp tác cùng GIEO" : "Start a project"}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </article>

        {/* Right: Sticky Sidebar (Related Projects + Ads) */}
        <aside className="space-y-6 lg:sticky lg:top-24">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2 font-display text-sm font-bold text-[#071D42]">
                <Briefcase className="h-4 w-4 text-[#1240FF]" />
                <span>{isVi ? "Dự án liên quan" : "Related Projects"}</span>
              </div>
              <span className="rounded-full bg-[#071D42] px-2 py-0.5 text-[11px] font-bold text-white">
                {relatedProjects.length} {isVi ? "dự án" : "items"}
              </span>
            </div>

            <div className="mt-4 space-y-3">
              {relatedProjects.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/projects/${rel.slug}`}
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
                      {(isVi ? rel.categoryNameVi : rel.categoryNameEn) ?? "Project"}
                    </div>
                    <h3 className="mt-0.5 line-clamp-2 text-xs font-bold text-[#050C19] group-hover:text-[#1240FF]">
                      {isVi ? rel.titleVi : rel.titleEn}
                    </h3>
                    {rel.timeline && (
                      <div className="mt-1 text-[10px] text-slate-400">{rel.timeline}</div>
                    )}
                  </div>
                </Link>
              ))}
            </div>

            <Link
              href="/projects"
              className="mt-4 flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 py-2.5 text-xs font-semibold text-[#071D42] transition-colors hover:bg-[#071D42] hover:text-white"
            >
              <span>{isVi ? "Xem dự án khác" : "View all projects"}</span>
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
