import { getServerLocale } from "@/lib/i18n";
import { getPageSectionOverrides } from "@/lib/page-content";

export const dynamic = "force-dynamic";

export default async function TermsOfUsePage() {
  const locale = await getServerLocale();
  const isVi = locale === "vi";
  const ov = await getPageSectionOverrides("branding");
  const content =
    (isVi ? ov.BR02?.termsContent?.vi : ov.BR02?.termsContent?.en) ||
    (isVi
      ? "Trang điều khoản quy định phạm vi sử dụng website, quyền sở hữu nội dung, trách nhiệm và cách liên hệ khi có yêu cầu đối với GIEO & Partner."
      : "These terms set out website use, content ownership, responsibilities and contact procedures for GIEO & Partner.");

  return (
    <div className="bg-white py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h1 className="font-display text-3xl font-bold text-[#050C19]">
          {isVi ? "Điều khoản sử dụng" : "Terms of Use"}
        </h1>
        <p className="mt-4 whitespace-pre-line leading-relaxed text-slate-600">
          {content}
        </p>
      </div>
    </div>
  );
}
