import { NextRequest, NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { CMS_CACHE_TAGS } from "@/lib/cms-cache";
import { postService } from "@/services/post.service";
import { createPostSchema, updatePostSchema } from "@/validators/post.validator";
import { requireAuth } from "@/middlewares/auth.middleware";
import type { PostStatus, PostType } from "@/types";

export const postController = {
  async list(req: NextRequest) {
    const { searchParams } = new URL(req.url);
    const type = searchParams.get("type") as PostType | null;
    const status = searchParams.get("status") as PostStatus | null;
    const category = searchParams.get("category") ?? undefined;
    const search = searchParams.get("search") ?? undefined;
    const featuredParam = searchParams.get("featured");
    const page = Number(searchParams.get("page") ?? "1");
    const limit = Number(searchParams.get("limit") ?? "12");

    const auth = status === "PUBLISHED" ? null : await requireAuth(req);
    const result = await postService.listPosts({
      type: type || undefined,
      status: auth && "response" in auth ? "PUBLISHED" : status || undefined,
      categorySlug: category,
      featured: featuredParam === "true" ? true : undefined,
      search,
      page,
      limit,
    });

    return NextResponse.json({
      success: true,
      data: result.items,
      meta: {
        total: result.total,
        page: result.page,
        limit: result.limit,
        totalPages: Math.ceil(result.total / result.limit),
      },
    });
  },

  async getById(req: NextRequest, id: string) {
    const post = await postService.getPostById(id);
    if (!post || (post.status !== "PUBLISHED" && "response" in await requireAuth(req))) {
      return NextResponse.json(
        { success: false, error: "Post not found" },
        { status: 404 }
      );
    }
    return NextResponse.json({ success: true, data: post });
  },

  async create(req: NextRequest) {
    const auth = await requireAuth(req, ["ADMIN", "EDITOR", "AUTHOR"]);
    if ("response" in auth) return auth.response;

    try {
      const body = await req.json();
      const parsed = createPostSchema.safeParse(body);
      if (!parsed.success) {
        return NextResponse.json(
          { success: false, error: parsed.error.issues[0]?.message ?? "Invalid input" },
          { status: 400 }
        );
      }
      const post = await postService.createPost(parsed.data, auth.user.userId);
      revalidateTag(CMS_CACHE_TAGS.posts, { expire: 0 });
      return NextResponse.json({ success: true, data: post }, { status: 201 });
    } catch (error) {
      return NextResponse.json(
        { success: false, error: (error as Error).message },
        { status: 400 }
      );
    }
  },

  async update(req: NextRequest, id: string) {
    const auth = await requireAuth(req, ["ADMIN", "EDITOR", "AUTHOR"]);
    if ("response" in auth) return auth.response;

    try {
      const body = await req.json();
      const parsed = updatePostSchema.safeParse(body);
      if (!parsed.success) {
        return NextResponse.json(
          { success: false, error: parsed.error.issues[0]?.message ?? "Invalid input" },
          { status: 400 }
        );
      }
      const post = await postService.updatePost(id, parsed.data);
      revalidateTag(CMS_CACHE_TAGS.posts, { expire: 0 });
      return NextResponse.json({ success: true, data: post });
    } catch (error) {
      return NextResponse.json(
        { success: false, error: (error as Error).message },
        { status: 400 }
      );
    }
  },

  async remove(req: NextRequest, id: string) {
    const auth = await requireAuth(req, ["ADMIN", "EDITOR"]);
    if ("response" in auth) return auth.response;

    try {
      await postService.deletePost(id);
      revalidateTag(CMS_CACHE_TAGS.posts, { expire: 0 });
      return NextResponse.json({ success: true });
    } catch (error) {
      return NextResponse.json(
        { success: false, error: (error as Error).message },
        { status: 400 }
      );
    }
  },
};
