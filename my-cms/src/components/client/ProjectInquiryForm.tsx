"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Loader2, Upload } from "lucide-react";
import { SERVICES_DATA } from "@/data/gieo-content";
import type { Locale } from "@/types";

export function ProjectInquiryForm({
  locale,
  preselectedService,
}: {
  locale: Locale;
  preselectedService?: string;
}) {
  const isVi = locale === "vi";
  const router = useRouter();
  const [selectedServices, setSelectedServices] = useState<string[]>(
    preselectedService ? [preselectedService] : []
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [fileName, setFileName] = useState("");

  const toggleService = (slug: string) => {
    setSelectedServices((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  };

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (selectedServices.length === 0) {
      setError(
        isVi
          ? "Vui lòng chọn ít nhất một lĩnh vực dịch vụ."
          : "Please select at least one service field."
      );
      return;
    }

    setLoading(true);
    setError("");

    const form = e.currentTarget;
    const formData = new FormData(form);
    formData.set("services", selectedServices.join(", "));
    const consent = (form.elements.namedItem("consent") as HTMLInputElement)?.checked;
    formData.set("consent", String(consent));

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Unable to submit. Please try again.");
      }
      router.push("/thank-you?type=project");
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm"
    >
      <h2 className="font-display text-2xl font-bold text-[#050C19]">
        START A PROJECT
      </h2>

      {error && (
        <div className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-semibold text-slate-700">
            {isVi ? "Họ tên *" : "Full name *"}
          </label>
          <input
            name="fullName"
            required
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#1240FF] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700">
            {isVi ? "Đơn vị / Tổ chức" : "Company / Organization"}
          </label>
          <input
            name="company"
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#1240FF] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700">
            {isVi ? "Điện thoại *" : "Phone *"}
          </label>
          <input
            name="phone"
            required
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#1240FF] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700">
            Email *
          </label>
          <input
            name="email"
            type="email"
            required
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#1240FF] focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-700">
          {isVi ? "Lĩnh vực quan tâm *" : "Services *"}
        </label>
        <div className="mt-2 grid gap-2 sm:grid-cols-2">
          {SERVICES_DATA.map((svc) => {
            const active = selectedServices.includes(svc.slug);
            return (
              <button
                key={svc.slug}
                type="button"
                onClick={() => toggleService(svc.slug)}
                className={`rounded-xl border px-4 py-2.5 text-left text-xs font-semibold transition-colors ${
                  active
                    ? "border-[#1240FF] bg-[#D5E9FC]/50 text-[#050C19]"
                    : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
                }`}
              >
                {svc.code} · {isVi ? svc.nameVi : svc.nameEn}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-semibold text-slate-700">
            {isVi ? "Ngân sách dự kiến" : "Estimated budget"}
          </label>
          <select
            name="budget"
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#1240FF] focus:outline-none"
          >
            <option value="Not decided">
              {isVi ? "Chưa xác định" : "Not decided"}
            </option>
            <option value="< 100M VND">&lt; 100M VND</option>
            <option value="100M - 300M VND">100M – 300M VND</option>
            <option value="300M - 1B VND">300M – 1B VND</option>
            <option value="> 1B VND">&gt; 1B VND</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700">
            {isVi ? "Thời gian dự kiến" : "Timeline"}
          </label>
          <input
            name="timeline"
            placeholder={isVi ? "VD: Q2/2027" : "e.g. Q2/2027"}
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#1240FF] focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-700">
          {isVi ? "Mô tả dự án *" : "Project brief *"}
        </label>
        <textarea
          name="brief"
          rows={4}
          required
          className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#1240FF] focus:outline-none"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-700">
          {isVi ? "Tài liệu đính kèm (tùy chọn)" : "Attachments (optional)"}
        </label>
        <label className="mt-1.5 flex cursor-pointer items-center gap-3 rounded-lg border border-dashed border-slate-300 px-4 py-3 text-sm text-slate-600 hover:border-[#1240FF]">
          <Upload className="h-4 w-4 text-[#1240FF]" />
          <span>{fileName || (isVi ? "Tải lên PDF/ảnh brief (Cloudflare R2)..." : "Upload brief file...")}</span>
          <input
            type="file"
            name="attachment"
            accept=".pdf,.docx,image/*"
            className="hidden"
            onChange={(e) => setFileName(e.target.files?.[0]?.name ?? "")}
          />
        </label>
      </div>

      <label className="flex items-start gap-2.5 text-xs text-slate-600">
        <input type="checkbox" name="consent" required className="mt-0.5" />
        <span>
          {isVi
            ? "Tôi đồng ý để GIEO xử lý thông tin tôi cung cấp nhằm tiếp nhận và tư vấn dự án theo "
            : "I agree that GIEO may process the information I provide to receive and advise on my project in accordance with the "}
          <Link href="/privacy-policy" className="text-[#1240FF] underline">
            {isVi ? "Chính sách bảo mật" : "Privacy Policy"}
          </Link>
          .
        </span>
      </label>

      <button
        type="submit"
        disabled={loading}
        className="inline-flex items-center gap-2 rounded-full bg-[#1240FF] px-7 py-3 text-sm font-semibold text-white hover:bg-[#071D42] disabled:opacity-60"
      >
        {loading && <Loader2 className="h-4 w-4 animate-spin" />}
        {isVi ? "Gửi yêu cầu" : "Submit request"}
      </button>
    </form>
  );
}
