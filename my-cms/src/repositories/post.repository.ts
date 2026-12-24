import { supabase } from "@/lib/supabase";
import type { Prisma } from "@prisma/client";
import type { PostWithRelations } from "@/models/post.model";
import type { PostStatus, PostType } from "@/types";

const useDirectDatabase = Boolean(process.env.DATABASE_URL && !process.env.SUPABASE_SERVICE_ROLE_KEY?.trim());
const relations = {
  category: { select: { slug: true, nameVi: true, nameEn: true } },
  featuredImage: { select: { url: true } },
  author: { select: { id: true, name: true, email: true } },
} as const;

const POST_SELECT = `
  *,
  category:gieo_categories(slug, nameVi, nameEn),
  featuredImage:gieo_media(url),
  author:gieo_users(id, name, email)
`;

const POST_LITE_SELECT = `
  id, slug, type, status, titleVi, titleEn, excerptVi, excerptEn,
  featuredImageId, categoryId, authorId, clientName, partnerName,
  timeline, location, roleVi, roleEn, tags, isFeatured, publishedAt, createdAt, updatedAt,
  category:gieo_categories(slug, nameVi, nameEn),
  featuredImage:gieo_media(url),
  author:gieo_users(id, name, email)
`;

export const postRepository = {
  async findMany(params: {
    type?: PostType;
    status?: PostStatus;
    categorySlug?: string;
    ids?: string[];
    featured?: boolean;
    search?: string;
    page?: number;
    limit?: number;
    lite?: boolean;
  }): Promise<[PostWithRelations[], number]> {
    const page = Math.max(1, params.page ?? 1);
    const limit = Math.min(50, Math.max(1, params.limit ?? 12));
    const from = (page - 1) * limit;
    const to = from + limit - 1;

    if (useDirectDatabase) {
      const { prisma } = await import("@/lib/prisma");
      const where: Prisma.PostWhereInput = {
        id: params.ids?.length ? { in: params.ids } : undefined,
        type: params.type,
        status: params.status,
        isFeatured: params.featured,
        category: params.categorySlug ? { slug: params.categorySlug } : undefined,
      };
      if (params.search) {
        const text = { contains: params.search, mode: "insensitive" } as const;
        where.OR = [{ titleVi: text }, { titleEn: text }, { excerptVi: text }, { excerptEn: text }];
      }
      const [rows, count] = await prisma.$transaction([
        prisma.post.findMany({
          where, include: relations, skip: from, take: limit,
          omit: params.lite ? { contentVi: true, contentEn: true } : undefined,
          orderBy: [
            { isFeatured: "desc" },
            { publishedAt: { sort: "desc", nulls: "last" } },
            { createdAt: "desc" },
          ],
        }),
        prisma.post.count({ where }),
      ]);
      return [rows as PostWithRelations[], count];
    }

    let categoryId: string | undefined;
    if (params.categorySlug) {
      const { data: cat, error } = await supabase
        .from("gieo_categories")
        .select("id")
        .eq("slug", params.categorySlug)
        .maybeSingle();
      if (error) throw new Error(error.message);
      if (!cat) return [[], 0];
      categoryId = cat.id;
    }

    let query = supabase
      .from("gieo_posts")
      .select(params.lite ? POST_LITE_SELECT : POST_SELECT, { count: "exact" });

    if (params.type) query = query.eq("type", params.type);
    if (params.ids?.length) query = query.in("id", params.ids);
    if (params.status) query = query.eq("status", params.status);
    if (params.featured !== undefined) query = query.eq("isFeatured", params.featured);
    if (categoryId) query = query.eq("categoryId", categoryId);
    if (params.search) {
      const s = params.search;
      query = query.or(
        `titleVi.ilike.%${s}%,titleEn.ilike.%${s}%,excerptVi.ilike.%${s}%,excerptEn.ilike.%${s}%`
      );
    }

    const { data, count, error } = await query
      .order("isFeatured", { ascending: false })
      .order("publishedAt", { ascending: false, nullsFirst: false })
      .order("createdAt", { ascending: false })
      .range(from, to);

    if (error) throw new Error(error.message);
    return [(data ?? []) as unknown as PostWithRelations[], count ?? 0];
  },

  async findById(id: string): Promise<PostWithRelations | null> {
    if (useDirectDatabase) {
      const { prisma } = await import("@/lib/prisma");
      return await prisma.post.findUnique({ where: { id }, include: relations }) as PostWithRelations | null;
    }
    const { data, error } = await supabase
      .from("gieo_posts")
      .select(POST_SELECT)
      .eq("id", id)
      .maybeSingle();
    if (error) return null;
    return (data as unknown as PostWithRelations) ?? null;
  },

  async findBySlug(slug: string, status?: PostStatus): Promise<PostWithRelations | null> {
    if (useDirectDatabase) {
      const { prisma } = await import("@/lib/prisma");
      return await prisma.post.findUnique({ where: { slug, status }, include: relations }) as PostWithRelations | null;
    }
    let query = supabase
      .from("gieo_posts")
      .select(POST_SELECT)
      .eq("slug", slug);
    if (status) query = query.eq("status", status);
    const { data, error } = await query.maybeSingle();
    if (error) throw new Error(error.message);
    return (data as unknown as PostWithRelations) ?? null;
  },

  async create(input: Prisma.PostUncheckedCreateInput): Promise<PostWithRelations> {
    if (useDirectDatabase) {
      const { prisma } = await import("@/lib/prisma");
      return await prisma.post.create({ data: input, include: relations }) as PostWithRelations;
    }
    const { data, error } = await supabase
      .from("gieo_posts")
      .insert(input)
      .select(POST_SELECT)
      .single();
    if (error) throw new Error(error.message);
    return data as unknown as PostWithRelations;
  },

  async update(id: string, input: Record<string, unknown>): Promise<PostWithRelations> {
    if (useDirectDatabase) {
      const { prisma } = await import("@/lib/prisma");
      return await prisma.post.update({ where: { id }, data: input, include: relations }) as PostWithRelations;
    }
    const { data, error } = await supabase
      .from("gieo_posts")
      .update({ ...input, updatedAt: new Date().toISOString() })
      .eq("id", id)
      .select(POST_SELECT)
      .single();
    if (error) throw new Error(error.message);
    return data as unknown as PostWithRelations;
  },

  async delete(id: string): Promise<void> {
    if (useDirectDatabase) {
      const { prisma } = await import("@/lib/prisma");
      await prisma.post.delete({ where: { id } });
      return;
    }
    const { error } = await supabase.from("gieo_posts").delete().eq("id", id);
    if (error) throw new Error(error.message);
  },

  async countByType(type?: PostType): Promise<number> {
    if (useDirectDatabase) {
      const { prisma } = await import("@/lib/prisma");
      return prisma.post.count({ where: { type } });
    }
    let query = supabase
      .from("gieo_posts")
      .select("*", { count: "exact", head: true });
    if (type) query = query.eq("type", type);
    const { count } = await query;
    return count ?? 0;
  },
};
