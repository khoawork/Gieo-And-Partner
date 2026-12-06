import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { getServerLocale } from "@/lib/i18n";

export const dynamic = "force-dynamic";

export default async function ThankYouPage() {
  const locale = await getServerLocale();
  const isVi = locale === "vi";

  return (
    <div className="bg-white py-24">
      <div className="mx-auto max-w-lg px-4 text-center">
        <CheckCircle2 className="mx-auto h-14 w-14 text-[#1240FF]" />
        <h1 className="mt-6 font-display text-3xl font-bold text-[#050C19]">
          {isVi ? "Cảm ơn bạn đã kết nối cùng GIEO." : "Thank you for connecting with GIEO."}
        </h1>
        <p className="mt-3 text-slate-600">
          {isVi
            ? "Thông tin đã được tiếp nhận thành công."
            : "Your information has been received successfully."}
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex rounded-full bg-[#1240FF] px-7 py-3 text-sm font-semibold text-white hover:bg-[#071D42]"
        >
          {isVi ? "Quay lại trang chủ" : "Back to homepage"}
        </Link>
      </div>
    </div>
  );
}
