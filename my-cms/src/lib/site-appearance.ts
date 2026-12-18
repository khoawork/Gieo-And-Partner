import { unstable_cache } from "next/cache";
import { cache } from "react";
import {
  defaultSiteAppearance,
  SITE_APPEARANCE_KEY,
  siteAppearanceSchema,
} from "@/data/site-appearance";
import { siteSettingsRepository } from "@/repositories/site-settings.repository";

const fetchSiteAppearance = unstable_cache(
  async () => {
    const [data] = await siteSettingsRepository.list({ key: SITE_APPEARANCE_KEY });

    if (data?.valueVi) {
      try {
        const parsed = siteAppearanceSchema.safeParse(JSON.parse(data.valueVi));
        if (parsed.success) return parsed.data;
      } catch {
        // Use the default appearance when the stored JSON cannot be read.
      }
    }

    return defaultSiteAppearance;
  },
  [SITE_APPEARANCE_KEY],
  { revalidate: 60, tags: [SITE_APPEARANCE_KEY] }
);

export const getSiteAppearance = cache(async () => {
  try {
    return await fetchSiteAppearance();
  } catch {
    return defaultSiteAppearance;
  }
});
