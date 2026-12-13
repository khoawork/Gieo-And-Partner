"use client";

import React, { useState } from "react";
import { Mail, Briefcase, ExternalLink } from "lucide-react";

export interface InquiryRow {
  id: string;
  fullName: string;
  company: string | null;
  phone: string;
  email: string;
  services: string;
  budget: string | null;
  brief: string;
  attachmentUrl: string | null;
  status: string;
  createdAt: string;
}

export interface ApplicationRow {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  position: string;
  cvUrl: string;
  portfolioUrl: string | null;
  status: string;
  createdAt: string;
}

export function InboxManager({
  initialInquiries,
  initialApplications,
}: {
  initialInquiries: InquiryRow[];
  initialApplications: ApplicationRow[];
}) {
  const [tab, setTab] = useState<"inquiries" | "applications">("inquiries");
  const [inquiries, setInquiries] = useState<InquiryRow[]>(initialInquiries);
  const [applications, setApplications] =
    useState<ApplicationRow[]>(initialApplications);

  async function updateInquiryStatus(id: string, status: string) {
    const res = await fetch("/api/inquiries", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    if (res.ok) {
      setInquiries((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status } : item))
      );
    }
  }

  async function updateAppStatus(id: string, status: string) {
    const res = await fetch("/api/applications", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    if (res.ok) {
      setApplications((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status } : item))
      );
    }
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setTab("inquiries")}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
              tab === "inquiries"
                ? "bg-[#071D42] text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            <Mail className="h-3.5 w-3.5" />
            Yêu cầu tư vấn ({inquiries.length})
          </button>
          <button
            type="button"
            onClick={() => setTab("applications")}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
              tab === "applications"
                ? "bg-[#071D42] text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            <Briefcase className="h-3.5 w-3.5" />
            Hồ sơ ứng tuyển ({applications.length})
          </button>
        </div>
      </div>

      {tab === "inquiries" ? (
        inquiries.length === 0 ? (
          <p className="py-8 text-center text-sm text-slate-500">
            Chưa có yêu cầu tư vấn nào.
          </p>
        ) : (
          <div className="mt-4 space-y-3">
            {inquiries.map((inq) => (
              <div
                key={inq.id}
                className="rounded-xl border border-slate-200 p-4 text-sm"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="font-bold text-[#050C19]">
                      {inq.fullName}
                      {inq.company ? ` (${inq.company})` : ""}
                    </span>
                    <span className="ml-2 rounded-full bg-[#D5E9FC] px-2.5 py-0.5 text-xs font-semibold text-[#071D42]">
                      {inq.services}
                    </span>
                  </div>

                  <select
                    value={inq.status || "NEW"}
                    onChange={(e) => updateInquiryStatus(inq.id, e.target.value)}
                    className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-[#071D42]"
                  >
                    <option value="NEW">Mới</option>
                    <option value="REVIEWED">Đã xem</option>
                    <option value="ARCHIVED">Lưu trữ</option>
                  </select>
                </div>

                <div className="mt-1 text-xs text-slate-500">
                  {inq.email} · {inq.phone} · Ngân sách:{" "}
                  {inq.budget || "Chưa xác định"}
                </div>
                <p className="mt-2 text-slate-700">{inq.brief}</p>
                {inq.attachmentUrl && (
                  <a
                    href={inq.attachmentUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#1240FF] underline"
                  >
                    Xem tài liệu đính kèm (R2)
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>
            ))}
          </div>
        )
      ) : applications.length === 0 ? (
        <p className="py-8 text-center text-sm text-slate-500">
          Chưa có hồ sơ ứng tuyển nào.
        </p>
      ) : (
        <div className="mt-4 space-y-3">
          {applications.map((app) => (
            <div
              key={app.id}
              className="rounded-xl border border-slate-200 p-4 text-sm"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="font-bold text-[#050C19]">{app.fullName}</span>
                  <span className="ml-2 text-xs font-semibold text-[#1240FF]">
                    {app.position}
                  </span>
                </div>

                <select
                  value={app.status || "NEW"}
                  onChange={(e) => updateAppStatus(app.id, e.target.value)}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-[#071D42]"
                >
                  <option value="NEW">Mới</option>
                  <option value="SCREENING">Sàng lọc</option>
                  <option value="INTERVIEW">Phỏng vấn</option>
                  <option value="CLOSED">Đã đóng</option>
                </select>
              </div>
              <div className="mt-1 text-xs text-slate-500">
                {app.email} · {app.phone}
              </div>
              <div className="mt-2 flex gap-4 text-xs font-semibold">
                <a
                  href={app.cvUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[#1240FF] underline"
                >
                  Tải CV (R2)
                  <ExternalLink className="h-3 w-3" />
                </a>
                {app.portfolioUrl && (
                  <a
                    href={app.portfolioUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-slate-700 underline"
                  >
                    Link Portfolio
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
