import Link from "next/link";
import Form from "next/form";
import { Suspense } from "react";
import { Search as SearchIcon } from "lucide-react";
import { getServerLocale } from "@/lib/i18n";
import { postService } from "@/services/post.service";
import { SERVICES_DATA } from "@/data/gieo-content";
import { PageSpinner } from "@/components/ui/PageSpinner";

export const dynamic = "force-dynamic";

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;
  const query = q.trim();
  const locale = await getServerLocale();
  const isVi = locale === "vi";

  return (
    <div className="bg-white py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <h1 className="font-display text-3xl font-bold text-[#050C19]">
          {isVi ? "Tìm kiếm" : "Search"}
        </h1>
        <p className="mt-2 text-slate-600">
          {isVi
            ? "Tìm kiếm dịch vụ, dự án và bài viết."
            : "Search services, projects and articles."}
        </p>

        <Form action="/search" className="mt-6 flex gap-3">
          <div className="relative flex-1">
            <SearchIcon className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              key={query}
              type="text"
              name="q"
              defaultValue={query}
              placeholder={isVi ? "Nhập từ khóa..." : "Enter keyword..."}
              className="w-full rounded-xl border border-slate-300 py-3 pl-10 pr-4 text-sm focus:border-[#1240FF] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="rounded-xl bg-[#1240FF] px-6 py-3 text-sm font-semibold text-white hover:bg-[#071D42]"
          >
            {isVi ? "Tìm" : "Search"}
          </button>
        </Form>

        {query && (
          <Suspense
            key={query}
            fallback={
              <div className="grid min-h-40 place-items-center text-gieo-blue">
                <PageSpinner />
              </div>
            }
          >
            <SearchResults query={query} isVi={isVi} />
          </Suspense>
        )}
      </div>
    </div>
  );
}

async function SearchResults({ query, isVi }: { query: string; isVi: boolean }) {
  const keyword = query.toLowerCase();
  const matchedServices = SERVICES_DATA.filter(
    (s) =>
      s.nameVi.toLowerCase().includes(keyword) ||
      s.nameEn.toLowerCase().includes(keyword) ||
      s.taglineVi.toLowerCase().includes(keyword) ||
      s.taglineEn.toLowerCase().includes(keyword)
  );
  const { items: matchedPosts } = await postService.listPosts({
    status: "PUBLISHED", search: query, limit: 20, lite: true,
  });

  return (
    <>
      {matchedServices.length === 0 && matchedPosts.length === 0 && (
        <div className="mt-10 rounded-2xl border border-dashed border-slate-300 p-10 text-center text-slate-500">
          {isVi
            ? "Không tìm thấy kết quả phù hợp? Hãy thử từ khóa khác."
            : "No matching results? Try another keyword."}
        </div>
      )}

      {matchedServices.length > 0 && (
        <div className="mt-10">
          <h2 className="font-display text-lg font-bold text-[#050C19]">
            {isVi ? "Lĩnh vực dịch vụ" : "Services"}
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {matchedServices.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="rounded-xl border border-slate-200 p-4 hover:border-[#1240FF]"
              >
                <div className="font-display font-bold text-[#050C19]">
                  {isVi ? s.nameVi : s.nameEn}
                </div>
                <p className="mt-1 text-xs text-slate-600">
                  {isVi ? s.taglineVi : s.taglineEn}
                </p>
              </Link>
            ))}
          </div>
        </div>
      )}

      {matchedPosts.length > 0 && (
        <div className="mt-10">
          <h2 className="font-display text-lg font-bold text-[#050C19]">
            {isVi ? "Dự án & Bài viết" : "Projects & Insights"}
          </h2>
          <div className="mt-4 space-y-3">
            {matchedPosts.map((post) => (
              <Link
                key={post.id}
                href={
                  post.type === "PROJECT"
                    ? `/projects/${post.slug}`
                    : `/insights/${post.slug}`
                }
                className="block rounded-xl border border-slate-200 p-4 hover:border-[#1240FF]"
              >
                <span className="text-xs font-semibold text-[#1240FF]">
                  {post.type}
                </span>
                <h3 className="mt-1 font-display font-bold text-[#050C19]">
                  {isVi ? post.titleVi : post.titleEn}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
