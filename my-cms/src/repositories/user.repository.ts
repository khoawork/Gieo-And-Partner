import { supabase } from "@/lib/supabase";
import type { DbUserRow } from "@/models/user.model";
import type { UserRole } from "@/types";

export const userRepository = {
  async findAll(): Promise<DbUserRow[]> {
    const { data, error } = await supabase
      .from("gieo_users")
      .select("*")
      .order("createdAt", { ascending: false });
    if (error) return [];
    return (data ?? []) as DbUserRow[];
  },

  async findById(id: string): Promise<DbUserRow | null> {
    const { data, error } = await supabase
      .from("gieo_users")
      .select("*")
      .eq("id", id)
      .maybeSingle();
    if (error) return null;
    return (data as DbUserRow) ?? null;
  },

  async findByEmail(email: string): Promise<DbUserRow | null> {
    if (process.env.DATABASE_URL && !process.env.SUPABASE_SERVICE_ROLE_KEY?.trim()) {
      const { prisma } = await import("@/lib/prisma");
      const user = await prisma.user.findUnique({ where: { email } });
      if (!user) return null;

      const { role } = user;
      if (role !== "ADMIN" && role !== "EDITOR" && role !== "AUTHOR") {
        throw new Error("Invalid CMS user role");
      }
      return { ...user, role };
    }

    const { data, error } = await supabase
      .from("gieo_users")
      .select("*")
      .eq("email", email)
      .maybeSingle();
    if (error) throw new Error("Could not look up the CMS user", { cause: error });
    return (data as DbUserRow) ?? null;
  },

  async create(input: {
    name: string;
    email: string;
    passwordHash: string;
    role: UserRole;
    avatarUrl?: string | null;
    isActive?: boolean;
  }): Promise<DbUserRow> {
    const { data, error } = await supabase
      .from("gieo_users")
      .insert({
        name: input.name,
        email: input.email,
        passwordHash: input.passwordHash,
        role: input.role,
        avatarUrl: input.avatarUrl ?? null,
        isActive: input.isActive ?? true,
      })
      .select("*")
      .single();
    if (error) throw new Error(error.message);
    return data as DbUserRow;
  },

  async update(
    id: string,
    input: Partial<{
      name: string;
      email: string;
      passwordHash: string;
      role: UserRole;
      avatarUrl: string | null;
      isActive: boolean;
    }>
  ): Promise<DbUserRow> {
    const { data, error } = await supabase
      .from("gieo_users")
      .update({ ...input, updatedAt: new Date().toISOString() })
      .eq("id", id)
      .select("*")
      .single();
    if (error) throw new Error(error.message);
    return data as DbUserRow;
  },

  async delete(id: string): Promise<void> {
    const { error } = await supabase.from("gieo_users").delete().eq("id", id);
    if (error) throw new Error(error.message);
  },

  async count(): Promise<number> {
    const { count } = await supabase
      .from("gieo_users")
      .select("*", { count: "exact", head: true });
    return count ?? 0;
  },
};
