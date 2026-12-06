import { supabase } from "@/lib/supabase";

export type SectionOverrides = Record<string, { vi: string; en: string }>;

export async function getPageSectionOverrides(
  pageSlug: string
): Promise<Record<string, SectionOverrides>> {
  const prefix = `page_${pageSlug}_`;
  const { data, error } = await supabase
    .from("gieo_site_settings")
    .select("key, valueVi, valueEn")
    .like("key", `${prefix}%`);

  if (error || !data) return {};

  const result: Record<string, SectionOverrides> = {};
  for (const row of data) {
    const rest = row.key.slice(prefix.length); // e.g. H01_title
    const sepIdx = rest.indexOf("_");
    if (sepIdx === -1) continue;
    const sectionId = rest.slice(0, sepIdx);
    const fieldKey = rest.slice(sepIdx + 1);
    if (!result[sectionId]) result[sectionId] = {};
    result[sectionId][fieldKey] = {
      vi: row.valueVi ?? "",
      en: row.valueEn ?? "",
    };
  }
  return result;
}
