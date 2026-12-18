import { supabase } from "@/lib/supabase";
import { mediaStorageInfo } from "@/lib/media-storage";
import { getHeroVideoSetting } from "@/lib/page-content";
import { HeroVideoSetting } from "@/components/admin/HeroVideoSetting";
import {
  InboxManager,
  type ApplicationRow,
  type InquiryRow,
} from "@/components/admin/InboxManager";

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
  const [inqRes, appRes, heroRes] = await Promise.all([
    supabase
      .from("gieo_inquiries")
      .select("*")
      .order("createdAt", { ascending: false })
      .limit(30),
    supabase
      .from("gieo_job_applications")
      .select("*")
      .order("createdAt", { ascending: false })
      .limit(30),
    getHeroVideoSetting(),
  ]);

  const inquiries = (inqRes.data ?? []) as InquiryRow[];
  const applications = (appRes.data ?? []) as ApplicationRow[];
  const heroVideoUrl = heroRes?.valueVi ?? "";

  return (
    <div className="mx-auto max-w-[82rem] space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-[#071D42] sm:text-3xl">
          Cài đặt Website &amp; Hộp thư
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Cấu hình video trang chủ, xem thông tin lưu trữ và xử lý yêu cầu từ khách hàng.
        </p>
      </div>

      <HeroVideoSetting initialUrl={heroVideoUrl} />

      <InboxManager
        initialInquiries={inquiries}
        initialApplications={applications}
      />

      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="font-display text-lg font-bold text-[#071D42]">
          Lưu trữ media &amp; Supabase
        </h2>
        <div className="mt-4 grid gap-4 text-sm sm:grid-cols-3">
          <div className="rounded-xl bg-slate-50 p-4">
            <div className="text-xs text-slate-500">{mediaStorageInfo.provider}</div>
            <div className="mt-1 font-mono text-xs font-semibold text-[#050C19]">
              {mediaStorageInfo.bucket || "Chưa cấu hình"}
            </div>
          </div>
          <div className="rounded-xl bg-slate-50 p-4">
            <div className="text-xs text-slate-500">Đường dẫn media</div>
            <div className="mt-1 truncate font-mono text-xs font-semibold text-[#050C19]">
              {mediaStorageInfo.publicUrl || "Proxy (/api/media/file)"}
            </div>
          </div>
          <div className="rounded-xl bg-slate-50 p-4">
            <div className="text-xs text-slate-500">Supabase Database</div>
            <div className="mt-1 truncate font-mono text-xs font-semibold text-emerald-700">
              {process.env.NEXT_PUBLIC_SUPABASE_URL || "Chưa cấu hình"}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
