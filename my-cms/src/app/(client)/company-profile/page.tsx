import Link from "next/link";
import { FileText, ArrowRight } from "lucide-react";
import { getServerLocale } from "@/lib/i18n";

export const dynamic = "force-dynamic";

export default async function CompanyProfilePage() {
  const locale = await getServerLocale();
  const isVi = locale === "vi";

  return (
    <div className="bg-white py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-[#071D42] p-10 text-white sm:p-14">
          <FileText className="h-10 w-10 text-[#00C9EF]" />
          <h1 className="mt-5 font-display text-3xl font-bold sm:text-4xl">
            {isVi ? "Hồ sơ năng lực GIEO & Partner" : "GIEO & Partner Company Profile"}
          </h1>
          <p className="mt-4 text-slate-200">
            {isVi
              ? "Khám phá năng lực, phương pháp triển khai và danh mục dự án của GIEO & Partner qua ấn phẩm 40 trang."
              : "Explore the capabilities, delivery approach and portfolio of GIEO & Partner."}
          </p>
          <div className="mt-8 rounded-xl border border-white/15 bg-white/5 p-4 text-sm text-slate-300">
            {isVi
              ? "Phiên bản công bố đang được kiểm duyệt nội dung pháp lý và hình ảnh trước khi mở tải PDF chính thức."
              : "The public PDF release is currently undergoing editorial and legal review before download is enabled."}
          </div>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/start-a-project"
              className="inline-flex items-center gap-2 rounded-full bg-[#00C9EF] px-6 py-3 text-sm font-bold text-[#050C19] hover:bg-white"
            >
              {isVi ? "Yêu cầu gửi hồ sơ trực tiếp" : "Request profile directly"}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
            >
              {isVi ? "Xem 6 lĩnh vực" : "Explore 6 services"}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
