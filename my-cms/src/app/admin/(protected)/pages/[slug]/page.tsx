import { notFound } from "next/navigation";
import { EDITABLE_PAGES } from "@/data/page-sections";
import { getHeroVideoSetting, getPageSectionOverrides } from "@/lib/page-content";
import { postService } from "@/services/post.service";
import { PageSectionEditor } from "@/components/admin/PageSectionEditor";

export const dynamic = "force-dynamic";

export default async function AdminPageEditorRoute({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pageConfig = EDITABLE_PAGES.find((p) => p.slug === slug);
  if (!pageConfig) notFound();

  const needProjects = slug === "home" || slug === "projects";
  const needPosts = slug === "home" || slug === "insights";

  const [overrides, projectsRes, postsRes, legacyHeroVideo] = await Promise.all([
    getPageSectionOverrides(slug),
    needProjects
      ? postService.listPosts({ type: "PROJECT", status: "PUBLISHED", limit: 50, lite: true })
      : Promise.resolve({ items: [] }),
    needPosts
      ? postService.listPosts({ type: "INSIGHT", status: "PUBLISHED", limit: 50, lite: true })
      : Promise.resolve({ items: [] }),
    slug === "home" ? getHeroVideoSetting() : null,
  ]);

  const initialOverrides = legacyHeroVideo
    ? {
        ...overrides,
        H01: {
          ...overrides.H01,
          videoUrl: {
            vi: overrides.H01?.videoUrl?.vi || legacyHeroVideo.valueVi,
            en: overrides.H01?.videoUrl?.en || legacyHeroVideo.valueEn || legacyHeroVideo.valueVi,
          },
        },
      }
    : overrides;

  return (
    <PageSectionEditor
      page={pageConfig}
      initialOverrides={initialOverrides}
      availableProjects={projectsRes.items.map((p) => ({
        id: p.id,
        titleVi: p.titleVi,
        categoryNameVi: p.categoryNameVi,
        timeline: p.timeline,
      }))}
      availablePosts={postsRes.items.map((p) => ({
        id: p.id,
        titleVi: p.titleVi,
        categoryNameVi: p.categoryNameVi,
        timeline: p.timeline,
      }))}
    />
  );
}
