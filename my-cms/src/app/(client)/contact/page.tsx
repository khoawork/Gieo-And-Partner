import { Mail, MapPin, Phone } from "lucide-react";
import { getServerLocale } from "@/lib/i18n";
import { getPageSectionOverrides } from "@/lib/page-content";
import { CONTACT_INFO } from "@/data/gieo-content";
import { ProjectInquiryForm } from "@/components/client/ProjectInquiryForm";

export const dynamic = "force-dynamic";

export default async function ContactPage() {
  const locale = await getServerLocale();
  const isVi = locale === "vi";
  const pageOverrides = await getPageSectionOverrides("contact");
  const ov = (sec: string, key: string, fallback: string) => {
    const val = isVi ? pageOverrides[sec]?.[key]?.vi : pageOverrides[sec]?.[key]?.en;
    return val || fallback;
  };

  const phoneVal = ov("L02", "phone", CONTACT_INFO.phone);
  const emailVal = ov("L02", "email", CONTACT_INFO.email);
  const heroImg = ov("L01", "heroImageUrl", "");

  return (
    <div>
      <section
        className={`relative flex min-h-[60vh] items-center overflow-hidden text-white ${
          heroImg ? "bg-black" : "gieo-hero-bg"
        }`}
      >
        {heroImg && (
          <>
            <img
              src={heroImg}
              alt="Contact GIEO & Partner"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/65 via-black/35 to-transparent" />
          </>
        )}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-14 pt-28 sm:px-6 sm:pb-16 sm:pt-32 lg:px-8">
          <p className="font-display text-xs font-semibold uppercase tracking-widest text-[#00C9EF]">
            {ov("L01", "eyebrow", "CONTACT US")}
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold sm:text-5xl">
            {ov("L01", "title", "LET’S CREATE SOMETHING MEANINGFUL.")}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-200">
            {ov(
              "L01",
              "description",
              isVi
                ? "Bạn đang tìm kiếm một đối tác sáng tạo, giải pháp thương hiệu, chiến dịch truyền thông hay đội ngũ đồng hành phát triển dự án? GIEO sẵn sàng lắng nghe, kết nối và cùng bạn phát triển những ý tưởng mới."
                : "Looking for a creative partner, brand solution, communication campaign or team to develop a project with? GIEO is ready to listen, connect and develop new ideas with you."
            )}
          </p>
        </div>
      </section>

      <section className="bg-slate-50 py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-8">
              <h2 className="font-display text-xl font-bold text-[#050C19]">
                GET IN TOUCH
              </h2>
              <p className="mt-2 text-sm font-semibold text-[#1240FF]">
                {ov("L02", "company", CONTACT_INFO.company)}
              </p>
              <p className="mt-1 text-sm text-slate-700">
                {ov("L02", "founder", CONTACT_INFO.founder)}
              </p>

              <div className="mt-6 space-y-4 text-sm text-slate-600">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#1240FF]" />
                  <span>
                    {ov("L02", "address", isVi ? CONTACT_INFO.addressVi : CONTACT_INFO.addressEn)}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 shrink-0 text-[#1240FF]" />
                  <a href={`tel:${phoneVal.replace(/\s/g, "")}`} className="hover:text-[#1240FF]">
                    {phoneVal}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 shrink-0 text-[#1240FF]" />
                  <a href={`mailto:${emailVal}`} className="hover:text-[#1240FF]">
                    {emailVal}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ProjectInquiryForm locale={locale} />
          </div>
        </div>
      </section>
    </div>
  );
}
