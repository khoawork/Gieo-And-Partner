import { supabase } from "@/lib/supabase";
import type { Prisma } from "@prisma/client";
import type { MediaWithUser } from "@/models/media.model";
import type { UpdateMediaInput } from "@/validators/media.validator";

const MEDIA_SELECT = `
  *,
  uploadedBy:gieo_users(id, name)
`;
const withUploader = { uploadedBy: { select: { id: true, name: true } } } as const;
const useDirectDatabase = Boolean(process.env.DATABASE_URL && !process.env.SUPABASE_SERVICE_ROLE_KEY?.trim());

export const mediaRepository = {
  async findMany(params: {
    folder?: string;
    search?: string;
    page?: number;
    limit?: number;
  }): Promise<[MediaWithUser[], number]> {
    const { page: requestedPage = 1, limit: requestedLimit = 24 } = params;
    const page = Number.isFinite(requestedPage) ? Math.max(1, Math.trunc(requestedPage)) : 1;
    const limit = Number.isFinite(requestedLimit) ? Math.min(60, Math.max(1, Math.trunc(requestedLimit))) : 24;
    const from = (page - 1) * limit;
    const to = from + limit - 1;

    if (useDirectDatabase) {
      const { prisma } = await import("@/lib/prisma");
      const where: Prisma.MediaWhereInput = {};
      if (params.folder && params.folder !== "all") where.folder = params.folder;
      if (params.search) {
        const text = { contains: params.search, mode: "insensitive" } as const;
        where.OR = [{ originalName: text }, { altVi: text }, { altEn: text }];
      }
      return prisma.$transaction([
        prisma.media.findMany({ where, include: withUploader, orderBy: { createdAt: "desc" }, skip: from, take: limit }),
        prisma.media.count({ where }),
      ]);
    }

    let query = supabase
      .from("gieo_media")
      .select(MEDIA_SELECT, { count: "exact" });

    if (params.folder && params.folder !== "all") {
      query = query.eq("folder", params.folder);
    }
    if (params.search) {
      const s = params.search;
      query = query.or(
        `originalName.ilike.%${s}%,altVi.ilike.%${s}%,altEn.ilike.%${s}%`
      );
    }

    const { data, count, error } = await query
      .order("createdAt", { ascending: false })
      .range(from, to);

    if (error) return [[], 0];
    return [(data ?? []) as unknown as MediaWithUser[], count ?? 0];
  },

  async findById(id: string): Promise<MediaWithUser | null> {
    if (useDirectDatabase) {
      const { prisma } = await import("@/lib/prisma");
      return prisma.media.findUnique({ where: { id }, include: withUploader });
    }

    const { data, error } = await supabase
      .from("gieo_media")
      .select(MEDIA_SELECT)
      .eq("id", id)
      .maybeSingle();
    if (error) return null;
    return (data as unknown as MediaWithUser) ?? null;
  },

  async create(input: Prisma.MediaUncheckedCreateInput): Promise<MediaWithUser> {
    if (useDirectDatabase) {
      const { prisma } = await import("@/lib/prisma");
      return prisma.media.create({ data: input, include: withUploader });
    }

    const { data, error } = await supabase
      .from("gieo_media")
      .insert(input)
      .select(MEDIA_SELECT)
      .single();
    if (error) throw new Error(error.message);
    return data as unknown as MediaWithUser;
  },

  async update(id: string, input: UpdateMediaInput): Promise<MediaWithUser> {
    if (useDirectDatabase) {
      const { prisma } = await import("@/lib/prisma");
      return prisma.media.update({ where: { id }, data: input, include: withUploader });
    }

    const { data, error } = await supabase
      .from("gieo_media")
      .update({ ...input, updatedAt: new Date().toISOString() })
      .eq("id", id)
      .select(MEDIA_SELECT)
      .single();
    if (error) throw new Error(error.message);
    return data as unknown as MediaWithUser;
  },

  async delete(id: string): Promise<void> {
    if (useDirectDatabase) {
      const { prisma } = await import("@/lib/prisma");
      await prisma.media.delete({ where: { id } });
      return;
    }

    const { error } = await supabase.from("gieo_media").delete().eq("id", id);
    if (error) throw new Error(error.message);
  },

  async count(): Promise<number> {
    if (useDirectDatabase) {
      const { prisma } = await import("@/lib/prisma");
      return prisma.media.count();
    }

    const { count } = await supabase
      .from("gieo_media")
      .select("*", { count: "exact", head: true });
    return count ?? 0;
  },
};
