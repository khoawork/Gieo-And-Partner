import { unstable_cache } from "next/cache";
import { cache } from "react";
import { CMS_CACHE_TAGS } from "@/lib/cms-cache";
import { siteSettingsRepository } from "@/repositories/site-settings.repository";
import { homeServiceKey, SERVICES_DATA } from "@/data/gieo-content";
import { pageImages } from "@/data/page-images";
import type { Locale } from "@/types";

export interface DynamicServiceItem {
  slug: string;
  code: string;
  name: string;
  tagline: string;
  heroTitle: string;
  description: string;
  iconName: string;
  imageUrl?: string;
  isVisible: boolean;
  capabilities: { name: string; description: string }[];
}

export async function getServicesList(
  locale: Locale,
  options?: { includeHidden?: boolean }
): Promise<DynamicServiceItem[]> {
  const isVi = locale === "vi";
  const [ov, home] = await Promise.all([
    getPageSectionOverrides("services"),
    getPageSectionOverrides("home"),
  ]);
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

  return list
    .filter((s) => options?.includeHidden || s.isVisible !== false)
    .map((s) => ({
      ...s,
      imageUrl: s.imageUrl?.trim() || home.H03?.[`${homeServiceKey(s.slug)}ImageUrl`]?.[locale],
    }));
}

export type SectionOverrides = Record<string, { vi: string; en: string }>;

async function loadPageSectionOverrides(
  pageSlug: string
): Promise<Record<string, SectionOverrides>> {
  const prefix = `page_${pageSlug}_`;
  const rows = await siteSettingsRepository.list({ prefix });

  const result: Record<string, SectionOverrides> = {};
  for (const row of rows) {
    if (!row.key.startsWith(prefix)) continue;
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
  { revalidate: 60, tags: [CMS_CACHE_TAGS.pageSections] }
);

export const getPageSectionOverrides = cache(async (
  pageSlug: string
): Promise<Record<string, SectionOverrides>> => {
  let saved: Record<string, SectionOverrides>;
  try {
    saved = await fetchPageSectionOverrides(pageSlug);
  } catch {
    saved = {};
  }

  const sections = { ...saved };
  for (const [sectionId, images] of Object.entries(pageImages[pageSlug] ?? {})) {
    const defaults = Object.fromEntries(
      Object.entries(images).map(([field, url]) => [field, { vi: url, en: url }])
    );
    sections[sectionId] = { ...defaults, ...saved[sectionId] };
  }
  return sections;
});

async function loadHeroVideoSetting(): Promise<{
  valueVi: string;
  valueEn: string;
} | null> {
  const [data] = await siteSettingsRepository.list({ key: "hero_video_url" });
  return data ?? null;
}

const fetchHeroVideoSetting = unstable_cache(
  loadHeroVideoSetting,
  ["hero-video-setting"],
  { revalidate: 60, tags: [CMS_CACHE_TAGS.heroVideo] }
);

export async function getHeroVideoSetting() {
  try {
    return await fetchHeroVideoSetting();
  } catch {
    return null;
  }
}
