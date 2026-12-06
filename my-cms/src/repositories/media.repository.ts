import { supabase } from "@/lib/supabase";
import type { MediaWithUser } from "@/models/media.model";

const MEDIA_SELECT = `
  *,
  uploadedBy:gieo_users(id, name)
`;

export const mediaRepository = {
  async findMany(params: {
    folder?: string;
    search?: string;
    page?: number;
    limit?: number;
  }): Promise<[MediaWithUser[], number]> {
    const page = Math.max(1, params.page ?? 1);
    const limit = Math.min(60, Math.max(1, params.limit ?? 24));
    const from = (page - 1) * limit;
    const to = from + limit - 1;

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
    const { data, error } = await supabase
      .from("gieo_media")
      .select(MEDIA_SELECT)
      .eq("id", id)
      .maybeSingle();
    if (error) return null;
    return (data as unknown as MediaWithUser) ?? null;
  },

  async create(input: Record<string, unknown>): Promise<MediaWithUser> {
    const { data, error } = await supabase
      .from("gieo_media")
      .insert(input)
      .select(MEDIA_SELECT)
      .single();
    if (error) throw new Error(error.message);
    return data as unknown as MediaWithUser;
  },

  async update(id: string, input: Record<string, unknown>): Promise<MediaWithUser> {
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
    const { error } = await supabase.from("gieo_media").delete().eq("id", id);
    if (error) throw new Error(error.message);
  },

  async count(): Promise<number> {
    const { count } = await supabase
      .from("gieo_media")
      .select("*", { count: "exact", head: true });
    return count ?? 0;
  },
};
