"use client";

import React, { useState } from "react";
import { Loader2, UploadCloud, Video, Check } from "lucide-react";

export function HeroVideoSetting({ initialUrl }: { initialUrl: string }) {
  const [url, setUrl] = useState(initialUrl);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  async function saveSetting(nextUrl: string) {
    setSaving(true);
    setError("");
    setSaved(false);
    try {
      const res = await fetch("/api/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          key: "hero_video_url",
          valueVi: nextUrl,
          valueEn: nextUrl,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Lưu cài đặt thất bại");
      }
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setSaving(false);
    }
  }

  async function handleVideoUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError("");
    const formData = new FormData();
    formData.append("file", file);
    formData.append("folder", "hero-videos");

    try {
      const res = await fetch("/api/media", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Upload video thất bại");
      }
      const uploadedUrl = data.data.url as string;
      setUrl(uploadedUrl);
      await saveSetting(uploadedUrl);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6">
      <div className="flex items-center gap-2.5">
        <span className="grid h-9 w-9 place-items-center rounded-lg bg-[#D5E9FC] text-[#1240FF]">
          <Video className="h-4 w-4" />
        </span>
        <div>
          <h2 className="font-display text-lg font-bold text-[#071D42]">
            Video Hero Trang Chủ (H01)
          </h2>
          <p className="text-xs text-slate-500">
            Tải video MP4/WebM lên Cloudflare R2 hoặc dán URL video. Để trống để dùng nền gradient mặc định.
          </p>
        </div>
      </div>

      {error && (
        <div className="mt-4 rounded-lg bg-red-50 p-3 text-xs text-red-700">
          {error}
        </div>
      )}

      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://pub-...r2.dev/hero-videos/..."
          className="flex-1 rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#1240FF] focus:outline-none"
        />
        <button
          type="button"
          disabled={saving}
          onClick={() => saveSetting(url)}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#071D42] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1240FF] disabled:opacity-60"
        >
          {saving ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : saved ? (
            <Check className="h-4 w-4 text-[#00C9EF]" />
          ) : null}
          {saved ? "Đã lưu" : "Lưu URL"}
        </button>
        <label className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#1240FF] bg-[#D5E9FC]/40 px-4 py-2.5 text-sm font-semibold text-[#1240FF] hover:bg-[#D5E9FC]">
          {uploading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <UploadCloud className="h-4 w-4" />
          )}
          <span>{uploading ? "Đang tải lên R2..." : "Upload Video R2"}</span>
          <input
            type="file"
            accept="video/mp4,video/webm,video/ogg"
            disabled={uploading}
            onChange={handleVideoUpload}
            className="hidden"
          />
        </label>
      </div>

      {url && (
        <div className="mt-4 overflow-hidden rounded-xl border border-slate-200 bg-[#050C19]">
          <video
            src={url}
            controls
            muted
            className="max-h-56 w-full object-cover"
          />
        </div>
      )}
    </div>
  );
}
