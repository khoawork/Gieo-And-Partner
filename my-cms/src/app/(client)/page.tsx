import Link from "next/link";
import { ArrowRight, CheckCircle2, Compass, Layers, Lightbulb, ShieldCheck, Sparkles } from "lucide-react";
import { getServerLocale } from "@/lib/i18n";
import { postService } from "@/services/post.service";
import { supabase } from "@/lib/supabase";
import { getPageSectionOverrides } from "@/lib/page-content";
import { PROCESS_STEPS, SERVICES_DATA } from "@/data/gieo-content";
import { ServiceIcon } from "@/components/ui/ServiceIcon";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const locale = await getServerLocale();
  const isVi = locale === "vi";

  const [{ items: allProjects }, { items: latestInsights }, heroSettingRes, pageOverrides] = await Promise.all([
    postService.listPosts({ type: "PROJECT", status: "PUBLISHED", limit: 50 }),
    postService.listPosts({ type: "INSIGHT", status: "PUBLISHED", limit: 3 }),
    supabase
      .from("gieo_site_settings")
      .select("valueVi, valueEn")
      .eq("key", "hero_video_url")
      .maybeSingle(),
    getPageSectionOverrides("home"),
  ]);

  const ov = (sec: string, key: string, fallback: string) => {
    const val = isVi ? pageOverrides[sec]?.[key]?.vi : pageOverrides[sec]?.[key]?.en;
    return val || fallback;
  };

  const selectedProjectIdsRaw = ov("H04", "selectedProjectIds", "");
  const selectedIds = selectedProjectIdsRaw
    ? selectedProjectIdsRaw.split(",").map((s) => s.trim()).filter(Boolean)
    : [];
  const featuredProjects =
    selectedIds.length > 0
      ? selectedIds
          .map((id) => allProjects.find((p) => p.id === id))
          .filter((p): p is NonNullable<typeof p> => Boolean(p))
          .slice(0, 6)
      : allProjects.slice(0, 6);

  const heroVideoUrl =
    ov("H01", "videoUrl", "") ||
    (isVi ? heroSettingRes.data?.valueVi : heroSettingRes.data?.valueEn) ||
    heroSettingRes.data?.valueVi ||
    "";

  const whyGieo = [
    {
      icon: Layers,
      vi: "Tư duy sáng tạo tích hợp",
      en: "Integrated creative thinking",
    },
    {
      icon: Sparkles,
      vi: "Bản sắc khác biệt",
      en: "Distinctive identity",
    },
    {
      icon: CheckCircle2,
      vi: "Năng lực thực thi",
      en: "Execution capability",
    },
    {
      icon: Compass,
      vi: "Tinh thần đồng hành",
      en: "Collaborative partnership",
    },
    {
      icon: ShieldCheck,
      vi: "Định hướng giá trị dài hạn",
      en: "Long-term value orientation",
    },
  ];

  return (
    <div>
      {/* H01 · Hero */}
      <section
        className={`relative flex min-h-[88vh] items-center overflow-hidden text-white sm:min-h-screen ${
          heroVideoUrl ? "bg-black" : "gieo-hero-bg"
        }`}
      >
        {heroVideoUrl && (
          <>
            <video
              src={heroVideoUrl}
              autoPlay
              muted
              loop
              playsInline
              className="pointer-events-none absolute inset-0 h-full w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />
          </>
        )}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-14 pt-28 sm:px-6 sm:pb-16 sm:pt-32 lg:px-8">
          <div className="max-w-3xl">
      
            <h1 className="mt-5 font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              {ov("H01", "title", "SOW IDEAS. GROW IMPACT.")}
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-slate-200 sm:text-xl">
              {ov(
                "H01",
                "description",
                isVi
                  ? "GIEO & Partner đồng hành cùng doanh nghiệp, tổ chức và cộng đồng chuyển hóa những ý tưởng sáng tạo thành chiến lược, sản phẩm, trải nghiệm và giá trị có sức ảnh hưởng lâu dài."
                  : "GIEO & Partner works with businesses, organizations and communities to turn creative ideas into strategies, products, experiences and lasting impact."
              )}
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-full bg-[#1240FF] px-7 py-3.5 text-sm font-semibold text-white transition-all hover:bg-[#00C9EF] hover:text-[#050C19]"
              >
                {ov("H01", "ctaPrimary", isVi ? "Khám phá GIEO" : "Discover GIEO")}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white transition-all hover:bg-white/15"
              >
                {ov("H01", "ctaSecondary", isVi ? "Xem dự án" : "View projects")}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* H02 · WE ARE GIEO */}
      <section className="border-b border-slate-100 bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-display text-xs font-semibold uppercase tracking-widest text-[#1240FF]">
                {ov("H02", "eyebrow", isVi ? "WE ARE GIEO — Đối tác sáng tạo của bạn" : "WE ARE GIEO — Your creative partner")}
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold text-[#050C19] sm:text-4xl">
                {ov("H02", "title", isVi ? "Hệ giải pháp sáng tạo tích hợp đa lĩnh vực" : "An integrated multidisciplinary creative offering")}
              </h2>
              <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
                {ov(
                  "H02",
                  "description",
                  isVi
                    ? "GIEO & Partner kết nối chiến lược, thiết kế, truyền thông, tổ chức sự kiện, văn hóa và cộng đồng trong một hệ giải pháp sáng tạo tích hợp. Chúng tôi tin rằng sáng tạo là phương thức tạo khác biệt và thúc đẩy sự phát triển."
                    : "GIEO & Partner connects strategy, design, communications, events, culture and community in an integrated creative offering. We believe creativity is a way to differentiate, create value and enable growth."
                )}
              </p>
              <Link
                href="/about"
                className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#1240FF] hover:text-[#071D42]"
              >
                {ov("H02", "ctaLabel", isVi ? "Tìm hiểu thêm" : "Learn more")}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1">
              <div className="rounded-2xl border border-slate-200 bg-[#D5E9FC]/30 p-6">
                <div className="font-display text-3xl font-bold text-[#1240FF]">
                  {ov("H02", "stat1Number", "06")}
                </div>
                <div className="mt-1 text-sm font-semibold text-[#050C19]">
                  {ov("H02", "stat1Label", isVi ? "Lĩnh vực tích hợp" : "Six integrated fields")}
                </div>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-[#D5E9FC]/30 p-6">
                <div className="font-display text-3xl font-bold text-[#1240FF]">
                  {ov("H02", "stat2Number", "01")}
                </div>
                <div className="mt-1 text-sm font-semibold text-[#050C19]">
                  {ov("H02", "stat2Label", isVi ? "Hệ giải pháp đồng bộ" : "One integrated offering")}
                </div>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-[#D5E9FC]/30 p-6">
                <div className="font-display text-3xl font-bold text-[#1240FF]">
                  {ov("H02", "stat3Number", "360°")}
                </div>
                <div className="mt-1 text-sm font-semibold text-[#050C19]">
                  {ov("H02", "stat3Label", isVi ? "Tư duy toàn diện" : "Holistic thinking")}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* H03 · ONE VISION. SIX CAPABILITIES. */}
      <section className="bg-slate-50 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="font-display text-xs font-semibold uppercase tracking-widest text-[#1240FF]">
                {ov("H03", "eyebrow", "ONE VISION. SIX CAPABILITIES.")}
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-[#050C19] sm:text-4xl">
                {ov("H03", "title", isVi ? "Một tầm nhìn – Sáu năng lực tích hợp" : "One vision, six integrated capabilities")}
              </h2>
              <p className="mt-3 max-w-2xl text-slate-600">
                {ov(
                  "H03",
                  "description",
                  isVi
                    ? "Từ nền tảng chiến lược đến thực thi, chúng tôi phát triển giải pháp phù hợp với từng mục tiêu và bối cảnh."
                    : "From strategic foundations to execution, we develop solutions tailored to each objective and context."
                )}
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#1240FF] hover:text-[#071D42]"
            >
              {ov("H03", "ctaLabel", isVi ? "Khám phá dịch vụ" : "Explore services")}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES_DATA.map((svc, idx) => {
              const titleOverride = ov("H03", `svc${idx + 1}Title`, isVi ? svc.nameVi : svc.nameEn);
              const descOverride = ov("H03", `svc${idx + 1}Desc`, isVi ? svc.taglineVi : svc.taglineEn);
              return (
                <Link
                  key={svc.slug}
                  href={`/services/${svc.slug}`}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 transition-all hover:-translate-y-1 hover:border-[#1240FF]/40 hover:shadow-xl"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#071D42] text-[#00C9EF] transition-colors group-hover:bg-[#1240FF] group-hover:text-white">
                        <ServiceIcon name={svc.iconName} className="h-6 w-6" />
                      </div>
                      <span className="font-display text-sm font-bold text-slate-300 group-hover:text-[#1240FF]">
                        {svc.code}
                      </span>
                    </div>
                    <h3 className="mt-6 font-display text-xl font-bold text-[#050C19]">
                      {titleOverride}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {descOverride}
                    </p>
                  </div>
                  <div className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1240FF]">
                    {isVi ? "Xem chi tiết" : "Learn more"}
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* H04 · FEATURED PROJECTS */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="font-display text-xs font-semibold uppercase tracking-widest text-[#1240FF]">
                {ov("H04", "eyebrow", "FEATURED PROJECTS")}
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-[#050C19] sm:text-4xl">
                {ov("H04", "title", isVi ? "Dự án nổi bật" : "Featured Projects")}
              </h2>
              <p className="mt-3 max-w-2xl text-slate-600">
                {ov(
                  "H04",
                  "description",
                  isVi
                    ? "Mỗi dự án là hành trình kết nối tư duy sáng tạo với năng lực thực thi. Khám phá những câu chuyện, trải nghiệm và giá trị được hình thành qua hợp tác."
                    : "Every project connects creative thinking with execution. Discover the stories, experiences and value created through collaboration."
                )}
              </p>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#1240FF]"
            >
              {ov("H04", "ctaLabel", isVi ? "Xem tất cả" : "View all projects")}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project) => (
              <Link
                key={project.id}
                href={`/projects/${project.slug}`}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all hover:shadow-lg"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#071D42]">
                  {project.featuredImageUrl ? (
                    <img
                      src={project.featuredImageUrl}
                      alt={isVi ? project.titleVi : project.titleEn}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#050C19] via-[#071D42] to-[#1240FF] p-6 text-white">
                      <span className="font-display text-xs font-semibold uppercase tracking-widest text-[#00C9EF]">
                        {isVi ? project.categoryNameVi : project.categoryNameEn}
                      </span>
                      <Lightbulb className="h-8 w-8 text-[#00C9EF]/60" />
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between text-xs font-medium text-[#1240FF]">
                    <span>
                      {(isVi ? project.categoryNameVi : project.categoryNameEn) ?? "Project"}
                    </span>
                    {project.timeline && <span className="text-slate-400">{project.timeline}</span>}
                  </div>
                  <h3 className="mt-2 font-display text-lg font-bold text-[#050C19] group-hover:text-[#1240FF]">
                    {isVi ? project.titleVi : project.titleEn}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm text-slate-600">
                    {isVi ? project.excerptVi : project.excerptEn}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* H05 · FROM IDEAS TO IMPACT (6-Step Process) */}
      <section className="bg-[#050C19] py-20 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-display text-xs font-semibold uppercase tracking-widest text-[#00C9EF]">
              {ov("H05", "eyebrow", "FROM IDEAS TO IMPACT")}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">
              {ov("H05", "title", isVi ? "Từ ý tưởng đến giá trị" : "From ideas to impact")}
            </h2>
            <p className="mt-3 text-slate-300">
              {ov(
                "H05",
                "description",
                isVi
                  ? "Chúng tôi tiếp cận dự án theo một quy trình có mục tiêu, từ thấu hiểu nhu cầu đến đánh giá và phát triển kết quả."
                  : "We follow a goal-driven process, from understanding needs to evaluating and developing outcomes."
              )}
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PROCESS_STEPS.map((item, idx) => (
              <div
                key={item.step}
                className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm"
              >
                <div className="font-display text-xs font-bold tracking-widest text-[#00C9EF]">
                  STEP {item.step}
                </div>
                <h3 className="mt-2 font-display text-xl font-bold">
                  {ov("H05", `step${idx + 1}Name`, item.name)}
                </h3>
                <p className="mt-2 text-sm text-slate-300">
                  {ov("H05", `step${idx + 1}Desc`, isVi ? item.vi : item.en)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* H06 · WHY GIEO? */}
      <section className="border-b border-slate-100 bg-[#D5E9FC]/25 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-display text-xs font-semibold uppercase tracking-widest text-[#1240FF]">
              {ov("H06", "eyebrow", "WHY GIEO?")}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#050C19]">
              {ov("H06", "title", isVi ? "Tại sao lựa chọn GIEO?" : "Why choose GIEO?")}
            </h2>
            <p className="mt-3 text-slate-600">
              {ov(
                "H06",
                "description",
                isVi
                  ? "Năm nguyên tắc cốt lõi chúng tôi theo đuổi trong mỗi dự án."
                  : "The five guiding principles we pursue in every project."
              )}
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {whyGieo.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#D5E9FC] text-[#1240FF]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <p className="mt-4 font-display text-base font-bold text-[#050C19]">
                    {ov("H06", `item${idx + 1}`, isVi ? item.vi : item.en)}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* H08 · LATEST STORIES & INSIGHTS */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="font-display text-xs font-semibold uppercase tracking-widest text-[#1240FF]">
                {ov("H08", "eyebrow", "LATEST STORIES & INSIGHTS")}
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-[#050C19]">
                {ov("H08", "title", isVi ? "Tin tức & Góc nhìn mới" : "Latest Stories & Insights")}
              </h2>
            </div>
            <Link
              href="/insights"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#1240FF]"
            >
              {ov("H08", "ctaLabel", isVi ? "Đọc thêm" : "Explore insights")}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {latestInsights.map((post) => (
              <Link
                key={post.id}
                href={`/insights/${post.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 p-6 transition-all hover:border-[#1240FF]/40 hover:shadow-md"
              >
                <div>
                  <span className="inline-block rounded-full bg-[#D5E9FC]/60 px-3 py-1 text-xs font-semibold text-[#071D42]">
                    {(isVi ? post.categoryNameVi : post.categoryNameEn) ?? "Insight"}
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold text-[#050C19] group-hover:text-[#1240FF]">
                    {isVi ? post.titleVi : post.titleEn}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-sm text-slate-600">
                    {isVi ? post.excerptVi : post.excerptEn}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1240FF]">
                  {isVi ? "Đọc thêm" : "Read more"}
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* H09 · CTA */}
      <section className="bg-[#071D42] py-20 text-white">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">
            {ov("H09", "title", "HAVE AN IDEA? LET’S GROW IT TOGETHER.")}
          </h2>
          <p className="mt-4 text-base text-slate-200 sm:text-lg">
            {ov(
              "H09",
              "description",
              isVi
                ? "Bạn có ý tưởng, dự án hoặc kế hoạch phát triển thương hiệu? Hãy cùng GIEO biến những khả năng đó thành hiện thực."
                : "Have an idea, project or plan to grow your brand? Let’s turn those possibilities into reality together."
            )}
          </p>
          <div className="mt-8">
            <Link
              href="/start-a-project"
              className="inline-flex items-center gap-2 rounded-full bg-[#00C9EF] px-8 py-4 text-sm font-bold text-[#050C19] transition-all hover:bg-white"
            >
              {ov("H09", "ctaLabel", isVi ? "Bắt đầu dự án" : "Start a project")}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
