import Link from "next/link";
import { GieoLogo } from "@/components/ui/GieoLogo";
import { CONTACT_INFO } from "@/data/gieo-content";
import type { Locale } from "@/types";

export function Footer({ locale }: { locale: Locale }) {
  const year = new Date().getFullYear() < 2027 ? 2027 : new Date().getFullYear();

  return (
    <footer className="bg-[#050C19] text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <GieoLogo variant="light" className="h-9" />
            <p className="mt-4 font-display text-sm font-semibold tracking-wider text-[#00C9EF]">
              GIEO &amp; PARTNER – SOW IDEAS. GROW IMPACT.
            </p>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-300">
              {locale === "vi"
                ? "Đối tác sáng tạo và phát triển chiến lược. Đồng hành chuyển hóa ý tưởng thành chiến lược, sản phẩm, trải nghiệm và giá trị dài lâu."
                : "Your Creative & Strategic Partner. Turning creative ideas into strategies, products, experiences and lasting impact."}
            </p>
          </div>

          <div>
            <h3 className="font-display text-xs font-semibold uppercase tracking-widest text-[#00C9EF]">
              {locale === "vi" ? "Khám phá" : "Explore"}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              <li>
                <Link href="/about" className="hover:text-white">
                  {locale === "vi" ? "Giới thiệu" : "About Us"}
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-white">
                  {locale === "vi" ? "Lĩnh vực hoạt động" : "Services"}
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-white">
                  {locale === "vi" ? "Dự án" : "Projects"}
                </Link>
              </li>
              <li>
                <Link href="/insights" className="hover:text-white">
                  {locale === "vi" ? "Tin tức & Góc nhìn" : "Insights"}
                </Link>
              </li>
              <li>
                <Link href="/careers" className="hover:text-white">
                  {locale === "vi" ? "Tuyển dụng" : "Careers"}
                </Link>
              </li>
              <li>
                <Link href="/company-profile" className="hover:text-white">
                  {locale === "vi" ? "Hồ sơ năng lực" : "Company Profile"}
                </Link>
              </li>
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
            <Link href="/privacy-policy" className="hover:text-white">
              {locale === "vi" ? "Chính sách bảo mật" : "Privacy Policy"}
            </Link>
            <Link href="/terms-of-use" className="hover:text-white">
              {locale === "vi" ? "Điều khoản sử dụng" : "Terms of Use"}
            </Link>
            <Link href="/dashboard" className="text-slate-500 hover:text-[#00C9EF]">
              CMS Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
