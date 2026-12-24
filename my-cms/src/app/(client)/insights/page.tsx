import { CmsImage } from "@/components/ui/CmsImage";
import Link from "next/link";
import Form from "next/form";
import { Suspense } from "react";
import { ArrowRight } from "lucide-react";
import { getServerLocale } from "@/lib/i18n";
import { getPageSectionOverrides } from "@/lib/page-content";
import { postService } from "@/services/post.service";
import { categoryService } from "@/services/category.service";
import Loading from "../loading";

export const dynamic = "force-dynamic";

export default async function InsightsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; search?: string; page?: string }>;
}) {
  const sp = await searchParams;
  const activeCategory = sp.category || "";
  const search = sp.search || "";
  const requestedPage = Number(sp.page);
  const page = Number.isSafeInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1;
  return (
    <Suspense key={JSON.stringify([activeCategory, search, page])} fallback={<Loading />}>
      <InsightsContent activeCategory={activeCategory} search={search} page={page} />
    </Suspense>
  );
}

async function InsightsContent({ activeCategory, search, page }: {
  activeCategory: string;
  search: string;
  page: number;
}) {
  const limit = 9;
  const overrides = getPageSectionOverrides("insights");
  const [locale, categories, pageOverrides, { items: posts, total }] = await Promise.all([
    getServerLocale(),
    categoryService.listCategories("INSIGHT"),
    overrides,
    overrides.then((sections) => {
      const selection = sections.N01?.selectedInsightIds;
      const ids = (selection?.vi || selection?.en || "").split(",").map((id) => id.trim()).filter(Boolean);
      return postService.listPosts({
        type: "INSIGHT", status: "PUBLISHED", categorySlug: activeCategory || undefined,
        search: search || undefined,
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
  const heroImg = ov("N01", "heroImageUrl", "");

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
              alt="GIEO Insights"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/65 via-black/35 to-transparent" />
          </>
        )}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-14 pt-28 sm:px-6 sm:pb-16 sm:pt-32 lg:px-8">
          <h1 className="font-display text-4xl font-bold sm:text-5xl">
            {ov("N01", "title", "INSIGHTS. STORIES. INSPIRATION.")}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-200">
            {ov(
              "N01",
              "description",
              isVi
                ? "Nơi GIEO chia sẻ góc nhìn về sáng tạo, thương hiệu, truyền thông, sự kiện, văn hóa và cộng đồng; đồng thời cập nhật những hoạt động trong hành trình kiến tạo giá trị."
                : "A place to share perspectives on creativity, branding, media, events, culture and community, alongside updates from GIEO’s value-creation journey."
            )}
          </p>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Categories & Search */}
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div className="flex flex-wrap gap-2">
              <Link
                href="/insights"
                className={`rounded-full px-4 py-2 text-xs font-semibold ${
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
                  href={`/insights?category=${cat.slug}`}
                  className={`rounded-full px-4 py-2 text-xs font-semibold ${
                    activeCategory === cat.slug
                      ? "bg-[#1240FF] text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {isVi ? cat.nameVi : cat.nameEn}
                </Link>
              ))}
            </div>

            <Form action="/insights" className="flex gap-2">
              <input
                type="text"
                name="search"
                defaultValue={search}
                placeholder={isVi ? "Tìm bài viết..." : "Search articles..."}
                className="rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-[#1240FF] focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-lg bg-[#050C19] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1240FF]"
              >
                {isVi ? "Tìm" : "Search"}
              </button>
            </Form>
          </div>

          {posts.length === 0 ? (
            <div className="mt-12 rounded-2xl border border-dashed border-slate-300 p-12 text-center text-slate-500">
              {isVi ? "Không có nội dung phù hợp." : "No matching content found."}
            </div>
          ) : (
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {posts.map((post) => (
                <Link
                  key={post.id}
                  href={`/insights/${post.slug}`}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:border-[#1240FF]/40 hover:shadow-md"
                >
                  <div>
                    {post.featuredImageUrl && (
                      <div className="relative mb-4 aspect-[16/9] overflow-hidden rounded-xl bg-slate-100">
                        <CmsImage
                          fill
                          sizes="(min-width: 1280px) 389px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                          src={post.featuredImageUrl}
                          alt={isVi ? post.titleVi : post.titleEn}
                          className="h-full w-full object-cover"
                        />
                      </div>
                    )}
                    <span className="inline-block rounded-full bg-[#D5E9FC]/60 px-3 py-1 text-xs font-semibold text-[#071D42]">
                      {(isVi ? post.categoryNameVi : post.categoryNameEn) ?? "Insight"}
                    </span>
                    <h2 className="mt-4 font-display text-lg font-bold text-[#050C19] group-hover:text-[#1240FF]">
                      {isVi ? post.titleVi : post.titleEn}
                    </h2>
                    <p className="mt-2 line-clamp-3 text-sm text-slate-600">
                      {isVi ? post.excerptVi : post.excerptEn}
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1240FF]">
                    {isVi ? "Đọc thêm" : "Read more"}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          )}

          {totalPages > 1 && (
            <div className="mt-10 flex justify-center gap-2">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <Link
                  key={p}
                  href={`/insights?page=${p}`}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold ${
                    p === page
                      ? "bg-[#1240FF] text-white"
                      : "bg-slate-100 text-slate-700"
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
