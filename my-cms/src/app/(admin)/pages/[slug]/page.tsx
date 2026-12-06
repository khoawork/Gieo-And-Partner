import { notFound } from "next/navigation";
import { EDITABLE_PAGES } from "@/data/page-sections";
import { getPageSectionOverrides } from "@/lib/page-content";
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

  const [overrides, { items: projects }] = await Promise.all([
    getPageSectionOverrides(slug),
    slug === "home"
      ? postService.listPosts({ type: "PROJECT", status: "PUBLISHED", limit: 50 })
      : Promise.resolve({ items: [] }),
  ]);

  return (
    <PageSectionEditor
      page={pageConfig}
      initialOverrides={overrides}
      availableProjects={projects.map((p) => ({
        id: p.id,
        titleVi: p.titleVi,
        categoryNameVi: p.categoryNameVi,
        timeline: p.timeline,
      }))}
    />
  );
}
