import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

export interface SidebarAdItem {
  id: string;
  title: string;
  imageUrl: string;
  linkUrl: string;
  variant?: "overlay" | "compact" | "poster";
}

export function SidebarAds({
  ads,
  isVi,
}: {
  ads: SidebarAdItem[];
  isVi: boolean;
}) {
  if (!ads.length) return null;

  return (
    <div className="space-y-3 print:hidden">
      <div className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
        {isVi ? "QUẢNG CÁO" : "SPONSORED"}
      </div>

      {ads.map((ad, idx) => {
        const href = ad.linkUrl || "/start-a-project";
        const isExternal = href.startsWith("http");
        const variant = ad.variant || "overlay";

        const content =
          variant === "compact" ? (
            <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-2.5 transition-all hover:border-[#1240FF]/40 hover:shadow-md">
              <div className="h-14 w-20 shrink-0 overflow-hidden rounded-xl bg-[#071D42]">
                {ad.imageUrl ? (
                  <img
                    loading="lazy"
                    decoding="async"
                    src={ad.imageUrl}
                    alt={ad.title}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="h-full w-full bg-gradient-to-br from-[#071D42] to-[#1240FF]" />
                )}
              </div>
              <div className="min-w-0 flex-1 text-xs font-bold text-[#050C19] group-hover:text-[#1240FF]">
                {ad.title}
              </div>
              <ArrowRight className="mr-1 h-4 w-4 shrink-0 text-slate-400 group-hover:text-[#1240FF]" />
            </div>
          ) : variant === "poster" ? (
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all hover:shadow-md">
              {ad.imageUrl ? (
                <img
                  loading="lazy"
                  decoding="async"
                  src={ad.imageUrl}
                  alt={ad.title}
                  className="w-full object-cover"
                />
              ) : (
                <div className="flex aspect-[16/10] items-center justify-center bg-gradient-to-br from-[#050C19] via-[#071D42] to-[#1240FF] p-6 text-center font-display text-sm font-bold text-white">
                  {ad.title}
                </div>
              )}
            </div>
          ) : (
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-slate-200 bg-[#071D42]">
              {ad.imageUrl ? (
                <img
                  loading="lazy"
                  decoding="async"
                  src={ad.imageUrl}
                  alt={ad.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              ) : (
                <div className="h-full w-full bg-gradient-to-br from-[#050C19] via-[#071D42] to-[#1240FF]" />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 p-4 text-white">
                <span className="text-sm font-bold leading-snug">{ad.title}</span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#00C9EF]" />
              </div>
            </div>
          );

        return isExternal ? (
          <a
            key={ad.id || idx}
            href={href}
            target="_blank"
            rel="noreferrer"
            className="group block"
          >
            {content}
          </a>
        ) : (
          <Link key={ad.id || idx} href={href} className="group block">
            {content}
          </Link>
        );
      })}
    </div>
  );
}
