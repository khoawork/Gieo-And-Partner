import { supabase } from "@/lib/supabase";
import type { DbCategoryRow } from "@/models/category.model";
import type { CategoryType } from "@/types";

export const categoryRepository = {
  async findAll(type?: CategoryType): Promise<DbCategoryRow[]> {
    if (process.env.DATABASE_URL && !process.env.SUPABASE_SERVICE_ROLE_KEY?.trim()) {
      const { prisma } = await import("@/lib/prisma");
      return await prisma.category.findMany({
        where: { type },
        orderBy: [{ order: "asc" }, { createdAt: "asc" }],
      }) as DbCategoryRow[];
    }
    let query = supabase
      .from("gieo_categories")
      .select("*")
      .order("order", { ascending: true })
      .order("createdAt", { ascending: true });

    if (type) query = query.eq("type", type);
    const { data, error } = await query;
    if (error) throw new Error(error.message);
    return (data ?? []) as DbCategoryRow[];
  },

  async findById(id: string): Promise<DbCategoryRow | null> {
    const { data, error } = await supabase
      .from("gieo_categories")
      .select("*")
      .eq("id", id)
      .maybeSingle();
    if (error) return null;
    return (data as DbCategoryRow) ?? null;
  },

  async findBySlug(slug: string): Promise<DbCategoryRow | null> {
    const { data, error } = await supabase
      .from("gieo_categories")
      .select("*")
      .eq("slug", slug)
      .maybeSingle();
    if (error) return null;
    return (data as DbCategoryRow) ?? null;
  },

  async create(input: Record<string, unknown>): Promise<DbCategoryRow> {
    const { data, error } = await supabase
      .from("gieo_categories")
      .insert(input)
      .select("*")
      .single();
    if (error) throw new Error(error.message);
    return data as DbCategoryRow;
  },

  async update(id: string, input: Record<string, unknown>): Promise<DbCategoryRow> {
    const { data, error } = await supabase
      .from("gieo_categories")
      .update({ ...input, updatedAt: new Date().toISOString() })
      .eq("id", id)
      .select("*")
      .single();
    if (error) throw new Error(error.message);
    return data as DbCategoryRow;
  },

  async delete(id: string): Promise<void> {
    const { error } = await supabase.from("gieo_categories").delete().eq("id", id);
    if (error) throw new Error(error.message);
  },

  async count(): Promise<number> {
    const { count } = await supabase
      .from("gieo_categories")
      .select("*", { count: "exact", head: true });
    return count ?? 0;
  },
};
