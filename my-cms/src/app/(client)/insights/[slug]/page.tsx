import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getServerLocale } from "@/lib/i18n";
import { postService } from "@/services/post.service";

export const dynamic = "force-dynamic";

export default async function InsightDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await postService.getPostBySlug(slug);
  if (!post) notFound();

  const locale = await getServerLocale();
  const isVi = locale === "vi";

  const { items: related } = await postService.listPosts({
    type: "INSIGHT",
    status: "PUBLISHED",
    limit: 4,
  });
  const relatedPosts = related.filter((p) => p.id !== post.id).slice(0, 3);

  return (
    <div className="bg-white py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/insights"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#1240FF]"
        >
          <ArrowLeft className="h-4 w-4" />
          {isVi ? "Tin tức & Góc nhìn" : "News & Insights"}
        </Link>

        <div className="mt-6">
          <span className="inline-block rounded-full bg-[#D5E9FC] px-3 py-1 text-xs font-semibold text-[#071D42]">
            {(isVi ? post.categoryNameVi : post.categoryNameEn) ?? "Insight"}
          </span>
          <h1 className="mt-4 font-display text-3xl font-bold text-[#050C19] sm:text-4xl">
            {isVi ? post.titleVi : post.titleEn}
          </h1>
          <div className="mt-4 flex items-center gap-4 text-xs text-slate-500">
            {post.authorName && <span>{post.authorName}</span>}
            {post.publishedAt && (
              <span>{new Date(post.publishedAt).toLocaleDateString(isVi ? "vi-VN" : "en-US")}</span>
            )}
          </div>
        </div>

        {post.featuredImageUrl && (
          <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200">
            <img
              src={post.featuredImageUrl}
              alt={isVi ? post.titleVi : post.titleEn}
              className="w-full object-cover"
            />
          </div>
        )}

        {(isVi ? post.excerptVi : post.excerptEn) && (
          <p className="mt-8 border-l-4 border-[#1240FF] pl-4 text-lg font-medium text-slate-700">
            {isVi ? post.excerptVi : post.excerptEn}
          </p>
        )}

        <div className="mt-8 whitespace-pre-line text-base leading-relaxed text-slate-700">
          {isVi ? post.contentVi : post.contentEn}
        </div>

        {relatedPosts.length > 0 && (
          <div className="mt-16 border-t border-slate-200 pt-10">
            <h2 className="font-display text-xl font-bold text-[#050C19]">
              {isVi ? "Bài viết liên quan" : "Related Articles"}
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {relatedPosts.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/insights/${rel.slug}`}
                  className="rounded-xl border border-slate-200 p-4 hover:border-[#1240FF]"
                >
                  <h3 className="font-display text-sm font-bold text-[#050C19]">
                    {isVi ? rel.titleVi : rel.titleEn}
                  </h3>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
