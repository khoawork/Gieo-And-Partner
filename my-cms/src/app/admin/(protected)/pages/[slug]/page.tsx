import { notFound } from "next/navigation";
import { EDITABLE_PAGES, homeServiceFields } from "@/data/page-sections";
import { getHeroVideoSetting, getPageSectionOverrides, getServicesList } from "@/lib/page-content";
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

  const [overrides, projectsRes, postsRes, legacyHeroVideo, services, home] = await Promise.all([
    getPageSectionOverrides(slug),
    needProjects
      ? postService.listPosts({ type: "PROJECT", status: "PUBLISHED", limit: 50, lite: true })
      : Promise.resolve({ items: [] }),
    needPosts
      ? postService.listPosts({ type: "INSIGHT", status: "PUBLISHED", limit: 50, lite: true })
      : Promise.resolve({ items: [] }),
    slug === "home" ? getHeroVideoSetting() : null,
    slug === "home"
      ? Promise.all([
          getServicesList("vi", { includeHidden: true }),
          getServicesList("en", { includeHidden: true }),
        ])
      : null,
    slug === "services" ? getPageSectionOverrides("home") : null,
  ]);

  const page = services
    ? {
        ...pageConfig,
        sections: pageConfig.sections.map((section) =>
          section.id === "H03"
            ? { ...section, fields: [...section.fields, ...homeServiceFields(...services)] }
            : section
        ),
      }
    : pageConfig;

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
      page={page}
      initialOverrides={initialOverrides}
      homeServices={home?.H03}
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
