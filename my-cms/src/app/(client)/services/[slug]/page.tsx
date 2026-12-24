import Link from "next/link";
import { CmsImage } from "@/components/ui/CmsImage";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { getServerLocale } from "@/lib/i18n";
import { getServicesList } from "@/lib/page-content";
import { ServiceIcon } from "@/components/ui/ServiceIcon";

export const dynamic = "force-dynamic";

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const locale = await getServerLocale();
  const isVi = locale === "vi";

  const services = await getServicesList(locale, { includeHidden: true });
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  return (
    <div>
      {/* Hero */}
      <section className="gieo-hero-bg relative flex min-h-[60vh] items-center overflow-hidden text-white">
        {service.imageUrl && (
          <>
            <CmsImage src={service.imageUrl} alt="" fill sizes="100vw" loading="eager" fetchPriority="high" className="object-cover" />
            <div className="absolute inset-0 bg-linear-to-r from-[#050C19]/95 via-[#050C19]/75 to-[#050C19]/40" />
          </>
        )}
        <div className="relative mx-auto w-full max-w-7xl px-4 pb-14 pt-28 sm:px-6 sm:pb-16 sm:pt-32 lg:px-8">
          <div className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-[#00C9EF]">
            <ServiceIcon name={service.iconName} className="h-4 w-4" />
            <span>
              {service.code} / {service.name}
            </span>
          </div>
          <h1 className="mt-5 font-display text-4xl font-bold sm:text-5xl">
            {service.heroTitle}
          </h1>
          <p className="mt-4 max-w-3xl text-lg text-slate-200">
            {service.description}
          </p>
          <div className="mt-8">
            <Link
              href={`/start-a-project?service=${service.slug}`}
              className="inline-flex items-center gap-2 rounded-full bg-[#00C9EF] px-7 py-3.5 text-sm font-bold text-[#050C19] hover:bg-white"
            >
              {isVi ? "Yêu cầu tư vấn" : "Request a consultation"}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Capabilities Only */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold text-[#050C19]">
            {isVi ? "Năng lực chuyên môn" : "Capabilities"}
          </h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {service.capabilities.map((cap, idx) => (
              <div
                key={`${cap.name}-${idx}`}
                className="rounded-2xl border border-slate-200 p-6 transition-colors hover:border-[#1240FF]/40"
              >
                <CheckCircle2 className="h-5 w-5 text-[#1240FF]" />
                <h3 className="mt-3 font-display text-lg font-bold text-[#050C19]">
                  {cap.name}
                </h3>
                <p className="mt-2 text-sm text-slate-600">{cap.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
