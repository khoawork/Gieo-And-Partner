"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ExternalLink,
  Save,
  UploadCloud,
  Loader2,
  Check,
  FileText,
  Plus,
  Trash2,
} from "lucide-react";
import type { EditablePageConfig } from "@/data/page-sections";
import { homeServiceKey } from "@/data/gieo-content";
import type { DynamicServiceItem, SectionOverrides } from "@/lib/page-content";
import { imageAccept, uploadImage } from "@/lib/upload-image";

const heroImageTypes = ["image/jpeg", "image/png", "image/webp", "image/gif", "image/svg+xml"];
const heroVideoTypes = ["video/mp4", "video/webm", "video/ogg"];

export interface ProjectOption {
  id: string;
  titleVi: string;
  categoryNameVi: string | null;
  timeline: string | null;
}

export function PageSectionEditor({
  page,
  initialOverrides,
  homeServices,
  availableProjects = [],
  availablePosts = [],
}: {
  page: EditablePageConfig;
  initialOverrides: Record<string, SectionOverrides>;
  homeServices?: SectionOverrides;
  availableProjects?: ProjectOption[];
  availablePosts?: ProjectOption[];
}) {
  const [selectedSectionId, setSelectedSectionId] = useState(
    page.sections[0]?.id ?? ""
  );
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");
  const [uploadingKey, setUploadingKey] = useState<string | null>(null);
  const [langTab, setLangTab] = useState<"vi" | "en">("vi");

  // Initialize field state from defaults + saved overrides
  const [values, setValues] = useState<
    Record<string, Record<string, { vi: string; en: string }>>
  >(() => {
    const state: Record<string, Record<string, { vi: string; en: string }>> = {};
    for (const sec of page.sections) {
      state[sec.id] = {};
      for (const f of sec.fields) {
        state[sec.id][f.key] = {
          vi: initialOverrides[sec.id]?.[f.key]?.vi ?? f.defaultVi,
          en: initialOverrides[sec.id]?.[f.key]?.en ?? f.defaultEn,
        };
      }
    }
    return state;
  });

  const activeSection =
    page.sections.find((s) => s.id === selectedSectionId) ?? page.sections[0];
  const isHomeHero = page.slug === "home" && activeSection?.id === "H01";

  function updateField(fieldKey: string, lang: "vi" | "en", val: string) {
    setValues((prev) => ({
      ...prev,
      [activeSection.id]: {
        ...prev[activeSection.id],
        [fieldKey]: {
          ...prev[activeSection.id][fieldKey],
          [lang]: val,
        },
      },
    }));
  }

  async function handleSave() {
    if (!activeSection || saving || uploadingKey) return;
    setSaving(true);
    setSaved(false);
    setError("");
    try {
      const sectionData = values[activeSection.id] ?? {};
      const settings = activeSection.fields.map((field) => ({
        key: `page_${page.slug}_${activeSection.id}_${field.key}`,
        valueVi: sectionData[field.key]?.vi ?? field.defaultVi,
        valueEn: sectionData[field.key]?.en ?? field.defaultEn,
      }));

      if (isHomeHero && sectionData.videoUrl) {
        settings.push({
          key: "hero_video_url",
          valueVi: sectionData.videoUrl.vi,
          valueEn: sectionData.videoUrl.en || sectionData.videoUrl.vi,
        });
      }

      const response = await fetch("/api/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ settings }),
      });
      const data = await response.json();
      if (!response.ok || !data.success) {
        throw new Error(data.error || "Lưu thay đổi thất bại.");
      }
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setSaving(false);
    }
  }

  async function uploadMedia(
    fieldKey: string,
    mediaType: "video" | "image" | "file",
    file: File
  ) {
    const formData = new FormData();
    formData.append("file", file);
    formData.append(
      "folder",
      mediaType === "video"
        ? "hero-videos"
        : mediaType === "file"
        ? "company-profile"
        : "page-media"
    );

    const res = await fetch("/api/media", { method: "POST", body: formData });
    const data = await res.json();
    if (!res.ok || !data.success) {
      throw new Error(data.error || "Tải tệp thất bại.");
    }
    const uploadedUrl = data.data.url as string;
    setValues((prev) => ({
      ...prev,
      [activeSection.id]: {
        ...prev[activeSection.id],
        [fieldKey]: { vi: uploadedUrl, en: uploadedUrl },
      },
    }));
  }

  async function handleMediaUpload(
    fieldKey: string,
    mediaType: "video" | "image" | "file",
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    const file = e.currentTarget.files?.[0];
    e.currentTarget.value = "";
    if (!file || uploadingKey || saving) return;
    setUploadingKey(fieldKey);
    setError("");
    try {
      await uploadMedia(fieldKey, mediaType, file);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setUploadingKey(null);
    }
  }

  async function handleHeroUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.currentTarget.files ?? []);
    e.currentTarget.value = "";
    if (!files.length || uploadingKey || saving) return;

    const images = files.filter((file) => heroImageTypes.includes(file.type));
    const videos = files.filter((file) => heroVideoTypes.includes(file.type));
    if (images.length > 1 || videos.length > 1 || images.length + videos.length !== files.length) {
      setError("Chọn tối đa một ảnh (JPG, PNG, WebP, GIF, SVG) và một video (MP4, WebM, Ogg).");
      return;
    }

    setUploadingKey("hero");
    setError("");
    const [image] = images;
    const [video] = videos;
    try {
      const results = await Promise.allSettled([
        image && uploadMedia("heroImageUrl", "image", image),
        video && uploadMedia("videoUrl", "video", video),
      ]);
      const failures = results.flatMap((result, index) =>
        result.status === "rejected"
          ? [`${index === 0 ? "Ảnh" : "Video"}: ${(result.reason as Error).message}`]
          : []
      );
      if (failures.length) {
        setError(failures.join(" · "));
      }
    } finally {
      setUploadingKey(null);
    }
  }

  return (
    <div className="mx-auto max-w-[88rem] space-y-5">
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <h1 className="font-display text-2xl font-bold text-[#071D42] sm:text-3xl">
            {page.name}
          </h1>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
            Đã xuất bản
          </span>
        </div>

        <Link
          href={page.publicPath}
          target="_blank"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#071D42] hover:text-[#1240FF]"
        >
          <span>Xem trang trên website</span>
          <ExternalLink className="h-4 w-4" />
        </Link>
      </div>

      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-xs">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-xs font-medium text-slate-500">Vị trí trên trang</span>
          <select
            value={selectedSectionId}
            disabled={saving || uploadingKey !== null}
            onChange={(e) => setSelectedSectionId(e.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm font-medium text-[#050C19] focus:border-[#1240FF] focus:outline-none"
          >
            {page.sections.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>

          <div className="flex items-center rounded-lg border border-slate-200 bg-slate-50 p-0.5 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setLangTab("vi")}
              className={`rounded-md px-2.5 py-1 ${
                langTab === "vi" ? "bg-[#071D42] text-white" : "text-slate-600"
              }`}
            >
              Tiếng Việt
            </button>
            <button
              type="button"
              onClick={() => setLangTab("en")}
              className={`rounded-md px-2.5 py-1 ${
                langTab === "en" ? "bg-[#071D42] text-white" : "text-slate-600"
              }`}
            >
              English
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            disabled={saving || uploadingKey !== null}
            onClick={handleSave}
            className="inline-flex items-center gap-2 rounded-xl bg-[#071D42] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1240FF] disabled:opacity-60"
          >
            {saving ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : saved ? (
              <Check className="h-4 w-4 text-[#00C9EF]" />
            ) : (
              <Save className="h-4 w-4" />
            )}
            {saved ? "Đã lưu" : "Lưu thay đổi"}
          </button>
        </div>
      </div>

      {error && (
        <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">
          {error}
        </p>
      )}

      {/* Section Editor */}
      <div>
        {activeSection && (
          <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
              <FileText className="h-4 w-4 text-[#1240FF]" />
              <h2 className="font-display text-base font-bold text-[#071D42]">
                {activeSection.label}
              </h2>
            </div>

            {activeSection.fields.some((field) => field.imageLayout) && (
              <p className="text-xs leading-relaxed text-slate-600">
                Tệp tải lên dùng cho cả hai ngôn ngữ. Để dùng ảnh riêng, dán đường dẫn ở từng tab.
                {activeSection.id === "H03" && " Để trống tên hoặc mô tả để dùng nội dung từ trang Dịch vụ."}
              </p>
            )}

            <div className="space-y-4">
              {(() => {
                type FieldItem = (typeof activeSection.fields)[number];
                const isCopy = (field: FieldItem) => field.type === "text" || field.type === "textarea";
                const isVisual = (field: FieldItem) => field.type === "media_image" || field.type === "media_video";
                const blocks: { group?: string; fields: FieldItem[] }[] = [];
                for (const field of activeSection.fields) {
                  const group = isHomeHero ? undefined : field.group;
                  const last = blocks[blocks.length - 1];
                  if (last && last.group === group) {
                    const previous = last.fields[last.fields.length - 1];
                    if (group || ((isCopy(previous) || isVisual(previous)) && (isCopy(field) || isVisual(field)))) {
                      last.fields.push(field);
                      continue;
                    }
                  }
                  blocks.push({ group, fields: [field] });
                }

                const renderFieldInput = (field: FieldItem) => {
                  const currentVal =
                    values[activeSection.id]?.[field.key]?.[langTab] ?? "";
                  const defaultImage = langTab === "vi" ? field.defaultVi : field.defaultEn;

                  return (
                    <div key={field.key} className={field.imageLayout ? "sm:col-span-2" : undefined}>
                      <label className="block text-xs font-semibold text-slate-700">
                        {field.label} ({langTab.toUpperCase()})
                      </label>

                      {field.type === "textarea" ? (
                        <textarea
                          rows={4}
                          value={currentVal}
                          onChange={(e) =>
                            updateField(field.key, langTab, e.target.value)
                          }
                          className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#050C19] focus:border-[#1240FF] focus:outline-none"
                        />
                      ) : field.type === "media_video" ||
                        field.type === "media_image" ||
                        field.type === "media_file" ? (
                      <div className="mt-2 space-y-2.5">
                        <div className="flex flex-col gap-2 sm:flex-row">
                          <input
                            type="text"
                            aria-label={`${field.label} (${langTab.toUpperCase()})`}
                            value={currentVal}
                            disabled={saving || uploadingKey === field.key || uploadingKey === "hero"}
                            onChange={(e) =>
                              updateField(field.key, langTab, e.target.value)
                            }
                            placeholder="Dán URL tệp"
                            className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm focus:border-[#1240FF] focus:outline-none"
                          />
                          {!isHomeHero && (
                            <label className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-[#1240FF] bg-[#D5E9FC]/40 px-3.5 py-2 text-xs font-semibold text-[#1240FF] hover:bg-[#D5E9FC]">
                              {uploadingKey === field.key ? (
                                <Loader2 className="h-4 w-4 animate-spin" />
                              ) : (
                                <UploadCloud className="h-4 w-4" />
                              )}
                              <span>{field.imageLayout ? "Tải ảnh lên" : "Tải tệp"}</span>
                              <input
                                type="file"
                                aria-label={`Tải lên ${field.label} · ${field.group ?? activeSection.label}`}
                                disabled={saving || uploadingKey !== null}
                                accept={
                                  field.type === "media_video"
                                    ? "video/mp4,video/webm,video/ogg"
                                    : field.type === "media_file"
                                    ? ".pdf,.doc,.docx,.ppt,.pptx,.zip,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                                    : heroImageTypes.join(",")
                                }
                                onChange={(e) =>
                                  handleMediaUpload(
                                    field.key,
                                    field.type === "media_video"
                                      ? "video"
                                      : field.type === "media_file"
                                      ? "file"
                                      : "image",
                                    e
                                  )
                                }
                                className="hidden"
                              />
                            </label>
                          )}
                        </div>

                        {field.imageLayout && defaultImage && currentVal !== defaultImage && (
                          <button
                            type="button"
                            disabled={saving || uploadingKey !== null}
                            onClick={() => updateField(field.key, langTab, defaultImage)}
                            className="text-xs font-semibold text-[#1240FF] hover:underline"
                          >
                            Khôi phục ảnh mặc định ({langTab.toUpperCase()})
                          </button>
                        )}

                        {currentVal && field.type === "media_video" && (
                          <video
                            src={currentVal}
                            controls
                            muted
                            className="max-h-40 w-full rounded-lg bg-[#050C19] object-cover"
                          />
                        )}
                        {currentVal && field.type === "media_image" && (
                          <img
                            src={currentVal}
                            alt={field.label}
                            className={`rounded-lg border border-slate-200 ${
                              field.imageLayout === "icon"
                                ? "size-16 bg-[#D5E9FC]/30 object-contain p-2"
                                : field.imageLayout === "landscape"
                                ? "aspect-video w-full max-w-xs object-cover"
                                : "max-h-44 w-full object-cover"
                            }`}
                          />
                        )}
                        {currentVal && field.type === "media_file" && (
                          <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs">
                            <div className="flex min-w-0 items-center gap-2 text-slate-700">
                              <FileText className="h-4 w-4 shrink-0 text-[#1240FF]" />
                              <span className="truncate font-medium">
                                {currentVal}
                              </span>
                            </div>
                            <a
                              href={
                                currentVal.startsWith("/api/media/file")
                                  ? `${currentVal}${currentVal.includes("?") ? "&" : "?"}download=1`
                                  : currentVal
                              }
                              target="_blank"
                              rel="noopener noreferrer"
                              download
                              className="inline-flex shrink-0 items-center gap-1 font-semibold text-[#1240FF] hover:underline"
                            >
                              Tải thử
                              <ExternalLink className="h-3.5 w-3.5" />
                            </a>
                          </div>
                        )}
                      </div>
                    ) : field.type === "advisory_list" ? (
                      <div className="mt-2 space-y-3">
                        {(() => {
                          interface AdvisorItem {
                            id: string;
                            name: string;
                            role: string;
                            imageUrl: string;
                          }
                          let list: AdvisorItem[] = [];
                          try {
                            const parsed = JSON.parse(currentVal || "[]");
                            if (Array.isArray(parsed)) list = parsed;
                          } catch {
                            list = [];
                          }

                          const commitList = (nextList: AdvisorItem[]) => {
                            updateField(field.key, langTab, JSON.stringify(nextList));
                          };

                          const handleAdvisorImageUpload = async (
                            idx: number,
                            e: React.ChangeEvent<HTMLInputElement>
                          ) => {
                            const file = e.target.files?.[0];
                            if (!file) return;
                            const key = `${field.key}-${idx}`;
                            setUploadingKey(key);
                            const fd = new FormData();
                            fd.append("file", file);
                            fd.append("folder", "advisory");
                            try {
                              const res = await fetch("/api/media", {
                                method: "POST",
                                body: fd,
                              });
                              const data = await res.json();
                              if (res.ok && data.success) {
                                const next = list.map((item, i) =>
                                  i === idx ? { ...item, imageUrl: data.data.url } : item
                                );
                                commitList(next);
                              }
                            } finally {
                              setUploadingKey(null);
                              e.target.value = "";
                            }
                          };

                          return (
                            <>
                              <div className="space-y-3">
                                {list.map((advisor, idx) => (
                                  <div
                                    key={advisor.id || idx}
                                    className="rounded-xl border border-slate-200 bg-white p-4"
                                  >
                                    <div className="mb-3 flex items-center justify-between">
                                      <span className="text-xs font-bold text-[#1240FF]">
                                        Cố vấn #{idx + 1}
                                      </span>
                                      <button
                                        type="button"
                                        onClick={() =>
                                          commitList(list.filter((_, i) => i !== idx))
                                        }
                                        className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs text-red-600 hover:bg-red-50"
                                      >
                                        <Trash2 className="h-3.5 w-3.5" />
                                        Xóa
                                      </button>
                                    </div>
                                    <div className="grid gap-3 sm:grid-cols-[96px_1fr]">
                                      <div className="flex flex-col items-center gap-2">
                                        <div className="h-24 w-24 overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
                                          {advisor.imageUrl ? (
                                            <img
                                              src={advisor.imageUrl}
                                              alt={advisor.name}
                                              className="h-full w-full object-cover"
                                            />
                                          ) : (
                                            <div className="flex h-full w-full items-center justify-center text-xs text-slate-400">
                                              No photo
                                            </div>
                                          )}
                                        </div>
                                        <label className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#1240FF] bg-[#D5E9FC]/40 px-2.5 py-1 text-[11px] font-semibold text-[#1240FF] hover:bg-[#D5E9FC]">
                                          {uploadingKey === `${field.key}-${idx}` ? (
                                            <Loader2 className="h-3 w-3 animate-spin" />
                                          ) : (
                                            <UploadCloud className="h-3 w-3" />
                                          )}
                                          <span>Upload ảnh</span>
                                          <input
                                            type="file"
                                            accept="image/*"
                                            onChange={(e) => handleAdvisorImageUpload(idx, e)}
                                            className="hidden"
                                          />
                                        </label>
                                      </div>

                                      <div className="space-y-2.5">
                                        <input
                                          type="text"
                                          value={advisor.name}
                                          onChange={(e) =>
                                            commitList(
                                              list.map((item, i) =>
                                                i === idx
                                                  ? { ...item, name: e.target.value }
                                                  : item
                                              )
                                            )
                                          }
                                          placeholder="Họ và tên"
                                          className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#1240FF] focus:outline-none"
                                        />
                                        <input
                                          type="text"
                                          value={advisor.role}
                                          onChange={(e) =>
                                            commitList(
                                              list.map((item, i) =>
                                                i === idx
                                                  ? { ...item, role: e.target.value }
                                                  : item
                                              )
                                            )
                                          }
                                          placeholder="Chức vụ / Vai trò"
                                          className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#1240FF] focus:outline-none"
                                        />
                                        <input
                                          type="text"
                                          value={advisor.imageUrl}
                                          onChange={(e) =>
                                            commitList(
                                              list.map((item, i) =>
                                                i === idx
                                                  ? { ...item, imageUrl: e.target.value }
                                                  : item
                                              )
                                            )
                                          }
                                          placeholder="URL ảnh (hoặc bấm Upload ảnh)"
                                          className="w-full rounded-lg border border-slate-200 px-3 py-1.5 text-xs text-slate-600 focus:border-[#1240FF] focus:outline-none"
                                        />
                                      </div>
                                    </div>
                                  </div>
                                ))}
                              </div>

                              <button
                                type="button"
                                onClick={() =>
                                  commitList([
                                    ...list,
                                    {
                                      id: `adv-${Date.now()}`,
                                      name: "",
                                      role: "",
                                      imageUrl: "",
                                    },
                                  ])
                                }
                                className="inline-flex items-center gap-1.5 rounded-xl border border-dashed border-[#1240FF] bg-[#D5E9FC]/30 px-4 py-2 text-xs font-semibold text-[#1240FF] hover:bg-[#D5E9FC]/60"
                              >
                                <Plus className="h-4 w-4" />
                                Thêm cố vấn
                              </button>
                            </>
                          );
                        })()}
                      </div>
                    ) : field.type === "ads_list" ? (
                      <div className="mt-2 space-y-3">
                        {(() => {
                          interface AdItem {
                            id: string;
                            title: string;
                            imageUrl: string;
                            linkUrl: string;
                            variant: "overlay" | "compact" | "poster";
                          }
                          let list: AdItem[] = [];
                          try {
                            const parsed = JSON.parse(currentVal || "[]");
                            if (Array.isArray(parsed)) list = parsed;
                          } catch {
                            list = [];
                          }

                          const commitList = (nextList: AdItem[]) => {
                            updateField(field.key, langTab, JSON.stringify(nextList));
                          };

                          const handleAdImageUpload = async (
                            idx: number,
                            e: React.ChangeEvent<HTMLInputElement>
                          ) => {
                            const file = e.target.files?.[0];
                            if (!file) return;
                            const key = `${field.key}-${idx}`;
                            setUploadingKey(key);
                            const fd = new FormData();
                            fd.append("file", file);
                            fd.append("folder", "ads");
                            try {
                              const res = await fetch("/api/media", {
                                method: "POST",
                                body: fd,
                              });
                              const data = await res.json();
                              if (res.ok && data.success) {
                                commitList(
                                  list.map((item, i) =>
                                    i === idx ? { ...item, imageUrl: data.data.url } : item
                                  )
                                );
                              }
                            } finally {
                              setUploadingKey(null);
                              e.target.value = "";
                            }
                          };

                          return (
                            <>
                              <div className="space-y-3">
                                {list.map((ad, idx) => (
                                  <div
                                    key={ad.id || idx}
                                    className="rounded-xl border border-slate-200 bg-white p-4"
                                  >
                                    <div className="mb-3 flex items-center justify-between">
                                      <span className="text-xs font-bold text-[#1240FF]">
                                        Quảng cáo #{idx + 1}
                                      </span>
                                      <button
                                        type="button"
                                        onClick={() =>
                                          commitList(list.filter((_, i) => i !== idx))
                                        }
                                        className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs text-red-600 hover:bg-red-50"
                                      >
                                        <Trash2 className="h-3.5 w-3.5" />
                                        Xóa
                                      </button>
                                    </div>
                                    <div className="grid gap-3 sm:grid-cols-[120px_1fr]">
                                      <div className="flex flex-col items-center gap-2">
                                        <div className="h-20 w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
                                          {ad.imageUrl ? (
                                            <img
                                              src={ad.imageUrl}
                                              alt={ad.title}
                                              className="h-full w-full object-cover"
                                            />
                                          ) : (
                                            <div className="flex h-full w-full items-center justify-center text-[11px] text-slate-400">
                                              Chưa có ảnh
                                            </div>
                                          )}
                                        </div>
                                        <label className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#1240FF] bg-[#D5E9FC]/40 px-2.5 py-1 text-[11px] font-semibold text-[#1240FF] hover:bg-[#D5E9FC]">
                                          {uploadingKey === `${field.key}-${idx}` ? (
                                            <Loader2 className="h-3 w-3 animate-spin" />
                                          ) : (
                                            <UploadCloud className="h-3 w-3" />
                                          )}
                                          <span>T?i t?p</span>
                                          <input
                                            type="file"
                                            accept="image/*"
                                            onChange={(e) => handleAdImageUpload(idx, e)}
                                            className="hidden"
                                          />
                                        </label>
                                      </div>

                                      <div className="space-y-2.5">
                                        <div className="grid gap-2 sm:grid-cols-2">
                                          <input
                                            type="text"
                                            value={ad.title}
                                            onChange={(e) =>
                                              commitList(
                                                list.map((item, i) =>
                                                  i === idx
                                                    ? { ...item, title: e.target.value }
                                                    : item
                                                )
                                              )
                                            }
                                            placeholder="Tiêu đề quảng cáo"
                                            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#1240FF] focus:outline-none"
                                          />
                                          <select
                                            value={ad.variant || "overlay"}
                                            onChange={(e) =>
                                              commitList(
                                                list.map((item, i) =>
                                                  i === idx
                                                    ? {
                                                        ...item,
                                                        variant: e.target.value as
                                                          | "overlay"
                                                          | "compact"
                                                          | "poster",
                                                      }
                                                    : item
                                                )
                                              )
                                            }
                                            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#1240FF] focus:outline-none"
                                          >
                                            <option value="overlay">Banner phủ chữ (lớn)</option>
                                            <option value="compact">Thẻ ngang (nhỏ)</option>
                                            <option value="poster">Poster chỉ hiển thị ảnh</option>
                                          </select>
                                        </div>
                                        <input
                                          type="text"
                                          value={ad.linkUrl}
                                          onChange={(e) =>
                                            commitList(
                                              list.map((item, i) =>
                                                i === idx
                                                  ? { ...item, linkUrl: e.target.value }
                                                  : item
                                              )
                                            )
                                          }
                                          placeholder="Đường dẫn khi click (VD: /start-a-project hoặc https://...)"
                                          className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#1240FF] focus:outline-none"
                                        />
                                        <input
                                          type="text"
                                          value={ad.imageUrl}
                                          onChange={(e) =>
                                            commitList(
                                              list.map((item, i) =>
                                                i === idx
                                                  ? { ...item, imageUrl: e.target.value }
                                                  : item
                                              )
                                            )
                                          }
                                          placeholder="URL ảnh (hoặc bấm T?i t?p)"
                                          className="w-full rounded-lg border border-slate-200 px-3 py-1.5 text-xs text-slate-600 focus:border-[#1240FF] focus:outline-none"
                                        />
                                      </div>
                                    </div>
                                  </div>
                                ))}
                              </div>

                              <button
                                type="button"
                                onClick={() =>
                                  commitList([
                                    ...list,
                                    {
                                      id: `ad-${Date.now()}`,
                                      title: "Quảng cáo mới",
                                      imageUrl: "",
                                      linkUrl: "/start-a-project",
                                      variant: "overlay",
                                    },
                                  ])
                                }
                                className="inline-flex items-center gap-1.5 rounded-xl border border-dashed border-[#1240FF] bg-[#D5E9FC]/30 px-4 py-2 text-xs font-semibold text-[#1240FF] hover:bg-[#D5E9FC]/60"
                              >
                                <Plus className="h-4 w-4" />
                                Thêm quảng cáo
                              </button>
                            </>
                          );
                        })()}
                      </div>
                    ) : field.type === "services_list" ? (
                      <fieldset disabled={saving || uploadingKey !== null} className="mt-2 min-w-0 space-y-4">
                        {(() => {
                          let list: DynamicServiceItem[] = [];
                          try {
                            const parsed = JSON.parse(currentVal || "[]");
                            if (Array.isArray(parsed)) list = parsed;
                          } catch {
                            list = [];
                          }

                          const commitList = (nextList: DynamicServiceItem[]) => {
                            updateField(field.key, langTab, JSON.stringify(nextList));
                          };

                          const setImage = (index: number, imageUrl: string) =>
                            commitList(list.map((item, i) => i === index ? { ...item, imageUrl } : item));

                          return (
                            <>
                              <div className="space-y-4">
                                {list.map((svc, idx) => {
                                  const imageKey = `${homeServiceKey(svc.slug)}ImageUrl`;
                                  const preview = svc.imageUrl?.trim() || homeServices?.[imageKey]?.[langTab];
                                  return (
                                  <div
                                    key={`${svc.slug}-${idx}`}
                                    className="rounded-xl border border-slate-200 bg-white p-4 space-y-3"
                                  >
                                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
                                      <span className="font-display text-xs font-bold text-[#1240FF]">
                                        Lĩnh vực #{idx + 1} · {svc.name || svc.slug}
                                      </span>
                                      <div className="flex items-center gap-3">
                                        <label className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-slate-700">
                                          <input
                                            type="checkbox"
                                            checked={svc.isVisible !== false}
                                            onChange={(e) =>
                                              commitList(
                                                list.map((item, i) =>
                                                  i === idx
                                                    ? { ...item, isVisible: e.target.checked }
                                                    : item
                                                )
                                              )
                                            }
                                          />
                                          <span>Hiển thị</span>
                                        </label>
                                        <button
                                          type="button"
                                          onClick={() =>
                                            commitList(list.filter((_, i) => i !== idx))
                                          }
                                          className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs text-red-600 hover:bg-red-50"
                                        >
                                          <Trash2 className="h-3.5 w-3.5" />
                                          Xóa
                                        </button>
                                      </div>
                                    </div>

                                    <div className="grid gap-2.5 sm:grid-cols-3">
                                      <input
                                        type="text"
                                        value={svc.code}
                                        onChange={(e) =>
                                          commitList(
                                            list.map((item, i) =>
                                              i === idx
                                                ? { ...item, code: e.target.value }
                                                : item
                                            )
                                          )
                                        }
                                        placeholder="Mã (01, 02...)"
                                        className="rounded-lg border border-slate-200 px-3 py-2 text-xs focus:border-[#1240FF] focus:outline-none"
                                      />
                                      <input
                                        type="text"
                                        value={svc.slug}
                                        onChange={(e) =>
                                          commitList(
                                            list.map((item, i) =>
                                              i === idx
                                                ? { ...item, slug: e.target.value }
                                                : item
                                            )
                                          )
                                        }
                                        placeholder="Slug (branding...)"
                                        className="rounded-lg border border-slate-200 px-3 py-2 text-xs focus:border-[#1240FF] focus:outline-none"
                                      />
                                      <select
                                        value={svc.iconName || "Compass"}
                                        onChange={(e) =>
                                          commitList(
                                            list.map((item, i) =>
                                              i === idx
                                                ? { ...item, iconName: e.target.value }
                                                : item
                                            )
                                          )
                                        }
                                        className="rounded-lg border border-slate-200 px-3 py-2 text-xs focus:border-[#1240FF] focus:outline-none"
                                      >
                                        <option value="Compass">Icon: Compass</option>
                                        <option value="PenTool">Icon: PenTool</option>
                                        <option value="PlaySquare">Icon: PlaySquare</option>
                                        <option value="Sparkles">Icon: Sparkles</option>
                                        <option value="Landmark">Icon: Landmark</option>
                                        <option value="Users">Icon: Users</option>
                                      </select>
                                    </div>

                                    <div className="grid gap-2.5 sm:grid-cols-2">
                                      <input
                                        type="text"
                                        value={svc.name}
                                        onChange={(e) =>
                                          commitList(
                                            list.map((item, i) =>
                                              i === idx
                                                ? { ...item, name: e.target.value }
                                                : item
                                            )
                                          )
                                        }
                                        placeholder="Tên lĩnh vực"
                                        className="rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#1240FF] focus:outline-none"
                                      />
                                      <input
                                        type="text"
                                        value={svc.heroTitle}
                                        onChange={(e) =>
                                          commitList(
                                            list.map((item, i) =>
                                              i === idx
                                                ? { ...item, heroTitle: e.target.value }
                                                : item
                                            )
                                          )
                                        }
                                        placeholder="Tiêu đề trang chi tiết"
                                        className="rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#1240FF] focus:outline-none"
                                      />
                                    </div>

                                    <input
                                      type="text"
                                      value={svc.tagline}
                                      onChange={(e) =>
                                        commitList(
                                          list.map((item, i) =>
                                            i === idx
                                              ? { ...item, tagline: e.target.value }
                                              : item
                                          )
                                        )
                                      }
                                      placeholder="Mô tả ngắn trên thẻ card"
                                      className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#1240FF] focus:outline-none"
                                    />

                                    <textarea
                                      rows={2}
                                      value={svc.description}
                                      onChange={(e) =>
                                        commitList(
                                          list.map((item, i) =>
                                            i === idx
                                              ? { ...item, description: e.target.value }
                                              : item
                                          )
                                        )
                                      }
                                      placeholder="Mô tả chi tiết lĩnh vực"
                                      className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#1240FF] focus:outline-none"
                                    />

                                    <div className="grid gap-3 rounded-xl bg-slate-50 p-3 sm:grid-cols-[10rem_1fr]">
                                      <div className="relative aspect-video overflow-hidden rounded-lg bg-slate-200">
                                        {preview && <Image src={preview} alt={svc.name} fill unoptimized className="object-cover" />}
                                      </div>
                                      <div className="min-w-0 space-y-2">
                                        <label className="block text-xs font-semibold text-[#071D42]">
                                          Ảnh thẻ và đầu trang chi tiết (16:9 · {langTab.toUpperCase()})
                                          <input
                                            className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 font-normal"
                                            value={svc.imageUrl ?? ""}
                                            placeholder="Để trống để dùng ảnh từ Trang chủ · H03"
                                            onChange={(event) => setImage(idx, event.target.value)}
                                          />
                                        </label>
                                        <label className="relative inline-flex cursor-pointer items-center gap-2 overflow-hidden rounded-sm text-xs font-semibold text-gieo-blue focus-within:outline-2 focus-within:outline-offset-2">
                                          <UploadCloud className="size-4" />
                                          {uploadingKey === imageKey ? "Đang tải…" : "Tải ảnh lên"}
                                          <input
                                            type="file"
                                            className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                                            accept={imageAccept}
                                            onChange={async (event) => {
                                              const file = event.currentTarget.files?.[0];
                                              event.currentTarget.value = "";
                                              if (!file) return;
                                              setUploadingKey(imageKey);
                                              setError("");
                                              try {
                                                setImage(idx, (await uploadImage(file, "page-media")).url);
                                              } catch (err) {
                                                setError((err as Error).message);
                                              } finally {
                                                setUploadingKey(null);
                                              }
                                            }}
                                          />
                                        </label>
                                        {svc.imageUrl && (
                                          <button type="button" className="ml-4 text-xs text-slate-600 hover:underline" onClick={() => setImage(idx, "")}>
                                            Dùng ảnh trang chủ
                                          </button>
                                        )}
                                      </div>
                                    </div>

                                    {/* Capabilities sub-list */}
                                    <div className="rounded-lg border border-slate-100 bg-slate-50 p-3 space-y-2">
                                      <div className="flex items-center justify-between">
                                        <span className="text-xs font-bold text-[#071D42]">
                                          Năng lực chuyên môn ({svc.capabilities?.length ?? 0})
                                        </span>
                                        <button
                                          type="button"
                                          onClick={() =>
                                            commitList(
                                              list.map((item, i) =>
                                                i === idx
                                                  ? {
                                                      ...item,
                                                      capabilities: [
                                                        ...(item.capabilities ?? []),
                                                        { name: "", description: "" },
                                                      ],
                                                    }
                                                  : item
                                              )
                                            )
                                          }
                                          className="text-xs font-semibold text-[#1240FF] hover:underline"
                                        >
                                          + Thêm năng lực
                                        </button>
                                      </div>

                                      {(svc.capabilities ?? []).map((cap, cIdx) => (
                                        <div
                                          key={cIdx}
                                          className="grid gap-2 sm:grid-cols-[1fr_1.5fr_auto]"
                                        >
                                          <input
                                            type="text"
                                            value={cap.name}
                                            onChange={(e) =>
                                              commitList(
                                                list.map((item, i) =>
                                                  i === idx
                                                    ? {
                                                        ...item,
                                                        capabilities: item.capabilities.map(
                                                          (c, j) =>
                                                            j === cIdx
                                                              ? { ...c, name: e.target.value }
                                                              : c
                                                        ),
                                                      }
                                                    : item
                                                )
                                              )
                                            }
                                            placeholder="Tên năng lực"
                                            className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs"
                                          />
                                          <input
                                            type="text"
                                            value={cap.description}
                                            onChange={(e) =>
                                              commitList(
                                                list.map((item, i) =>
                                                  i === idx
                                                    ? {
                                                        ...item,
                                                        capabilities: item.capabilities.map(
                                                          (c, j) =>
                                                            j === cIdx
                                                              ? {
                                                                  ...c,
                                                                  description: e.target.value,
                                                                }
                                                              : c
                                                        ),
                                                      }
                                                    : item
                                                )
                                              )
                                            }
                                            placeholder="Mô tả năng lực"
                                            className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs"
                                          />
                                          <button
                                            type="button"
                                            onClick={() =>
                                              commitList(
                                                list.map((item, i) =>
                                                  i === idx
                                                    ? {
                                                        ...item,
                                                        capabilities: item.capabilities.filter(
                                                          (_, j) => j !== cIdx
                                                        ),
                                                      }
                                                    : item
                                                )
                                              )
                                            }
                                            className="rounded-lg px-2 text-red-500 hover:bg-red-50"
                                          >
                                            <Trash2 className="h-3.5 w-3.5" />
                                          </button>
                                        </div>
                                      ))}
                                    </div>
                                  </div>
                                  );
                                })}
                              </div>

                              <button
                                type="button"
                                onClick={() =>
                                  commitList([
                                    ...list,
                                    {
                                      slug: `service-${Date.now()}`,
                                      code: String(list.length + 1).padStart(2, "0"),
                                      name: "Lĩnh vực mới",
                                      tagline: "",
                                      heroTitle: "Lĩnh vực mới",
                                      description: "",
                                      iconName: "Compass",
                                      isVisible: true,
                                      capabilities: [],
                                    },
                                  ])
                                }
                                className="inline-flex items-center gap-1.5 rounded-xl border border-dashed border-[#1240FF] bg-[#D5E9FC]/30 px-4 py-2 text-xs font-semibold text-[#1240FF] hover:bg-[#D5E9FC]/60"
                              >
                                <Plus className="h-4 w-4" />
                                Thêm lĩnh vực mới
                              </button>
                            </>
                          );
                        })()}
                      </fieldset>
                    ) : field.type === "project_picker" || field.type === "post_picker" ? (
                      <div className="mt-2 space-y-2">
                        {(() => {
                          const isProject = field.type === "project_picker";
                          const options = isProject ? availableProjects : availablePosts;
                          const maxItems =
                            page.slug === "home" ? (isProject ? 6 : 3) : 50;
                          const itemLabel = isProject ? "dự án" : "bài viết";

                          const selectedIds = currentVal
                            ? currentVal.split(",").map((s) => s.trim()).filter(Boolean)
                            : [];
                          const toggleItem = (id: string) => {
                            let next: string[];
                            if (selectedIds.includes(id)) {
                              next = selectedIds.filter((x) => x !== id);
                            } else {
                              if (selectedIds.length >= maxItems) return;
                              next = [...selectedIds, id];
                            }
                            const joined = next.join(",");
                            setValues((prev) => ({
                              ...prev,
                              [activeSection.id]: {
                                ...prev[activeSection.id],
                                [field.key]: { vi: joined, en: joined },
                              },
                            }));
                          };
                          return (
                            <>
                              <div className="flex items-center justify-between text-xs text-slate-500">
                                <span>
                                  Đã chọn: {selectedIds.length}
                                  {maxItems < 50 ? ` / ${maxItems}` : ""} {itemLabel}
                                </span>
                                {selectedIds.length > 0 && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setValues((prev) => ({
                                        ...prev,
                                        [activeSection.id]: {
                                          ...prev[activeSection.id],
                                          [field.key]: { vi: "", en: "" },
                                        },
                                      }))
                                    }
                                    className="text-red-600 hover:underline"
                                  >
                                    Bỏ chọn tất cả
                                  </button>
                                )}
                              </div>
                              <div className="max-h-64 space-y-1.5 overflow-y-auto rounded-xl border border-slate-200 bg-white p-2.5">
                                {options.length === 0 ? (
                                  <p className="py-3 text-center text-xs text-slate-400">
                                    Chưa có {itemLabel} nào được xuất bản.
                                  </p>
                                ) : (
                                  options.map((opt) => {
                                    const checked = selectedIds.includes(opt.id);
                                    const disabled =
                                      !checked && selectedIds.length >= maxItems;
                                    return (
                                      <label
                                        key={opt.id}
                                        className={`flex cursor-pointer items-center justify-between rounded-lg border px-3 py-2 text-xs transition-colors ${
                                          checked
                                            ? "border-[#1240FF] bg-[#D5E9FC]/40 font-semibold text-[#050C19]"
                                            : disabled
                                              ? "cursor-not-allowed border-slate-100 bg-slate-50 text-slate-400"
                                              : "border-slate-200 hover:bg-slate-50"
                                        }`}
                                      >
                                        <span className="flex items-center gap-2.5 truncate">
                                          <input
                                            type="checkbox"
                                            checked={checked}
                                            disabled={disabled}
                                            onChange={() => toggleItem(opt.id)}
                                          />
                                          <span className="truncate">{opt.titleVi}</span>
                                        </span>
                                        <span className="ml-2 shrink-0 text-[11px] text-slate-500">
                                          {opt.categoryNameVi ?? ""}
                                        </span>
                                      </label>
                                    );
                                  })
                                )}
                              </div>
                            </>
                          );
                        })()}
                      </div>
                      ) : (
                        <input
                          type="text"
                          value={currentVal}
                          placeholder={field.placeholder?.[langTab]}
                          onChange={(e) =>
                            updateField(field.key, langTab, e.target.value)
                          }
                          className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#050C19] focus:border-[#1240FF] focus:outline-none"
                        />
                      )}
                    </div>
                  );
                };

                return blocks.map(({ group, fields }) => {
                  const copy = fields.filter(isCopy);
                  const visuals = fields.filter(isVisual);
                  const split = copy.length > 0 && visuals.length > 0 && copy.length + visuals.length === fields.length;

                  if (!group && !split) {
                    return fields.map((field) => (
                      <div key={field.key} className="rounded-xl bg-slate-50/70 p-4">
                        {renderFieldInput(field)}
                      </div>
                    ));
                  }

                  return (
                    <div key={fields[0].key} className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4">
                      {group && (
                        <div className="mb-3 font-display text-xs font-bold uppercase tracking-wider text-[#1240FF]">
                          {group}
                        </div>
                      )}
                      {split ? (
                        <div className="grid items-start gap-4 md:grid-cols-2">
                          <div className="min-w-0 space-y-3">{copy.map(renderFieldInput)}</div>
                          <div className="min-w-0 space-y-3">
                            {isHomeHero && (
                              <div className="mb-4 space-y-2">
                                <label className="relative inline-flex cursor-pointer items-center gap-2 overflow-hidden rounded-xl border border-[#1240FF] bg-[#D5E9FC]/40 px-3.5 py-2 text-xs font-semibold text-[#1240FF] hover:bg-[#D5E9FC] focus-within:outline-2 focus-within:outline-offset-2 has-[:disabled]:cursor-wait has-[:disabled]:opacity-60">
                                  {uploadingKey === "hero" ? (
                                    <Loader2 className="h-4 w-4 animate-spin" />
                                  ) : (
                                    <UploadCloud className="h-4 w-4" />
                                  )}
                                  {uploadingKey === "hero" ? "Đang tải tệp…" : "Tải ảnh hoặc video"}
                                  <input
                                    type="file"
                                    accept={[...heroImageTypes, ...heroVideoTypes].join(",")}
                                    multiple
                                    disabled={saving || uploadingKey !== null}
                                    onChange={handleHeroUpload}
                                    className="absolute inset-0 h-full w-full cursor-pointer opacity-0 disabled:cursor-wait"
                                  />
                                </label>
                                <p className="text-xs text-slate-600">
                                  Có thể chọn một ảnh và một video cùng lúc. Trang chủ phát video và dùng ảnh làm ảnh chờ.
                                </p>
                              </div>
                            )}
                            {visuals.map(renderFieldInput)}
                          </div>
                        </div>
                      ) : (
                        <div className="grid gap-3 sm:grid-cols-2">{fields.map(renderFieldInput)}</div>
                      )}
                    </div>
                  );
                });
              })()}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
