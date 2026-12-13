import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getServerLocale } from "@/lib/i18n";
import { getPageSectionOverrides, getServicesList } from "@/lib/page-content";
import { ServiceIcon } from "@/components/ui/ServiceIcon";

export const dynamic = "force-dynamic";

export default async function ServicesPage() {
  const locale = await getServerLocale();
  const isVi = locale === "vi";
  const [pageOverrides, services] = await Promise.all([
    getPageSectionOverrides("services"),
    getServicesList(locale),
  ]);
  const ov = (sec: string, key: string, fallback: string) => {
    const val = isVi ? pageOverrides[sec]?.[key]?.vi : pageOverrides[sec]?.[key]?.en;
    return val || fallback;
  };

  const heroImg = ov("S00", "heroImageUrl", "");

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
              alt="GIEO Services"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/65 via-black/35 to-transparent" />
          </>
        )}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-14 pt-28 sm:px-6 sm:pb-16 sm:pt-32 lg:px-8">
          <h1 className="font-display text-4xl font-bold sm:text-5xl">
            {ov("S00", "title", "INTEGRATED CREATIVE SOLUTIONS")}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-200">
            {ov(
              "S00",
              "description",
              isVi
                ? "GIEO phát triển hệ giải pháp sáng tạo đa lĩnh vực, từ nghiên cứu và hoạch định chiến lược đến thiết kế, truyền thông, tổ chức thực hiện và phát triển giá trị."
                : "GIEO develops multidisciplinary creative solutions, from research and strategic planning to design, communications, implementation and value creation."
            )}
          </p>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {services.map((svc) => (
              <div
                key={svc.slug}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 p-8 transition-all hover:border-[#1240FF]/40 hover:shadow-xl"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#071D42] text-[#00C9EF]">
                      <ServiceIcon name={svc.iconName} className="h-6 w-6" />
                    </div>
                    <span className="font-display text-sm font-bold text-slate-400">
                      {svc.code}
                    </span>
                  </div>
                  <h2 className="mt-6 font-display text-2xl font-bold text-[#050C19]">
                    {svc.name}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {svc.description || svc.tagline}
                  </p>
                  {svc.capabilities.length > 0 && (
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {svc.capabilities.slice(0, 4).map((cap) => (
                        <span
                          key={cap.name}
                          className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700"
                        >
                          {cap.name}
                        </span>
                      ))}
                      {svc.capabilities.length > 4 && (
                        <span className="rounded-md bg-[#D5E9FC]/60 px-2.5 py-1 text-xs font-semibold text-[#1240FF]">
                          +{svc.capabilities.length - 4}
                        </span>
                      )}
                    </div>
                  )}
                </div>
                <Link
                  href={`/services/${svc.slug}`}
                  className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#1240FF] hover:text-[#071D42]"
                >
                  {isVi ? "Khám phá dịch vụ" : "Explore services"}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
