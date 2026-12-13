import { unstable_cache } from "next/cache";
import { supabase } from "@/lib/supabase";
import { SERVICES_DATA } from "@/data/gieo-content";
import type { Locale } from "@/types";

export interface DynamicServiceItem {
  slug: string;
  code: string;
  name: string;
  tagline: string;
  heroTitle: string;
  description: string;
  iconName: string;
  isVisible: boolean;
  capabilities: { name: string; description: string }[];
}

export async function getServicesList(
  locale: Locale,
  options?: { includeHidden?: boolean }
): Promise<DynamicServiceItem[]> {
  const isVi = locale === "vi";
  const ov = await getPageSectionOverrides("services");
  const raw = isVi
    ? ov.S01?.items?.vi
    : ov.S01?.items?.en || ov.S01?.items?.vi;

  let list: DynamicServiceItem[] = SERVICES_DATA.map((s) => ({
    slug: s.slug,
    code: s.code,
    name: isVi ? s.nameVi : s.nameEn,
    tagline: isVi ? s.taglineVi : s.taglineEn,
    heroTitle: isVi ? s.heroTitleVi : s.heroTitleEn,
    description: isVi ? s.descriptionVi : s.descriptionEn,
    iconName: s.iconName,
    isVisible: true,
    capabilities: s.capabilities.map((c) => ({
      name: c.name,
      description: isVi ? c.descriptionVi : c.descriptionEn,
    })),
  }));

  if (raw) {
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        list = parsed;
      }
    } catch {
      // fallback to default SERVICES_DATA
    }
  }

  return options?.includeHidden
    ? list
    : list.filter((s) => s.isVisible !== false);
}

export type SectionOverrides = Record<string, { vi: string; en: string }>;

const isDev = process.env.NODE_ENV === "development";

async function loadPageSectionOverrides(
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
    const rest = row.key.slice(prefix.length);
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

const fetchPageSectionOverrides = unstable_cache(
  loadPageSectionOverrides,
  ["page-section-overrides"],
  { revalidate: 60, tags: ["cms-data"] }
);

export async function getPageSectionOverrides(
  pageSlug: string
): Promise<Record<string, SectionOverrides>> {
  return isDev
    ? loadPageSectionOverrides(pageSlug)
    : fetchPageSectionOverrides(pageSlug);
}

async function loadHeroVideoSetting(): Promise<{
  valueVi: string;
  valueEn: string;
} | null> {
  const { data } = await supabase
    .from("gieo_site_settings")
    .select("valueVi, valueEn")
    .eq("key", "hero_video_url")
    .maybeSingle();
  return data ?? null;
}

const fetchHeroVideoSetting = unstable_cache(
  loadHeroVideoSetting,
  ["hero-video-setting"],
  { revalidate: 60, tags: ["cms-data"] }
);

export async function getHeroVideoSetting() {
  return isDev ? loadHeroVideoSetting() : fetchHeroVideoSetting();
}
