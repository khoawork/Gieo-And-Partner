import { getServerLocale } from "@/lib/i18n";
import { getPageSectionOverrides } from "@/lib/page-content";
import { CONTACT_INFO } from "@/data/gieo-content";

export const dynamic = "force-dynamic";

export default async function PrivacyPolicyPage() {
  const locale = await getServerLocale();
  const isVi = locale === "vi";
  const ov = await getPageSectionOverrides("branding");
  const content =
    (isVi ? ov.BR02?.privacyContent?.vi : ov.BR02?.privacyContent?.en) ||
    (isVi
      ? "Trang chính sách giải thích loại dữ liệu thu thập, mục đích, căn cứ xử lý, lưu trữ, chia sẻ, bảo mật, quyền của người dùng và kênh liên hệ của GIEO & Partner."
      : "This policy explains the types of data collected, purposes, processing basis, retention, sharing, security, user rights and contact channels for GIEO & Partner.");

  return (
    <div className="bg-white py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h1 className="font-display text-3xl font-bold text-[#050C19]">
          {isVi ? "Chính sách bảo mật" : "Privacy Policy"}
        </h1>
        <p className="mt-4 whitespace-pre-line leading-relaxed text-slate-600">
          {content}
        </p>
        <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-6 text-sm text-slate-600">
          <p className="font-semibold text-[#050C19]">{CONTACT_INFO.company}</p>
          <p className="mt-1">{isVi ? CONTACT_INFO.addressVi : CONTACT_INFO.addressEn}</p>
          <p className="mt-1">Email: {CONTACT_INFO.email}</p>
        </div>
      </div>
    </div>
  );
}
