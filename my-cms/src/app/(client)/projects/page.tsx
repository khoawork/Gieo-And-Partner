import { CmsImage } from "@/components/ui/CmsImage";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowRight, Lightbulb } from "lucide-react";
import { getServerLocale } from "@/lib/i18n";
import { getPageSectionOverrides } from "@/lib/page-content";
import { postService } from "@/services/post.service";
import { categoryService } from "@/services/category.service";
import Loading from "../loading";

export const dynamic = "force-dynamic";

export default async function ProjectsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; page?: string }>;
}) {
  const sp = await searchParams;
  const activeCategory = sp.category || "";
  const requestedPage = Number(sp.page);
  const page = Number.isSafeInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1;
  return (
    <Suspense key={JSON.stringify([activeCategory, page])} fallback={<Loading />}>
      <ProjectsContent activeCategory={activeCategory} page={page} />
    </Suspense>
  );
}

async function ProjectsContent({ activeCategory, page }: { activeCategory: string; page: number }) {
  const limit = 9;
  const overrides = getPageSectionOverrides("projects");
  const [locale, categories, pageOverrides, { items: projects, total }] = await Promise.all([
    getServerLocale(),
    categoryService.listCategories("PROJECT"),
    overrides,
    overrides.then((sections) => {
      const selection = sections.P01?.selectedProjectIds;
      const ids = (selection?.vi || selection?.en || "").split(",").map((id) => id.trim()).filter(Boolean);
      return postService.listPosts({
        type: "PROJECT", status: "PUBLISHED", categorySlug: activeCategory || undefined,
        ids, page, limit, lite: true,
      });
    }),
  ]);
  const isVi = locale === "vi";

  const ov = (sec: string, key: string, fallback: string) => {
    const val = isVi ? pageOverrides[sec]?.[key]?.vi : pageOverrides[sec]?.[key]?.en;
    return val || fallback;
  };

  const totalPages = Math.max(1, Math.ceil(total / limit));
  const heroImg = ov("P01", "heroImageUrl", "");

  return (
    <div>
      <section
        className={`relative flex min-h-[60vh] items-center overflow-hidden text-white ${
          heroImg ? "bg-black" : "gieo-hero-bg"
        }`}
      >
        {heroImg && (
          <>
            <CmsImage
              fill
              sizes="100vw"
              loading="eager"
              fetchPriority="high"
              src={heroImg}
              alt="GIEO Projects"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/65 via-black/35 to-transparent" />
          </>
        )}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-14 pt-28 sm:px-6 sm:pb-16 sm:pt-32 lg:px-8">
          <h1 className="font-display text-4xl font-bold sm:text-5xl">
            {ov("P01", "title", "IDEAS IN ACTION.")}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-200">
            {ov(
              "P01",
              "description",
              isVi
                ? "Khám phá những câu chuyện sáng tạo, hành trình triển khai và giá trị hình thành từ các dự án mà GIEO cùng đội ngũ, khách hàng và đối tác tham gia thực hiện."
                : "Discover creative stories, delivery journeys and the value developed through projects involving GIEO, its team, clients and partners."
            )}
          </p>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Category Filter */}
          <div className="flex flex-wrap gap-2">
            <Link
              href="/projects"
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                !activeCategory
                  ? "bg-[#050C19] text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {isVi ? "Tất cả" : "All"}
            </Link>
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/projects?category=${cat.slug}`}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                  activeCategory === cat.slug
                    ? "bg-[#1240FF] text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {isVi ? cat.nameVi : cat.nameEn}
              </Link>
            ))}
          </div>

          {projects.length === 0 ? (
            <div className="mt-12 rounded-2xl border border-dashed border-slate-300 p-12 text-center text-slate-500">
              {isVi ? "Không có nội dung phù hợp." : "No matching content found."}
            </div>
          ) : (
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {projects.map((project) => (
                <Link
                  key={project.id}
                  href={`/projects/${project.slug}`}
                  className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all hover:shadow-lg"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#071D42]">
                    {project.featuredImageUrl ? (
                      <CmsImage
                        fill
                        sizes="(min-width: 1280px) 389px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                        src={project.featuredImageUrl}
                        alt={isVi ? project.titleVi : project.titleEn}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#050C19] via-[#071D42] to-[#1240FF] p-6 text-white">
                        <span className="font-display text-xs font-semibold uppercase tracking-widest text-[#00C9EF]">
                          {isVi ? project.categoryNameVi : project.categoryNameEn}
                        </span>
                        <Lightbulb className="h-7 w-7 text-[#00C9EF]/60" />
                      </div>
                    )}
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span className="font-semibold text-[#1240FF]">
                        {isVi ? project.categoryNameVi : project.categoryNameEn}
                      </span>
                      {project.timeline && <span>{project.timeline}</span>}
                    </div>
                    <h2 className="mt-2 font-display text-lg font-bold text-[#050C19] group-hover:text-[#1240FF]">
                      {isVi ? project.titleVi : project.titleEn}
                    </h2>
                    <p className="mt-2 line-clamp-2 text-sm text-slate-600">
                      {isVi ? project.excerptVi : project.excerptEn}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1240FF]">
                      {isVi ? "Xem dự án" : "View project"}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}

          {totalPages > 1 && (
            <div className="mt-10 flex justify-center gap-2">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <Link
                  key={p}
                  href={`/projects?${activeCategory ? `category=${activeCategory}&` : ""}page=${p}`}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold ${
                    p === page
                      ? "bg-[#1240FF] text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {p}
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
