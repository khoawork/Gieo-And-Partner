import { unstable_cache } from "next/cache";
import {
  defaultSiteAppearance,
  SITE_APPEARANCE_KEY,
  siteAppearanceSchema,
} from "@/data/site-appearance";
import { supabase } from "@/lib/supabase";

export const getSiteAppearance = unstable_cache(
  async () => {
    const { data } = await supabase
      .from("gieo_site_settings")
      .select("valueVi")
      .eq("key", SITE_APPEARANCE_KEY)
      .maybeSingle();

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
