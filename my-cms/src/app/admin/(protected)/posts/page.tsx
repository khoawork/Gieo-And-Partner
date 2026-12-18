import { postService } from "@/services/post.service";
import { categoryService } from "@/services/category.service";
import { mediaService } from "@/services/media.service";
import { PostsManager } from "@/components/admin/PostsManager";

export const dynamic = "force-dynamic";

export default async function AdminPostsPage() {
  const [{ items: posts }, categories, { items: mediaItems }] = await Promise.all([
    postService.listPosts({ limit: 50 }),
    categoryService.listCategories(),
    mediaService.listMedia({ limit: 50 }),
  ]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold text-[#050C19]">
          Posts &amp; Projects
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Manage bilingual VI/EN insights and portfolio projects.
        </p>
      </div>
      <PostsManager
        initialPosts={posts}
        categories={categories}
        mediaItems={mediaItems}
      />
    </div>
  );
}
