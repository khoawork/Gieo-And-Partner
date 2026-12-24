import Link from "next/link";
import { CmsImage } from "@/components/ui/CmsImage";
import { ArrowRight } from "lucide-react";
import { getServerLocale } from "@/lib/i18n";
import { getPageSectionOverrides, getServicesList } from "@/lib/page-content";
import { ServiceCover } from "@/components/ui/ServiceCover";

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
            <CmsImage
              src={heroImg}
              alt=""
              fill
              sizes="100vw"
              loading="eager" fetchPriority="high"
              className="pointer-events-none object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-linear-to-r from-[#050C19]/90 via-[#050C19]/65 to-[#050C19]/35" />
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
              <Link
                key={svc.slug}
                href={`/services/${svc.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 transition-all hover:border-[#1240FF]/40 hover:shadow-xl"
              >
                <ServiceCover imageUrl={svc.imageUrl} code={svc.code} />
                <div className="flex-1 p-6">
                  <h2 className="font-display text-2xl font-bold text-[#050C19]">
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
                <span className="inline-flex items-center gap-2 px-6 pb-6 text-sm font-semibold text-[#1240FF] group-hover:text-[#071D42]">
                  {isVi ? "Khám phá dịch vụ" : "Explore services"}
                  <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
