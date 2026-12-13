import Link from "next/link";
import { GieoLogo } from "@/components/ui/GieoLogo";
import { CONTACT_INFO } from "@/data/gieo-content";
import { getPageSectionOverrides } from "@/lib/page-content";
import type { NavigationItem } from "@/data/site-appearance";
import type { Locale } from "@/types";

export async function Footer({
  locale,
  logoUrl,
  exploreItems,
  footerLinks,
}: {
  locale: Locale;
  logoUrl: string;
  exploreItems: NavigationItem[];
  footerLinks: NavigationItem[];
}) {
  const year = new Date().getFullYear() < 2027 ? 2027 : new Date().getFullYear();
  const brandingOv = await getPageSectionOverrides("branding");
  const isVi = locale === "vi";
  const tagline =
    (isVi ? brandingOv.BR01?.tagline?.vi : brandingOv.BR01?.tagline?.en) ||
    "GIEO & PARTNER – SOW IDEAS. GROW IMPACT.";
  const footerDesc =
    (isVi ? brandingOv.BR01?.footerDesc?.vi : brandingOv.BR01?.footerDesc?.en) ||
    (isVi
      ? "Đối tác sáng tạo và phát triển chiến lược. Đồng hành chuyển hóa ý tưởng thành chiến lược, sản phẩm, trải nghiệm và giá trị dài lâu."
      : "Your Creative & Strategic Partner. Turning creative ideas into strategies, products, experiences and lasting impact.");

  return (
    <footer className="bg-[#050C19] text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <GieoLogo src={logoUrl} variant="light" className="h-9" />
            <p className="mt-4 font-display text-sm font-semibold tracking-wider text-[#00C9EF]">
              {tagline}
            </p>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-300">
              {footerDesc}
            </p>
          </div>

          <div>
            <h3 className="font-display text-xs font-semibold uppercase tracking-widest text-[#00C9EF]">
              {locale === "vi" ? "Khám phá" : "Explore"}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              {exploreItems.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-white">
                    {item[locale]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-xs font-semibold uppercase tracking-widest text-[#00C9EF]">
              {locale === "vi" ? "Liên hệ" : "Contact"}
            </h3>
            <div className="mt-4 space-y-2.5 text-sm text-slate-300">
              <p className="font-medium text-white">{CONTACT_INFO.founder}</p>
              <p>{locale === "vi" ? CONTACT_INFO.addressVi : CONTACT_INFO.addressEn}</p>
              <p>
                <a href={`tel:${CONTACT_INFO.phone.replace(/\s/g, "")}`} className="hover:text-[#00C9EF]">
                  {CONTACT_INFO.phone}
                </a>
              </p>
              <p>
                <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-[#00C9EF]">
                  {CONTACT_INFO.email}
                </a>
              </p>
              <p className="text-slate-400">{CONTACT_INFO.website}</p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>© GIEO &amp; PARTNER {year}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            {footerLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={item.href === "/dashboard" ? "text-slate-500 hover:text-[#00C9EF]" : "hover:text-white"}
              >
                {item[locale]}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
