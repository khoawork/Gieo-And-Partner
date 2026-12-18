import { cookies } from "next/headers";
import { cache } from "react";
import type { Locale } from "@/types";

export const LOCALE_COOKIE = "gieo_locale";

export const getServerLocale = cache(async (): Promise<Locale> => {
  const store = await cookies();
  const val = store.get(LOCALE_COOKIE)?.value;
  return val === "en" ? "en" : "vi";
});
