import { CmsImage } from "@/components/ui/CmsImage";
import { getServerLocale } from "@/lib/i18n";
import { getPageSectionOverrides } from "@/lib/page-content";
import { JOB_FAMILIES } from "@/data/gieo-content";
import { CareerForm } from "@/components/client/CareerForm";

export const dynamic = "force-dynamic";

export default async function CareersPage() {
  const locale = await getServerLocale();
  const isVi = locale === "vi";
  const pageOverrides = await getPageSectionOverrides("careers");
  const ov = (sec: string, key: string, fallback: string) => {
    const val = isVi ? pageOverrides[sec]?.[key]?.vi : pageOverrides[sec]?.[key]?.en;
    return val || fallback;
  };

  const steps = isVi
    ? ["Tiếp nhận hồ sơ", "Sàng lọc", "Phỏng vấn", "Đánh giá chuyên môn", "Thông báo kết quả", "Hội nhập"]
    : ["Application", "Screening", "Interview", "Skills assessment", "Outcome notification", "Onboarding"];

  const heroImg = ov("C01", "heroImageUrl", "");

  return (
    <div>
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
              alt="Careers at GIEO"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/65 via-black/35 to-transparent" />
          </>
        )}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-14 pt-28 sm:px-6 sm:pb-16 sm:pt-32 lg:px-8">
          <h1 className="font-display text-4xl font-bold sm:text-5xl">
            {ov("C01", "title", "GROW WITH GIEO.")}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-200">
            {ov(
              "C01",
              "description",
              isVi
                ? "Mỗi con người mang trong mình những khả năng riêng. GIEO hướng đến môi trường nơi ý tưởng được lắng nghe, năng lực được phát triển và tinh thần sáng tạo được nuôi dưỡng."
                : "Everyone brings unique potential. GIEO aims to create an environment where ideas are heard, capabilities grow and creativity is nurtured."
            )}
          </p>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-[#050C19]">
            {ov("C02", "title", "CREATE. CONNECT. GROW.")}
          </h2>
          <p className="mt-3 max-w-3xl text-slate-600">
            {ov(
              "C02",
              "description",
              isVi
                ? "Chúng tôi đề cao sự chủ động, hợp tác, trách nhiệm và học hỏi liên tục. Mỗi thành viên được khuyến khích đóng góp vào ý tưởng, phát triển dự án và kiến tạo giá trị."
                : "We value initiative, collaboration, accountability and continuous learning. Every team member is encouraged to contribute ideas, develop projects and create value."
            )}
          </p>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {JOB_FAMILIES.map((job) => (
              <div key={job.dept} className="rounded-2xl border border-slate-200 p-6">
                <div className="font-display text-lg font-bold text-[#050C19]">
                  {job.dept}
                </div>
                <p className="mt-2 text-sm text-slate-600">
                  {job.roles ?? (isVi ? job.rolesVi : job.rolesEn)}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-14 rounded-2xl bg-slate-50 p-8">
            <h3 className="font-display text-xl font-bold text-[#050C19]">
              {isVi ? "Quy trình tuyển dụng" : "Recruitment Process"}
            </h3>
            <div className="mt-5 flex flex-wrap items-center gap-2">
              {steps.map((s, idx) => (
                <div key={s} className="flex items-center gap-2">
                  <span className="rounded-full bg-[#071D42] px-4 py-1.5 text-xs font-semibold text-white">
                    {idx + 1}. {s}
                  </span>
                  {idx < steps.length - 1 && <span className="text-slate-400">→</span>}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-14 max-w-3xl">
            <CareerForm locale={locale} />
          </div>
        </div>
      </section>
    </div>
  );
}
