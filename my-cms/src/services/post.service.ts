import { unstable_cache } from "next/cache";
import { CMS_CACHE_TAGS } from "@/lib/cms-cache";
import { postRepository } from "@/repositories/post.repository";
import { toPostModel, type PostModel } from "@/models/post.model";
import type { CreatePostInput, UpdatePostInput } from "@/validators/post.validator";
import type { PostStatus, PostType } from "@/types";

type ListPostsParams = {
  type?: PostType;
  status?: PostStatus;
  categorySlug?: string;
  ids?: string[];
  featured?: boolean;
  search?: string;
  page?: number;
  limit?: number;
  lite?: boolean;
};

async function runListPosts(params: ListPostsParams & { page: number; limit: number }) {
  const [rows, total] = await postRepository.findMany(params);
  return {
    items: rows.map(toPostModel),
    total,
    page: params.page,
    limit: params.limit,
  };
}

const cachedListPosts = unstable_cache(runListPosts, ["posts-list"], {
  revalidate: 60,
  tags: [CMS_CACHE_TAGS.posts],
});

async function runPostBySlug(slug: string): Promise<PostModel | null> {
  const post = await postRepository.findBySlug(slug, "PUBLISHED");
  return post ? toPostModel(post) : null;
}

const cachedPostBySlug = unstable_cache(runPostBySlug, ["published-post-by-slug"], {
  revalidate: 60,
  tags: [CMS_CACHE_TAGS.posts],
});

export const postService = {
  async listPosts(params: ListPostsParams): Promise<{
    items: PostModel[]; total: number; page: number; limit: number;
  }> {
    const { page = 1, limit = 12 } = params;
    const filters = {
      type: params.type,
      status: params.status,
      categorySlug: params.categorySlug || undefined,
      ids: params.ids?.length ? params.ids : undefined,
      featured: params.featured,
      search: params.search || undefined,
      page: Number.isFinite(page) ? Math.max(1, page) : 1,
      limit: Number.isFinite(limit) ? Math.min(50, Math.max(1, limit)) : 12,
      lite: params.lite || undefined,
    };
    const load = filters.status === "PUBLISHED" && !filters.search ? cachedListPosts : runListPosts;
    try {
      return await load(filters);
    } catch {
      return { items: [], total: 0, page: filters.page, limit: filters.limit };
    }
  },

  async getPostById(id: string): Promise<PostModel | null> {
    const post = await postRepository.findById(id);
    return post ? toPostModel(post) : null;
  },

  async getPublishedPostBySlug(slug: string): Promise<PostModel | null> {
    try {
      return await cachedPostBySlug(slug);
    } catch {
      return null;
    }
  },

  async createPost(input: CreatePostInput, authorId?: string): Promise<PostModel> {
    const existing = await postRepository.findBySlug(input.slug);
    if (existing) {
      throw new Error("Slug already exists");
    }
    const created = await postRepository.create({
      ...input,
      authorId: input.authorId ?? authorId ?? null,
      featuredImageId: input.featuredImageId || null,
      categoryId: input.categoryId || null,
      publishedAt: input.status === "PUBLISHED" ? new Date().toISOString() : null,
    });
    return toPostModel(created);
  },

  async updatePost(id: string, input: UpdatePostInput): Promise<PostModel> {
    const existing = await postRepository.findById(id);
    if (!existing) {
      throw new Error("Post not found");
    }
    const publishedAt =
      input.status === "PUBLISHED" && !existing.publishedAt
        ? new Date().toISOString()
        : existing.publishedAt;

    const updated = await postRepository.update(id, {
      ...input,
      ...(input.featuredImageId !== undefined
        ? { featuredImageId: input.featuredImageId || null }
        : {}),
      ...(input.categoryId !== undefined
        ? { categoryId: input.categoryId || null }
        : {}),
      publishedAt,
    });
    return toPostModel(updated);
  },

  async deletePost(id: string): Promise<void> {
    await postRepository.delete(id);
  },
};
