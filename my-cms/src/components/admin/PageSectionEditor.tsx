"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ExternalLink,
  Save,
  UploadCloud,
  Loader2,
  Check,
  FileText,
} from "lucide-react";
import type { EditablePageConfig } from "@/data/page-sections";
import type { SectionOverrides } from "@/lib/page-content";

export interface ProjectOption {
  id: string;
  titleVi: string;
  categoryNameVi: string | null;
  timeline: string | null;
}

export function PageSectionEditor({
  page,
  initialOverrides,
  availableProjects = [],
}: {
  page: EditablePageConfig;
  initialOverrides: Record<string, SectionOverrides>;
  availableProjects?: ProjectOption[];
}) {
  const [selectedSectionId, setSelectedSectionId] = useState(
    page.sections[0]?.id ?? ""
  );
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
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
    if (!activeSection) return;
    setSaving(true);
    setSaved(false);
    try {
      const sectionData = values[activeSection.id] ?? {};
      await Promise.all(
        activeSection.fields.map((field) => {
          const val = sectionData[field.key] ?? {
            vi: field.defaultVi,
            en: field.defaultEn,
          };
          return fetch("/api/settings", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              key: `page_${page.slug}_${activeSection.id}_${field.key}`,
              valueVi: val.vi,
              valueEn: val.en,
            }),
          });
        })
      );

      // Sync H01 videoUrl to hero_video_url for backward compatibility
      if (page.slug === "home" && activeSection.id === "H01" && sectionData.videoUrl) {
        await fetch("/api/settings", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            key: "hero_video_url",
            valueVi: sectionData.videoUrl.vi,
            valueEn: sectionData.videoUrl.en || sectionData.videoUrl.vi,
          }),
        });
      }

      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } finally {
      setSaving(false);
    }
  }

  async function handleMediaUpload(
    fieldKey: string,
    acceptVideo: boolean,
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingKey(fieldKey);
    const formData = new FormData();
    formData.append("file", file);
    formData.append("folder", acceptVideo ? "hero-videos" : "page-media");

    try {
      const res = await fetch("/api/media", { method: "POST", body: formData });
      const data = await res.json();
      if (res.ok && data.success) {
        const uploadedUrl = data.data.url as string;
        setValues((prev) => ({
          ...prev,
          [activeSection.id]: {
            ...prev[activeSection.id],
            [fieldKey]: { vi: uploadedUrl, en: uploadedUrl },
          },
        }));
      }
    } finally {
      setUploadingKey(null);
      e.target.value = "";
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
            disabled={saving}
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

            <div className="space-y-4">
              {(() => {
                type FieldItem = (typeof activeSection.fields)[number];
                const blocks: { group?: string; fields: FieldItem[] }[] = [];
                for (const f of activeSection.fields) {
                  const last = blocks[blocks.length - 1];
                  if (f.group && last && last.group === f.group) {
                    last.fields.push(f);
                  } else {
                    blocks.push({ group: f.group, fields: [f] });
                  }
                }

                const renderFieldInput = (field: FieldItem) => {
                  const currentVal =
                    values[activeSection.id]?.[field.key]?.[langTab] ?? "";

                  return (
                    <div key={field.key}>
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
                      ) : field.type === "media_video" || field.type === "media_image" ? (
                      <div className="mt-2 space-y-2.5">
                        <div className="flex flex-col gap-2 sm:flex-row">
                          <input
                            type="text"
                            value={currentVal}
                            onChange={(e) =>
                              updateField(field.key, langTab, e.target.value)
                            }
                            placeholder="https://... (hoặc upload lên R2)"
                            className="flex-1 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm focus:border-[#1240FF] focus:outline-none"
                          />
                          <label className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-[#1240FF] bg-[#D5E9FC]/40 px-3.5 py-2 text-xs font-semibold text-[#1240FF] hover:bg-[#D5E9FC]">
                            {uploadingKey === field.key ? (
                              <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                              <UploadCloud className="h-4 w-4" />
                            )}
                            <span>Upload R2</span>
                            <input
                              type="file"
                              accept={
                                field.type === "media_video"
                                  ? "video/mp4,video/webm,video/ogg"
                                  : "image/*"
                              }
                              onChange={(e) =>
                                handleMediaUpload(
                                  field.key,
                                  field.type === "media_video",
                                  e
                                )
                              }
                              className="hidden"
                            />
                          </label>
                        </div>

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
                            className="max-h-44 w-full rounded-lg border border-slate-200 object-cover"
                          />
                        )}
                      </div>
                    ) : field.type === "project_picker" ? (
                      <div className="mt-2 space-y-2">
                        {(() => {
                          const selectedIds = currentVal
                            ? currentVal.split(",").map((s) => s.trim()).filter(Boolean)
                            : [];
                          const toggleProject = (id: string) => {
                            let next: string[];
                            if (selectedIds.includes(id)) {
                              next = selectedIds.filter((x) => x !== id);
                            } else {
                              if (selectedIds.length >= 6) return;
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
                                <span>Đã chọn: {selectedIds.length} / 6 dự án</span>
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
                                {availableProjects.length === 0 ? (
                                  <p className="py-3 text-center text-xs text-slate-400">
                                    Chưa có dự án nào được xuất bản.
                                  </p>
                                ) : (
                                  availableProjects.map((proj) => {
                                    const checked = selectedIds.includes(proj.id);
                                    const disabled = !checked && selectedIds.length >= 6;
                                    return (
                                      <label
                                        key={proj.id}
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
                                            onChange={() => toggleProject(proj.id)}
                                          />
                                          <span className="truncate">{proj.titleVi}</span>
                                        </span>
                                        <span className="ml-2 shrink-0 text-[11px] text-slate-500">
                                          {proj.categoryNameVi ?? ""}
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
                          onChange={(e) =>
                            updateField(field.key, langTab, e.target.value)
                          }
                          className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#050C19] focus:border-[#1240FF] focus:outline-none"
                        />
                      )}
                    </div>
                  );
                };

                return blocks.map((block, bIdx) =>
                  block.group ? (
                    <div
                      key={`${block.group}-${bIdx}`}
                      className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4"
                    >
                      <div className="mb-3 font-display text-xs font-bold uppercase tracking-wider text-[#1240FF]">
                        {block.group}
                      </div>
                      <div className="grid gap-3 sm:grid-cols-2">
                        {block.fields.map((f) => renderFieldInput(f))}
                      </div>
                    </div>
                  ) : (
                    <div
                      key={block.fields[0].key}
                      className="rounded-xl bg-slate-50/70 p-4"
                    >
                      {renderFieldInput(block.fields[0])}
                    </div>
                  )
                );
              })()}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
