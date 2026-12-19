import { supabase } from "@/lib/supabase";

const useDirectDatabase = Boolean(process.env.DATABASE_URL && !process.env.SUPABASE_SERVICE_ROLE_KEY?.trim());

type SiteSettingValues = { key: string; valueVi: string; valueEn: string };

export const siteSettingsRepository = {
  async list(filter: { key?: string; prefix?: string } = {}) {
    if (useDirectDatabase) {
      const { prisma } = await import("@/lib/prisma");
      return prisma.siteSetting.findMany({
        where: { key: filter.prefix ? { startsWith: filter.prefix } : filter.key },
      });
    }

    let query = supabase.from("gieo_site_settings").select("*");
    if (filter.key) query = query.eq("key", filter.key);
    if (filter.prefix) query = query.like("key", `${filter.prefix}%`);

    const { data, error } = await query;
    if (error) throw new Error(error.message);
    return data ?? [];
  },

  async upsertMany(settings: SiteSettingValues[]) {
    if (useDirectDatabase) {
      const { prisma } = await import("@/lib/prisma");
      return prisma.$transaction(
        settings.map((values) => prisma.siteSetting.upsert({
          where: { key: values.key },
          create: values,
          update: { valueVi: values.valueVi, valueEn: values.valueEn },
        }))
      );
    }

    const updatedAt = new Date().toISOString();
    const { data, error } = await supabase.from("gieo_site_settings")
      .upsert(settings.map((values) => ({ ...values, updatedAt })), { onConflict: "key" })
      .select("*");
    if (error) throw new Error(error.message);
    return data;
  },
};
