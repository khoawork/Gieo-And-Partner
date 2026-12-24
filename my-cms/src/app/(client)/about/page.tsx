import { CmsImage } from "@/components/ui/CmsImage";
import Link from "next/link";
import { ArrowRight, UserCheck } from "lucide-react";
import { getServerLocale } from "@/lib/i18n";
import { getPageSectionOverrides } from "@/lib/page-content";
import {
  CONTACT_INFO,
  CORE_VALUES_GIEOA,
  SERVICES_DATA,
} from "@/data/gieo-content";
import { ServiceIcon } from "@/components/ui/ServiceIcon";

export const dynamic = "force-dynamic";

export default async function AboutPage() {
  const locale = await getServerLocale();
  const isVi = locale === "vi";
  const pageOverrides = await getPageSectionOverrides("about");
  const ov = (sec: string, key: string, fallback: string) => {
    const val = isVi ? pageOverrides[sec]?.[key]?.vi : pageOverrides[sec]?.[key]?.en;
    return val || fallback;
  };

  const heroImg = ov("A01", "heroImageUrl", "");
  const whoImg = ov("A02", "whoImageUrl", "");
  const meaningImg = ov("A02", "meaningImageUrl", "");
  const founderImg = ov("A08", "founderImageUrl", "");
  const profileImg = ov("A08", "profileImageUrl", "");
  const profileFileUrl = ov("A08", "profileFileUrl", "");
  const profileDownloadHref = profileFileUrl
    ? profileFileUrl.startsWith("/api/media/file")
      ? `${profileFileUrl}${profileFileUrl.includes("?") ? "&" : "?"}download=1`
      : profileFileUrl
    : "";

  return (
    <div>
      {/* A01 · Hero */}
      <section
        className={`relative flex min-h-[60vh] items-center overflow-hidden text-white ${
          heroImg ? "bg-black" : "gieo-hero-bg"
        }`}
      >
        {heroImg && (
          <>
            <CmsImage
              fill
              sizes="100vw"
              loading="eager"
              fetchPriority="high"
              src={heroImg}
              alt="About GIEO & Partner"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/65 via-black/35 to-transparent" />
          </>
        )}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-14 pt-28 sm:px-6 sm:pb-16 sm:pt-32 lg:px-8">
          <h1 className="max-w-4xl font-display text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            {ov("A01", "title", "EVERY IMPACT BEGINS WITH AN IDEA.")}
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-slate-200">
            {ov(
              "A01",
              "description",
              isVi
                ? "Mọi giá trị lớn đều bắt đầu từ một ý tưởng. GIEO tin rằng những thay đổi có ý nghĩa được khởi nguồn từ sự thấu hiểu, tư duy sáng tạo và tinh thần chủ động hành động."
                : "Every impact begins with an idea. At GIEO, we believe meaningful change starts with understanding, creative thinking and proactive action."
            )}
          </p>
        </div>
      </section>

      {/* A02 & A03 · Who We Are & Meaning of GIEO (Zigzag 2 Rows) */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl space-y-16 px-4 sm:px-6 lg:px-8">
          {/* Row 1: Chúng tôi là ai -> Ảnh */}
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 p-8">
        
              <h2 className="mt-2 font-display text-2xl font-bold text-[#050C19]">
                {ov("A02", "whoTitle", isVi ? "Chúng tôi là ai?" : "Multidisciplinary Creative Partner")}
              </h2>
              <p className="mt-4 leading-relaxed text-slate-600">
                {ov(
                  "A02",
                  "whoDesc",
                  isVi
                    ? "GIEO & Partner định hướng trở thành đối tác sáng tạo đa lĩnh vực, đồng hành cùng doanh nghiệp, tổ chức và cộng đồng trong xây dựng thương hiệu, truyền thông, kiến tạo trải nghiệm và phát huy giá trị văn hóa. Bằng cách kết hợp chiến lược, nghệ thuật, công nghệ và năng lực tổ chức, GIEO hướng đến giải pháp có tính ứng dụng cao và giá trị lâu dài."
                    : "GIEO & Partner aims to be a multidisciplinary creative partner, working with businesses, organizations and communities on branding, communications, experiences and cultural value. By combining strategy, art, technology and delivery capabilities, we aim to develop practical solutions with lasting value."
                )}
              </p>
            </div>

            <div className="aspect-[16/10] overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
              {whoImg ? (
                <img
                  loading="lazy"
                  decoding="async"
                  src={whoImg}
                  alt={ov("A02", "whoTitle", "Who we are")}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#050C19] via-[#071D42] to-[#1240FF] p-8 text-center font-display text-lg font-bold text-[#00C9EF]">
                  WHO WE ARE · GIEO &amp; PARTNER
                </div>
              )}
            </div>
          </div>

          {/* Row 2: Ảnh -> Câu chuyện thương hiệu */}
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div className="order-2 aspect-[16/10] overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 lg:order-1">
              {meaningImg ? (
                <img
                  loading="lazy"
                  decoding="async"
                  src={meaningImg}
                  alt={ov("A02", "meaningTitle", "Brand Story")}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#071D42] to-[#050C19] p-8 text-center font-display text-lg font-bold text-[#00C9EF]">
                  THE MEANING OF GIEO
                </div>
              )}
            </div>

            <div className="order-1 rounded-2xl border border-slate-200 bg-slate-50 p-8 lg:order-2">
          
              <h2 className="mt-2 font-display text-2xl font-bold text-[#050C19]">
                {ov("A02", "meaningTitle", isVi ? "Câu chuyện thương hiệu" : "Our Brand Story")}
              </h2>
              <p className="mt-4 leading-relaxed text-slate-600">
                {ov(
                  "A02",
                  "meaningDesc",
                  isVi
                    ? "GIEO bắt nguồn từ hành động gieo một hạt giống để khởi đầu sự phát triển. Trong sáng tạo, đó là ý tưởng; trong kinh doanh, đó là cơ hội; trong cộng đồng, đó là giá trị được trao truyền. PARTNER thể hiện tinh thần đồng hành, hợp tác và cùng phát triển trên nền tảng tin cậy."
                    : "GIEO takes its name from the act of sowing a seed to begin a journey of growth. In creativity, that seed is an idea; in business, an opportunity; in community, a value passed forward. PARTNER expresses a commitment to collaboration, trust and shared growth."
                )}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* A04 · Sow Ideas / Grow Impact */}
      <section className="grid lg:grid-cols-2">
        <div className="bg-[#050C19] px-8 py-16 text-white sm:px-14 lg:py-20">
          <p className="font-display text-xs font-semibold uppercase tracking-widest text-[#00C9EF]">
            01 / SOW IDEAS
          </p>
          <h3 className="mt-3 font-display text-3xl font-bold">
            {isVi ? "Gieo ý tưởng" : "Spark Creativity"}
          </h3>
          <p className="mt-4 max-w-md text-slate-300">
            {isVi
              ? "Khơi nguồn sáng tạo, khám phá tiềm năng và mở ra cơ hội mới. Ý tưởng là điểm khởi đầu."
              : "Spark creativity, discover potential and open new opportunities. Ideas are the starting point."}
          </p>
        </div>
        <div className="bg-[#1240FF] px-8 py-16 text-white sm:px-14 lg:py-20">
          <p className="font-display text-xs font-semibold uppercase tracking-widest text-[#D5E9FC]">
            02 / GROW IMPACT
          </p>
          <h3 className="mt-3 font-display text-3xl font-bold">
            {isVi ? "Lan tỏa giá trị" : "Nurture & Translate"}
          </h3>
          <p className="mt-4 max-w-md text-blue-100">
            {isVi
              ? "Nuôi dưỡng và hiện thực hóa ý tưởng thành sản phẩm, trải nghiệm và tác động tích cực, lâu dài. Giá trị là đích đến."
              : "Nurture and translate ideas into products, experiences and positive, lasting impact. Value is the destination."}
          </p>
        </div>
      </section>

      {/* A05 · Vision / Mission / Ambition */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 p-7">
              <div className="font-display text-xs font-bold uppercase tracking-widest text-[#1240FF]">
                {isVi ? "Tầm nhìn" : "Vision"}
              </div>
              <p className="mt-3 text-base font-medium leading-relaxed text-[#050C19]">
                {ov(
                  "A05",
                  "vision",
                  isVi
                    ? "Trở thành đối tác sáng tạo đa lĩnh vực có bản sắc riêng tại Việt Nam."
                    : "To become a distinctive multidisciplinary creative partner in Vietnam."
                )}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 p-7">
              <div className="font-display text-xs font-bold uppercase tracking-widest text-[#1240FF]">
                {isVi ? "Sứ mệnh" : "Mission"}
              </div>
              <p className="mt-3 text-base font-medium leading-relaxed text-[#050C19]">
                {ov(
                  "A05",
                  "mission",
                  isVi
                    ? "Đồng hành chuyển hóa ý tưởng thành giải pháp sáng tạo, hiệu quả, phát huy giá trị bản địa."
                    : "To turn ideas into creative, effective solutions and advance local cultural value."
                )}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 p-7">
              <div className="font-display text-xs font-bold uppercase tracking-widest text-[#1240FF]">
                {isVi ? "Khát vọng" : "Ambition"}
              </div>
              <p className="mt-3 text-base font-medium leading-relaxed text-[#050C19]">
                {ov(
                  "A05",
                  "ambition",
                  isVi
                    ? "Gieo những ý tưởng mang bản sắc Việt, phát triển giá trị có khả năng vươn xa."
                    : "To sow ideas rooted in Vietnamese identity and grow value that can reach further."
                )}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* A06 · Core Values G.I.E.O.A */}
      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold text-[#050C19]">
            OUR CORE VALUES — G.I.E.O.A
          </h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {CORE_VALUES_GIEOA.map((val) => (
              <div key={val.letter} className="rounded-2xl border border-slate-200 bg-white p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#071D42] font-display text-2xl font-bold text-[#00C9EF]">
                  {val.letter}
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-[#050C19]">
                  {val.name}
                </h3>
                <p className="mt-2 text-sm text-slate-600">{isVi ? val.vi : val.en}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* A07 · The GIEO Ecosystem */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold text-[#050C19]">
            THE GIEO ECOSYSTEM
          </h2>
          <p className="mt-3 max-w-2xl text-slate-600">
            {isVi
              ? "Sáu lĩnh vực có thể triển khai độc lập hoặc tích hợp, bảo đảm sự nhất quán giữa ý tưởng, trải nghiệm và giá trị hướng đến."
              : "Our six fields can work independently or together, aligning ideas, experiences and intended value."}
          </p>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES_DATA.map((svc) => (
              <Link
                key={svc.slug}
                href={`/services/${svc.slug}`}
                className="flex items-center gap-4 rounded-xl border border-slate-200 p-5 transition-colors hover:border-[#1240FF] hover:bg-[#D5E9FC]/20"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#1240FF] text-white">
                  <ServiceIcon name={svc.iconName} className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-display font-bold text-[#050C19]">
                    {isVi ? svc.nameVi : svc.nameEn}
                  </div>
                  <div className="text-xs text-slate-500">{svc.code}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* A08 & A09 · People & Company Profile */}
      <section className="border-t border-slate-200 bg-slate-50 py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="rounded-2xl border border-slate-200 bg-white p-8">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#1240FF]">
              <UserCheck className="h-4 w-4" />
              THE PEOPLE BEHIND THE IDEAS
            </div>
            <div className="mt-5 flex flex-col gap-5 sm:flex-row sm:items-start">
              <div className="h-24 w-24 shrink-0 overflow-hidden rounded-2xl bg-[#071D42]">
                {founderImg ? (
                  <img
                    loading="lazy"
                    decoding="async"
                    src={founderImg}
                    alt={ov("A08", "founder", CONTACT_INFO.founder)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center font-display text-2xl font-bold text-[#00C9EF]">
                    QK
                  </div>
                )}
              </div>
              <div>
                <h3 className="font-display text-2xl font-bold text-[#050C19]">
                  {ov("A08", "founder", CONTACT_INFO.founder)}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#1240FF]">
                  {ov("A08", "titles", CONTACT_INFO.founderTitles)}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {ov(
                    "A08",
                    "bio",
                    isVi
                      ? "Định hướng chiến lược thương hiệu, phát triển hệ sinh thái sáng tạo và kết nối nguồn lực triển khai dự án."
                      : "Guides brand strategy, creative ecosystem development and project resource coordination."
                  )}
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl bg-[#071D42] p-8 text-white">
            <div>
              <h3 className="font-display text-2xl font-bold">
                {isVi ? "Hồ sơ năng lực GIEO & Partner" : "GIEO & Partner Company Profile"}
              </h3>
              <p className="mt-3 text-sm text-slate-300">
                {isVi
                  ? "Khám phá hệ thống năng lực và phương pháp triển khai của GIEO & Partner qua hồ sơ năng lực."
                  : "Explore GIEO & Partner’s capabilities and approach through our company profile."}
              </p>
              {profileImg && (
                <div className="mt-5 overflow-hidden rounded-xl border border-white/15">
                  <img
                    loading="lazy"
                    decoding="async"
                    src={profileImg}
                    alt="Company Profile Mockup"
                    className="aspect-[16/9] w-full object-cover"
                  />
                </div>
              )}
            </div>
            <div className="mt-6">
              {profileDownloadHref ? (
                <a
                  href={profileDownloadHref}
                  download
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#00C9EF] px-6 py-3 text-sm font-bold text-[#050C19] hover:bg-white"
                >
                  {isVi ? "Tải hồ sơ" : "Download company profile"}
                  <ArrowRight className="h-4 w-4" />
                </a>
              ) : (
                <Link
                  href="/company-profile"
                  className="inline-flex items-center gap-2 rounded-full bg-[#00C9EF] px-6 py-3 text-sm font-bold text-[#050C19] hover:bg-white"
                >
                  {isVi ? "Tải hồ sơ" : "Download company profile"}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
