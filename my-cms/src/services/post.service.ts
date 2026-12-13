import { unstable_cache } from "next/cache";
import { postRepository } from "@/repositories/post.repository";
import { toPostModel, type PostModel } from "@/models/post.model";
import type { CreatePostInput, UpdatePostInput } from "@/validators/post.validator";
import type { PostStatus, PostType } from "@/types";

const isDev = process.env.NODE_ENV === "development";

async function runListPosts(paramsKey: string) {
  const params = JSON.parse(paramsKey) as {
    type?: PostType;
    status?: PostStatus;
    categorySlug?: string;
    featured?: boolean;
    search?: string;
    page?: number;
    limit?: number;
    lite?: boolean;
  };
  const page = Math.max(1, params.page ?? 1);
  const limit = Math.min(50, Math.max(1, params.limit ?? 12));
  const [rows, total] = await postRepository.findMany({ ...params, page, limit });
  return {
    items: rows.map(toPostModel),
    total,
    page,
    limit,
  };
}

const cachedListPosts = unstable_cache(runListPosts, ["posts-list"], {
  revalidate: 60,
  tags: ["cms-data"],
});

async function runPostBySlug(slug: string): Promise<PostModel | null> {
  const post = await postRepository.findBySlug(slug);
  return post ? toPostModel(post) : null;
}

const cachedPostBySlug = unstable_cache(runPostBySlug, ["post-by-slug"], {
  revalidate: 60,
  tags: ["cms-data"],
});

export const postService = {
  async listPosts(params: {
    type?: PostType;
    status?: PostStatus;
    categorySlug?: string;
    featured?: boolean;
    search?: string;
    page?: number;
    limit?: number;
    lite?: boolean;
  }): Promise<{ items: PostModel[]; total: number; page: number; limit: number }> {
    const key = JSON.stringify(params);
    return isDev ? runListPosts(key) : cachedListPosts(key);
  },

  async getPostById(id: string): Promise<PostModel | null> {
    const post = await postRepository.findById(id);
    return post ? toPostModel(post) : null;
  },

  async getPostBySlug(slug: string): Promise<PostModel | null> {
    return isDev ? runPostBySlug(slug) : cachedPostBySlug(slug);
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
