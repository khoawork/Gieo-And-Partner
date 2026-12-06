import { cookies } from "next/headers";
import type { Locale } from "@/types";

export const LOCALE_COOKIE = "gieo_locale";

export async function getServerLocale(): Promise<Locale> {
  const store = await cookies();
  const val = store.get(LOCALE_COOKIE)?.value;
  return val === "en" ? "en" : "vi";
}
