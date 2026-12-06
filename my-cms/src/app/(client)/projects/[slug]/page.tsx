import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Calendar, MapPin, User } from "lucide-react";
import { getServerLocale } from "@/lib/i18n";
import { postService } from "@/services/post.service";

export const dynamic = "force-dynamic";

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await postService.getPostBySlug(slug);
  if (!project || project.type !== "PROJECT") {
    notFound();
  }

  const locale = await getServerLocale();
  const isVi = locale === "vi";

  const { items: related } = await postService.listPosts({
    type: "PROJECT",
    status: "PUBLISHED",
    limit: 4,
  });
  const relatedFiltered = related.filter((p) => p.id !== project.id).slice(0, 3);

  return (
    <div>
      {/* P03.1 Hero */}
      <section className="gieo-hero-bg py-20 text-white">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#00C9EF] hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            {isVi ? "Tất cả dự án" : "All projects"}
          </Link>
          <h1 className="mt-5 font-display text-3xl font-bold sm:text-5xl">
            {isVi ? project.titleVi : project.titleEn}
          </h1>
          {(isVi ? project.excerptVi : project.excerptEn) && (
            <p className="mt-4 max-w-3xl text-lg text-slate-200">
              {isVi ? project.excerptVi : project.excerptEn}
            </p>
          )}
        </div>
      </section>

      {/* Featured Visual */}
      {project.featuredImageUrl && (
        <div className="mx-auto -mt-8 max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
            <img
              src={project.featuredImageUrl}
              alt={isVi ? project.titleVi : project.titleEn}
              className="aspect-[16/9] w-full object-cover"
            />
          </div>
        </div>
      )}

      {/* P03.2 Facts + Content */}
      <section className="bg-white py-16">
        <div className="mx-auto grid max-w-5xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <aside className="space-y-5 rounded-2xl border border-slate-200 bg-slate-50 p-6 lg:col-span-4 lg:self-start">
            <h2 className="font-display text-xs font-bold uppercase tracking-widest text-[#1240FF]">
              {isVi ? "Thông tin dự án" : "Project Facts"}
            </h2>
            {project.categoryNameVi && (
              <div>
                <div className="text-xs text-slate-500">{isVi ? "Lĩnh vực" : "Category"}</div>
                <div className="mt-0.5 text-sm font-semibold text-[#050C19]">
                  {isVi ? project.categoryNameVi : project.categoryNameEn}
                </div>
              </div>
            )}
            {project.timeline && (
              <div className="flex items-start gap-2.5">
                <Calendar className="mt-0.5 h-4 w-4 text-[#1240FF]" />
                <div>
                  <div className="text-xs text-slate-500">{isVi ? "Thời gian" : "Timeline"}</div>
                  <div className="text-sm font-semibold text-[#050C19]">{project.timeline}</div>
                </div>
              </div>
            )}
            {project.location && (
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 text-[#1240FF]" />
                <div>
                  <div className="text-xs text-slate-500">{isVi ? "Địa điểm" : "Location"}</div>
                  <div className="text-sm font-semibold text-[#050C19]">{project.location}</div>
                </div>
              </div>
            )}
            {(isVi ? project.roleVi : project.roleEn) && (
              <div className="flex items-start gap-2.5">
                <User className="mt-0.5 h-4 w-4 text-[#1240FF]" />
                <div>
                  <div className="text-xs text-slate-500">{isVi ? "Vai trò" : "Our Role"}</div>
                  <div className="text-sm font-semibold text-[#050C19]">
                    {isVi ? project.roleVi : project.roleEn}
                  </div>
                </div>
              </div>
            )}
          </aside>

          <article className="prose prose-slate max-w-none whitespace-pre-line text-slate-700 lg:col-span-8">
            {isVi ? project.contentVi : project.contentEn}
          </article>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-[#071D42] py-16 text-white">
        <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <h2 className="font-display text-2xl font-bold">
              {isVi ? "Bạn có một dự án cần phát triển?" : "Have a project in mind?"}
            </h2>
            <p className="mt-1 text-sm text-slate-300">
              {isVi
                ? "Hãy cùng GIEO trao đổi về mục tiêu và cách biến ý tưởng thành hiện thực."
                : "Let’s discuss your goals and how to bring your idea to life."}
            </p>
          </div>
          <Link
            href="/start-a-project"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#00C9EF] px-6 py-3 text-sm font-bold text-[#050C19] hover:bg-white"
          >
            {isVi ? "Hợp tác cùng GIEO" : "Start a project"}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Related */}
      {relatedFiltered.length > 0 && (
        <section className="bg-white py-16">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl font-bold text-[#050C19]">
              {isVi ? "Dự án liên quan" : "Related Projects"}
            </h2>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {relatedFiltered.map((item) => (
                <Link
                  key={item.id}
                  href={`/projects/${item.slug}`}
                  className="rounded-xl border border-slate-200 p-5 hover:border-[#1240FF]"
                >
                  <div className="text-xs font-semibold text-[#1240FF]">
                    {isVi ? item.categoryNameVi : item.categoryNameEn}
                  </div>
                  <h3 className="mt-2 font-display font-bold text-[#050C19]">
                    {isVi ? item.titleVi : item.titleEn}
                  </h3>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
