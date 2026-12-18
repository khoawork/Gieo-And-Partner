"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowDown,
  ArrowUp,
  Check,
  LayoutTemplate,
  Loader2,
  RotateCcw,
  Save,
  UploadCloud,
} from "lucide-react";
import {
  navigationGroups,
  orderNavigation,
  SITE_APPEARANCE_KEY,
  type NavigationGroup,
  type SiteAppearance,
} from "@/data/site-appearance";

export function HeaderFooterEditor({
  initialAppearance,
  initialTaglineVi,
  initialTaglineEn,
  initialFooterDescVi,
  initialFooterDescEn,
}: {
  initialAppearance: SiteAppearance;
  initialTaglineVi: string;
  initialTaglineEn: string;
  initialFooterDescVi: string;
  initialFooterDescEn: string;
}) {
  const router = useRouter();
  const [logoUrl, setLogoUrl] = useState(initialAppearance.logoUrl);
  const [headerOrder, setHeaderOrder] = useState<string[]>(() =>
    orderNavigation("header", initialAppearance.header).map((i) => i.href)
  );
  const [footerExploreOrder, setFooterExploreOrder] = useState<string[]>(() =>
    orderNavigation("footerExplore", initialAppearance.footerExplore).map(
      (i) => i.href
    )
  );
  const [footerLinksOrder, setFooterLinksOrder] = useState<string[]>(() =>
    orderNavigation("footerLinks", initialAppearance.footerLinks).map(
      (i) => i.href
    )
  );

  const [taglineVi, setTaglineVi] = useState(initialTaglineVi);
  const [taglineEn, setTaglineEn] = useState(initialTaglineEn);
  const [footerDescVi, setFooterDescVi] = useState(initialFooterDescVi);
  const [footerDescEn, setFooterDescEn] = useState(initialFooterDescEn);

  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  function moveItem(
    list: string[],
    setList: React.Dispatch<React.SetStateAction<string[]>>,
    index: number,
    dir: -1 | 1
  ) {
    const target = index + dir;
    if (target < 0 || target >= list.length) return;
    const next = [...list];
    const [removed] = next.splice(index, 1);
    next.splice(target, 0, removed);
    setList(next);
  }

  async function handleLogoUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError("");
    const fd = new FormData();
    fd.append("file", file);
    fd.append("folder", "branding");
    try {
      const res = await fetch("/api/media", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Upload logo thất bại");
      }
      setLogoUrl(data.data.url);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  async function handleSave() {
    setSaving(true);
    setError("");
    setSaved(false);
    try {
      const appearancePayload: SiteAppearance = {
        logoUrl,
        header: headerOrder,
        footerExplore: footerExploreOrder,
        footerLinks: footerLinksOrder,
      };

      const res1 = await fetch("/api/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          key: SITE_APPEARANCE_KEY,
          valueVi: JSON.stringify(appearancePayload),
          valueEn: JSON.stringify(appearancePayload),
        }),
      });
      if (!res1.ok) throw new Error("Không thể lưu cấu hình Header & Footer");

      await Promise.all([
        fetch("/api/settings", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            key: "page_branding_BR01_tagline",
            valueVi: taglineVi,
            valueEn: taglineEn,
          }),
        }),
        fetch("/api/settings", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            key: "page_branding_BR01_footerDesc",
            valueVi: footerDescVi,
            valueEn: footerDescEn,
          }),
        }),
      ]);

      router.refresh();
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setSaving(false);
    }
  }

  const renderOrderGroup = (
    groupKey: NavigationGroup,
    order: string[],
    setOrder: React.Dispatch<React.SetStateAction<string[]>>
  ) => {
    const group = navigationGroups[groupKey];
    const itemsMap = new Map(group.items.map((item) => [item.href, item]));

    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-3">
          <h2 className="font-display text-base font-bold text-[#071D42]">
            {group.label}
          </h2>
          <button
            type="button"
            onClick={() => setOrder(group.items.map((i) => i.href))}
            className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-[#1240FF]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Mặc định
          </button>
        </div>

        <div className="space-y-2">
          {order.map((href, idx) => {
            const item = itemsMap.get(href);
            if (!item) return null;
            return (
              <div
                key={href}
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5"
              >
                <div>
                  <span className="text-sm font-semibold text-[#050C19]">
                    {item.vi}
                  </span>
                  <span className="ml-2 text-xs text-slate-400">
                    ({item.href})
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => moveItem(order, setOrder, idx, -1)}
                    className="rounded-lg p-1.5 text-slate-600 hover:bg-white disabled:opacity-30"
                    title="Di chuyển lên"
                  >
                    <ArrowUp className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === order.length - 1}
                    onClick={() => moveItem(order, setOrder, idx, 1)}
                    className="rounded-lg p-1.5 text-slate-600 hover:bg-white disabled:opacity-30"
                    title="Di chuyển xuống"
                  >
                    <ArrowDown className="h-4 w-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="mx-auto max-w-[82rem] space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#071D42] sm:text-3xl">
            Chỉnh sửa Header &amp; Footer
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Cập nhật Logo website, thứ tự menu đầu trang và nội dung chân trang.
          </p>
        </div>

        <button
          type="button"
          disabled={saving}
          onClick={handleSave}
          className="inline-flex items-center gap-2 rounded-xl bg-[#071D42] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1240FF] disabled:opacity-60"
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

      {error && (
        <div className="rounded-xl bg-red-50 p-3 text-xs font-medium text-red-700">
          {error}
        </div>
      )}

      {/* Logo Website */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="flex items-center gap-2.5 border-b border-slate-100 pb-3">
          <LayoutTemplate className="h-4 w-4 text-[#1240FF]" />
          <h2 className="font-display text-base font-bold text-[#071D42]">
            Logo Website (Header &amp; Footer)
          </h2>
        </div>

        <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center">
          <input
            type="text"
            value={logoUrl}
            onChange={(e) => setLogoUrl(e.target.value)}
            placeholder="Để trống để dùng logo SVG mặc định của GIEO..."
            className="flex-1 rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#1240FF] focus:outline-none"
          />
          <label className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#1240FF] bg-[#D5E9FC]/40 px-4 py-2.5 text-xs font-semibold text-[#1240FF] hover:bg-[#D5E9FC]">
            {uploading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <UploadCloud className="h-4 w-4" />
            )}
            <span>{uploading ? "Đang tải lên R2..." : "T?i ?nh logo"}</span>
            <input
              type="file"
              accept="image/*"
              disabled={uploading}
              onChange={handleLogoUpload}
              className="hidden"
            />
          </label>
          {logoUrl && (
            <button
              type="button"
              onClick={() => setLogoUrl("")}
              className="rounded-xl border border-slate-200 px-3 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
            >
              Dùng logo mặc định
            </button>
          )}
        </div>

        {logoUrl && (
          <div className="mt-4 inline-flex rounded-xl border border-slate-200 bg-slate-50 p-4">
            <img src={logoUrl} alt="Logo Preview" className="h-10 w-auto object-contain" />
          </div>
        )}
      </div>

      {/* Footer Texts */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
        <h2 className="font-display text-base font-bold text-[#071D42] border-b border-slate-100 pb-3">
          Nội dung Chân trang (Footer)
        </h2>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold text-slate-700">
              Tagline (VI)
            </label>
            <input
              type="text"
              value={taglineVi}
              onChange={(e) => setTaglineVi(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-[#1240FF] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700">
              Tagline (EN)
            </label>
            <input
              type="text"
              value={taglineEn}
              onChange={(e) => setTaglineEn(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-[#1240FF] focus:outline-none"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold text-slate-700">
              Mô tả chân trang (VI)
            </label>
            <textarea
              rows={3}
              value={footerDescVi}
              onChange={(e) => setFooterDescVi(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-[#1240FF] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700">
              Mô tả chân trang (EN)
            </label>
            <textarea
              rows={3}
              value={footerDescEn}
              onChange={(e) => setFooterDescEn(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-[#1240FF] focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Navigation Order */}
      <div className="grid gap-6 lg:grid-cols-2">
        {renderOrderGroup("header", headerOrder, setHeaderOrder)}
        <div className="space-y-6">
          {renderOrderGroup(
            "footerExplore",
            footerExploreOrder,
            setFooterExploreOrder
          )}
          {renderOrderGroup("footerLinks", footerLinksOrder, setFooterLinksOrder)}
        </div>
      </div>
    </div>
  );
}
