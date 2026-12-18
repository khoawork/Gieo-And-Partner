import { NextRequest, NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { CMS_CACHE_TAGS } from "@/lib/cms-cache";
import { categoryService } from "@/services/category.service";
import {
  createCategorySchema,
  updateCategorySchema,
} from "@/validators/category.validator";
import { requireAuth } from "@/middlewares/auth.middleware";
import type { CategoryType } from "@/types";

export const categoryController = {
  async list(req: NextRequest) {
    const { searchParams } = new URL(req.url);
    const type = searchParams.get("type") as CategoryType | null;
    const categories = await categoryService.listCategories(type || undefined);
    return NextResponse.json({ success: true, data: categories });
  },

  async create(req: NextRequest) {
    const auth = await requireAuth(req, ["ADMIN", "EDITOR"]);
    if ("response" in auth) return auth.response;

    try {
      const body = await req.json();
      const parsed = createCategorySchema.safeParse(body);
      if (!parsed.success) {
        return NextResponse.json(
          { success: false, error: parsed.error.issues[0]?.message ?? "Invalid input" },
          { status: 400 }
        );
      }
      const category = await categoryService.createCategory(parsed.data);
      revalidateTag(CMS_CACHE_TAGS.categories, { expire: 0 });
      revalidateTag(CMS_CACHE_TAGS.posts, { expire: 0 });
      return NextResponse.json({ success: true, data: category }, { status: 201 });
    } catch (error) {
      return NextResponse.json(
        { success: false, error: (error as Error).message },
        { status: 400 }
      );
    }
  },

  async update(req: NextRequest, id: string) {
    const auth = await requireAuth(req, ["ADMIN", "EDITOR"]);
    if ("response" in auth) return auth.response;

    try {
      const body = await req.json();
      const parsed = updateCategorySchema.safeParse(body);
      if (!parsed.success) {
        return NextResponse.json(
          { success: false, error: parsed.error.issues[0]?.message ?? "Invalid input" },
          { status: 400 }
        );
      }
      const category = await categoryService.updateCategory(id, parsed.data);
      revalidateTag(CMS_CACHE_TAGS.categories, { expire: 0 });
      revalidateTag(CMS_CACHE_TAGS.posts, { expire: 0 });
      return NextResponse.json({ success: true, data: category });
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
      await categoryService.deleteCategory(id);
      revalidateTag(CMS_CACHE_TAGS.categories, { expire: 0 });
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
