import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { getServerLocale } from "@/lib/i18n";
import { SERVICES_DATA } from "@/data/gieo-content";
import { postService } from "@/services/post.service";
import { ServiceIcon } from "@/components/ui/ServiceIcon";

export const dynamic = "force-dynamic";

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES_DATA.find((s) => s.slug === slug);
  if (!service) notFound();

  const locale = await getServerLocale();
  const isVi = locale === "vi";

  const { items: relatedProjects } = await postService.listPosts({
    type: "PROJECT",
    status: "PUBLISHED",
    categorySlug: service.slug,
    limit: 3,
  });

  return (
    <div>
      {/* Hero */}
      <section className="gieo-hero-bg flex min-h-[60vh] items-center text-white">
        <div className="mx-auto w-full max-w-7xl px-4 pb-14 pt-28 sm:px-6 sm:pb-16 sm:pt-32 lg:px-8">
          <div className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-[#00C9EF]">
            <ServiceIcon name={service.iconName} className="h-4 w-4" />
            <span>
              {service.code} / {isVi ? service.nameVi : service.nameEn}
            </span>
          </div>
          <h1 className="mt-5 font-display text-4xl font-bold sm:text-5xl">
            {isVi ? service.heroTitleVi : service.heroTitleEn}
          </h1>
          <p className="mt-4 max-w-3xl text-lg text-slate-200">
            {isVi ? service.descriptionVi : service.descriptionEn}
          </p>
          <div className="mt-8">
            <Link
              href={`/start-a-project?service=${service.slug}`}
              className="inline-flex items-center gap-2 rounded-full bg-[#00C9EF] px-7 py-3.5 text-sm font-bold text-[#050C19] hover:bg-white"
            >
              {isVi ? "Yêu cầu tư vấn" : "Request a consultation"}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold text-[#050C19]">
            {isVi ? "Năng lực chuyên môn" : "Capabilities"}
          </h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {service.capabilities.map((cap) => (
              <div
                key={cap.name}
                className="rounded-2xl border border-slate-200 p-6 transition-colors hover:border-[#1240FF]/40"
              >
                <CheckCircle2 className="h-5 w-5 text-[#1240FF]" />
                <h3 className="mt-3 font-display text-lg font-bold text-[#050C19]">
                  {cap.name}
                </h3>
                <p className="mt-2 text-sm text-slate-600">
                  {isVi ? cap.descriptionVi : cap.descriptionEn}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Approach & Deliverables */}
      <section className="bg-slate-50 py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="rounded-2xl border border-slate-200 bg-white p-8">
            <h3 className="font-display text-xl font-bold text-[#050C19]">
              {isVi ? "Phương pháp triển khai" : "Our Approach"}
            </h3>
            <div className="mt-6 flex flex-wrap items-center gap-2">
              {(isVi ? service.approachVi : service.approachEn).map((step, i, arr) => (
                <div key={step} className="flex items-center gap-2">
                  <span className="rounded-full bg-[#071D42] px-4 py-1.5 text-xs font-semibold text-white">
                    {i + 1}. {step}
                  </span>
                  {i < arr.length - 1 && <span className="text-slate-400">→</span>}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-8">
            <h3 className="font-display text-xl font-bold text-[#050C19]">
              {isVi ? "Sản phẩm bàn giao" : "Deliverables"}
            </h3>
            <p className="mt-4 leading-relaxed text-slate-600">
              {isVi ? service.deliverablesVi : service.deliverablesEn}
            </p>
          </div>
        </div>
      </section>

      {/* Related Projects */}
      {relatedProjects.length > 0 && (
        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl font-bold text-[#050C19]">
              {isVi ? "Dự án liên quan" : "Related Projects"}
            </h2>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {relatedProjects.map((project) => (
                <Link
                  key={project.id}
                  href={`/projects/${project.slug}`}
                  className="rounded-2xl border border-slate-200 p-6 transition-all hover:border-[#1240FF]"
                >
                  <div className="text-xs font-semibold text-[#1240FF]">
                    {project.timeline ?? "Project"}
                  </div>
                  <h3 className="mt-2 font-display text-lg font-bold text-[#050C19]">
                    {isVi ? project.titleVi : project.titleEn}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm text-slate-600">
                    {isVi ? project.excerptVi : project.excerptEn}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
