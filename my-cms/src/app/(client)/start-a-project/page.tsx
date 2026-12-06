import { getServerLocale } from "@/lib/i18n";
import { ProjectInquiryForm } from "@/components/client/ProjectInquiryForm";

export const dynamic = "force-dynamic";

export default async function StartProjectPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const { service } = await searchParams;
  const locale = await getServerLocale();
  const isVi = locale === "vi";

  return (
    <div>
      <section className="gieo-hero-bg flex min-h-[60vh] items-center text-white">
        <div className="mx-auto w-full max-w-4xl px-4 pb-14 pt-28 sm:px-6 sm:pb-16 sm:pt-32 lg:px-8">
          <p className="font-display text-xs font-semibold uppercase tracking-widest text-[#00C9EF]">
            START A PROJECT
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold sm:text-5xl">
            {isVi ? "Hợp tác cùng GIEO" : "Start a Project with GIEO"}
          </h1>
          <p className="mt-4 text-lg text-slate-200">
            {isVi
              ? "Hãy chia sẻ mục tiêu, ý tưởng và những yêu cầu của dự án. GIEO sẽ tiếp nhận thông tin để tìm hiểu nhu cầu và đề xuất hướng hợp tác phù hợp."
              : "Tell us about your goals, ideas and project requirements. GIEO will review your information to understand your needs and explore a suitable collaboration."}
          </p>
        </div>
      </section>

      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <ProjectInquiryForm locale={locale} preselectedService={service} />
        </div>
      </section>
    </div>
  );
}
