import { CmsImage } from "@/components/ui/CmsImage";
import { getServerLocale } from "@/lib/i18n";
import { getPageSectionOverrides } from "@/lib/page-content";

export const dynamic = "force-dynamic";

interface AdvisorMember {
  id: string;
  name: string;
  role: string;
  imageUrl: string;
}

const DEFAULT_ADVISORS_VI: AdvisorMember[] = [
  {
    id: "adv-1",
    name: "Nguyễn Quốc Kiệt",
    role: "Founder & CEO · Creative Strategist",
    imageUrl: "",
  },
];

const DEFAULT_ADVISORS_EN: AdvisorMember[] = [
  {
    id: "adv-1",
    name: "Nguyen Quoc Kiet",
    role: "Founder & CEO · Creative Strategist",
    imageUrl: "",
  },
];

export default async function AdvisoryPage() {
  const locale = await getServerLocale();
  const isVi = locale === "vi";
  const pageOverrides = await getPageSectionOverrides("advisory");

  const ov = (sec: string, key: string, fallback: string) => {
    const val = isVi ? pageOverrides[sec]?.[key]?.vi : pageOverrides[sec]?.[key]?.en;
    return val || fallback;
  };

  const heroImg = ov("AD01", "heroImageUrl", "");
  const membersRaw = ov("AD02", "members", "");
  let members: AdvisorMember[] = isVi ? DEFAULT_ADVISORS_VI : DEFAULT_ADVISORS_EN;
  if (membersRaw) {
    try {
      const parsed = JSON.parse(membersRaw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        members = parsed;
      }
    } catch {
      // keep default
    }
  }

  return (
    <div>
      {/* AD01 · Hero (60vh) */}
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
              alt="Advisory Board"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/65 via-black/35 to-transparent" />
          </>
        )}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-14 pt-28 sm:px-6 sm:pb-16 sm:pt-32 lg:px-8">
          <h1 className="font-display text-4xl font-bold sm:text-5xl">
            {ov("AD01", "title", isVi ? "BAN CỐ VẤN CHUYÊN MÔN" : "ADVISORY BOARD")}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-200">
            {ov(
              "AD01",
              "description",
              isVi
                ? "Đội ngũ chuyên gia, nhà nghiên cứu và cố vấn chiến lược đồng hành cùng GIEO & Partner trong các dự án sáng tạo, văn hóa, di sản và cộng đồng."
                : "Experts, researchers and strategic advisors accompanying GIEO & Partner across creative, cultural, heritage and community projects."
            )}
          </p>
        </div>
      </section>

      {/* AD02 · Danh sách Ban cố vấn */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold text-[#050C19]">
            {ov("AD02", "heading", isVi ? "Thành viên Ban cố vấn" : "Our Advisors")}
          </h2>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {members.map((advisor, idx) => (
              <div
                key={advisor.id || idx}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all hover:border-[#1240FF]/40 hover:shadow-lg"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#071D42]">
                  {advisor.imageUrl ? (
                    <img
                      loading="lazy"
                      decoding="async"
                      src={advisor.imageUrl}
                      alt={advisor.name}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#050C19] via-[#071D42] to-[#1240FF] font-display text-4xl font-bold text-[#00C9EF]">
                      {advisor.name?.trim().slice(0, 1).toUpperCase() || "G"}
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl font-bold text-[#050C19]">
                    {advisor.name}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-[#1240FF]">
                    {advisor.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
