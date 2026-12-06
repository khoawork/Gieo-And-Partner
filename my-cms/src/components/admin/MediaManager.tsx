"use client";

import React, { useState } from "react";
import { Copy, Check, Trash2, UploadCloud, Loader2, FileText } from "lucide-react";
import type { MediaModel } from "@/models/media.model";

export function MediaManager({ initialItems }: { initialItems: MediaModel[] }) {
  const [items, setItems] = useState<MediaModel[]>(initialItems);
  const [folder, setFolder] = useState("uploads");
  const [altVi, setAltVi] = useState("");
  const [altEn, setAltEn] = useState("");
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  async function handleFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setError("");
    const formData = new FormData();
    formData.append("file", file);
    formData.append("folder", folder);
    if (altVi) formData.append("altVi", altVi);
    if (altEn) formData.append("altEn", altEn);

    try {
      const res = await fetch("/api/media", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Upload failed");
      }
      setItems((prev) => [data.data, ...prev]);
      setAltVi("");
      setAltEn("");
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this file from Cloudflare R2 and database?")) return;
    const res = await fetch(`/api/media/${id}`, { method: "DELETE" });
    if (res.ok) {
      setItems((prev) => prev.filter((item) => item.id !== id));
    }
  }

  function copyUrl(id: string, url: string) {
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  }

  return (
    <div className="space-y-8">
      {/* Upload Box */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="font-display text-lg font-bold text-[#050C19]">
          Upload to Cloudflare R2
        </h2>
        {error && (
          <div className="mt-3 rounded-lg bg-red-50 p-3 text-xs font-medium text-red-700">
            {error}
          </div>
        )}
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <input
            type="text"
            value={folder}
            onChange={(e) => setFolder(e.target.value)}
            placeholder="Folder (e.g. uploads, projects)"
            className="rounded-xl border border-slate-300 px-3.5 py-2 text-sm focus:border-[#1240FF] focus:outline-none"
          />
          <input
            type="text"
            value={altVi}
            onChange={(e) => setAltVi(e.target.value)}
            placeholder="Alt text (VI)"
            className="rounded-xl border border-slate-300 px-3.5 py-2 text-sm focus:border-[#1240FF] focus:outline-none"
          />
          <input
            type="text"
            value={altEn}
            onChange={(e) => setAltEn(e.target.value)}
            placeholder="Alt text (EN)"
            className="rounded-xl border border-slate-300 px-3.5 py-2 text-sm focus:border-[#1240FF] focus:outline-none"
          />
        </div>

        <label className="mt-4 flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 py-10 transition-colors hover:border-[#1240FF] hover:bg-[#D5E9FC]/20">
          {uploading ? (
            <Loader2 className="h-8 w-8 animate-spin text-[#1240FF]" />
          ) : (
            <UploadCloud className="h-8 w-8 text-[#1240FF]" />
          )}
          <span className="mt-2 text-sm font-semibold text-[#050C19]">
            {uploading ? "Uploading to Cloudflare R2..." : "Click to choose image, video (MP4/WebM) or PDF (max 50MB)"}
          </span>
          <input
            type="file"
            accept="image/*,video/mp4,video/webm,video/ogg,.pdf,.docx"
            disabled={uploading}
            onChange={handleFileUpload}
            className="hidden"
          />
        </label>
      </div>

      {/* Media Grid */}
      <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {items.map((item) => {
          const isImage = item.mimeType.startsWith("image/");
          const isVideo = item.mimeType.startsWith("video/");
          return (
            <div
              key={item.id}
              className="flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white"
            >
              <div className="aspect-[4/3] bg-slate-100">
                {isImage ? (
                  <img
                    src={item.url}
                    alt={item.altVi || item.originalName}
                    className="h-full w-full object-cover"
                  />
                ) : isVideo ? (
                  <video
                    src={item.url}
                    controls
                    muted
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-slate-400">
                    <FileText className="h-10 w-10" />
                  </div>
                )}
              </div>
              <div className="p-4">
                <div className="truncate text-xs font-semibold text-[#050C19]">
                  {item.originalName}
                </div>
                <div className="mt-0.5 text-[11px] text-slate-400">
                  {item.folder} · {(item.size / 1024).toFixed(1)} KB
                </div>
                <div className="mt-3 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => copyUrl(item.id, item.url)}
                    className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-200"
                  >
                    {copiedId === item.id ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy URL
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(item.id)}
                    className="rounded-lg p-1.5 text-red-600 hover:bg-red-50"
                    title="Delete"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
