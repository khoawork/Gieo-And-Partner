import { supabase } from "@/lib/supabase";
import { HeroVideoSetting } from "@/components/admin/HeroVideoSetting";

export const dynamic = "force-dynamic";

interface InquiryRow {
  id: string;
  fullName: string;
  company: string | null;
  phone: string;
  email: string;
  services: string;
  budget: string | null;
  brief: string;
  attachmentUrl: string | null;
}

interface ApplicationRow {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  position: string;
  cvUrl: string;
  portfolioUrl: string | null;
}

export default async function AdminSettingsPage() {
  const [inqRes, appRes, heroRes] = await Promise.all([
    supabase
      .from("gieo_inquiries")
      .select("*")
      .order("createdAt", { ascending: false })
      .limit(20),
    supabase
      .from("gieo_job_applications")
      .select("*")
      .order("createdAt", { ascending: false })
      .limit(20),
    supabase
      .from("gieo_site_settings")
      .select("valueVi")
      .eq("key", "hero_video_url")
      .maybeSingle(),
  ]);

  const inquiries = (inqRes.data ?? []) as InquiryRow[];
  const applications = (appRes.data ?? []) as ApplicationRow[];
  const heroVideoUrl = heroRes.data?.valueVi ?? "";

  return (
    <div className="mx-auto max-w-[82rem] space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-[#071D42] sm:text-3xl">
          Cài đặt Website &amp; Hộp thư
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Cấu hình Video Hero trang chủ, kiểm tra kết nối Cloudflare R2 / Supabase và xem yêu cầu từ khách hàng.
        </p>
      </div>

      <HeroVideoSetting initialUrl={heroVideoUrl} />

      {/* R2 & Supabase Config Status */}
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="font-display text-lg font-bold text-[#071D42]">
          Kết nối Cloudflare R2 &amp; Supabase
        </h2>
        <div className="mt-4 grid gap-4 text-sm sm:grid-cols-3">
          <div className="rounded-xl bg-slate-50 p-4">
            <div className="text-xs text-slate-500">R2 Bucket</div>
            <div className="mt-1 font-mono text-xs font-semibold text-[#050C19]">
              {process.env.R2_BUCKET_NAME || "Chưa cấu hình"}
            </div>
          </div>
          <div className="rounded-xl bg-slate-50 p-4">
            <div className="text-xs text-slate-500">R2 Public URL</div>
            <div className="mt-1 truncate font-mono text-xs font-semibold text-[#050C19]">
              {process.env.R2_PUBLIC_URL || "Proxy (/api/media/file)"}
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

      {/* Inquiries */}
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="font-display text-lg font-bold text-[#071D42]">
          Yêu cầu tư vấn dự án ({inquiries.length})
        </h2>
        {inquiries.length === 0 ? (
          <p className="mt-3 text-sm text-slate-500">Chưa có yêu cầu nào.</p>
        ) : (
          <div className="mt-4 space-y-3">
            {inquiries.map((inq) => (
              <div key={inq.id} className="rounded-xl border border-slate-200 p-4 text-sm">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-bold text-[#050C19]">
                    {inq.fullName} {inq.company ? `(${inq.company})` : ""}
                  </span>
                  <span className="rounded-full bg-[#D5E9FC] px-2.5 py-0.5 text-xs font-semibold text-[#071D42]">
                    {inq.services}
                  </span>
                </div>
                <div className="mt-1 text-xs text-slate-500">
                  {inq.email} · {inq.phone} · Ngân sách: {inq.budget || "Chưa xác định"}
                </div>
                <p className="mt-2 text-slate-700">{inq.brief}</p>
                {inq.attachmentUrl && (
                  <a
                    href={inq.attachmentUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 inline-block text-xs font-semibold text-[#1240FF] underline"
                  >
                    Xem tài liệu đính kèm (R2)
                  </a>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Job Applications */}
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="font-display text-lg font-bold text-[#071D42]">
          Hồ sơ ứng tuyển ({applications.length})
        </h2>
        {applications.length === 0 ? (
          <p className="mt-3 text-sm text-slate-500">Chưa có hồ sơ nào.</p>
        ) : (
          <div className="mt-4 space-y-3">
            {applications.map((app) => (
              <div key={app.id} className="rounded-xl border border-slate-200 p-4 text-sm">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-[#050C19]">{app.fullName}</span>
                  <span className="text-xs font-semibold text-[#1240FF]">{app.position}</span>
                </div>
                <div className="mt-1 text-xs text-slate-500">
                  {app.email} · {app.phone}
                </div>
                <div className="mt-2 flex gap-4 text-xs font-semibold">
                  <a
                    href={app.cvUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#1240FF] underline"
                  >
                    Tải CV (R2)
                  </a>
                  {app.portfolioUrl && (
                    <a
                      href={app.portfolioUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-slate-700 underline"
                    >
                      Link Portfolio
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
