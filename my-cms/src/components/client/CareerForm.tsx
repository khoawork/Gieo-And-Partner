"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Upload, Loader2 } from "lucide-react";
import type { Locale } from "@/types";

export function CareerForm({ locale }: { locale: Locale }) {
  const isVi = locale === "vi";
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [fileName, setFileName] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const form = e.currentTarget;
    const formData = new FormData(form);
    const consent = (form.elements.namedItem("consent") as HTMLInputElement)?.checked;
    formData.set("consent", String(consent));

    try {
      const res = await fetch("/api/applications", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Unable to submit");
      }
      router.push("/thank-you?type=career");
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
      <h3 className="font-display text-2xl font-bold text-[#050C19]">
        JOIN OUR TEAM
      </h3>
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
            Email *
          </label>
          <input
            name="email"
            type="email"
            required
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#1240FF] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700">
            {isVi ? "Số điện thoại *" : "Phone *"}
          </label>
          <input
            name="phone"
            required
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#1240FF] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700">
            {isVi ? "Vị trí ứng tuyển *" : "Position *"}
          </label>
          <input
            name="position"
            required
            placeholder="Graphic Designer, Event Executive..."
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#1240FF] focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-700">
          {isVi ? "CV (PDF / DOCX) *" : "CV (PDF / DOCX) *"}
        </label>
        <label className="mt-1.5 flex cursor-pointer items-center gap-3 rounded-lg border border-dashed border-slate-300 px-4 py-3 text-sm text-slate-600 hover:border-[#1240FF]">
          <Upload className="h-4 w-4 text-[#1240FF]" />
          <span>{fileName || (isVi ? "Chọn tệp CV tải lên Cloudflare R2..." : "Choose CV file to upload...")}</span>
          <input
            type="file"
            name="cv"
            required
            accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            className="hidden"
            onChange={(e) => setFileName(e.target.files?.[0]?.name ?? "")}
          />
        </label>
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-700">
          Portfolio URL
        </label>
        <input
          name="portfolioUrl"
          type="url"
          placeholder="https://..."
          className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#1240FF] focus:outline-none"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-700">
          {isVi ? "Giới thiệu bản thân" : "About you"}
        </label>
        <textarea
          name="about"
          rows={3}
          className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#1240FF] focus:outline-none"
        />
      </div>

      <label className="flex items-start gap-2.5 text-xs text-slate-600">
        <input type="checkbox" name="consent" required className="mt-0.5" />
        <span>
          {isVi
            ? "Tôi đồng ý để GIEO xử lý thông tin hồ sơ ứng tuyển theo Chính sách bảo mật."
            : "I agree that GIEO may process my application data in accordance with the Privacy Policy."}
        </span>
      </label>

      <button
        type="submit"
        disabled={loading}
        className="inline-flex items-center gap-2 rounded-full bg-[#1240FF] px-7 py-3 text-sm font-semibold text-white hover:bg-[#071D42] disabled:opacity-60"
      >
        {loading && <Loader2 className="h-4 w-4 animate-spin" />}
        {isVi ? "Gửi hồ sơ" : "Apply now"}
      </button>
    </form>
  );
}
