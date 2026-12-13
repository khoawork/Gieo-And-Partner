"use client";

import { useState, type ChangeEvent } from "react";
import { ArrowDown, ArrowUp } from "lucide-react";
import { GieoLogo } from "@/components/ui/GieoLogo";
import {
  navigationGroups,
  orderNavigation,
  SITE_APPEARANCE_KEY,
  type NavigationGroup,
  type SiteAppearance,
} from "@/data/site-appearance";
import { imageAccept, uploadImage } from "@/lib/upload-image";

const groupKeys = ["header", "footerExplore", "footerLinks"] as const;
const buttonClass = "min-h-9 rounded-lg border border-slate-300 px-3 text-sm font-semibold hover:bg-slate-50 disabled:opacity-50";

export function SiteAppearanceSettings({ initial }: { initial: SiteAppearance }) {
  const [appearance, setAppearance] = useState(initial);
  const [savedAppearance, setSavedAppearance] = useState(initial);
  const [pending, setPending] = useState<"upload" | "save" | null>(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  function moveItem(group: NavigationGroup, index: number, offset: -1 | 1) {
    setMessage("");
    setAppearance((current) => {
      const order = orderNavigation(group, current[group]).map((item) => item.href);
      const targetIndex = index + offset;
      [order[index], order[targetIndex]] = [order[targetIndex], order[index]];
      return { ...current, [group]: order };
    });
  }

  async function handleLogoUpload(event: ChangeEvent<HTMLInputElement>) {
    const file = event.currentTarget.files?.[0];
    event.currentTarget.value = "";
    if (!file) return;

    setPending("upload");
    setError("");
    setMessage("");
    try {
      const image = await uploadImage(file, "site-logos");
      setAppearance((current) => ({ ...current, logoUrl: image.url }));
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setPending(null);
    }
  }

  async function saveAppearance() {
    setPending("save");
    setError("");
    setMessage("");
    try {
      const response = await fetch("/api/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          key: SITE_APPEARANCE_KEY,
          valueVi: JSON.stringify(appearance),
        }),
      });
      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.error || "Không thể lưu giao diện website.");
      }
      setSavedAppearance(appearance);
      setMessage("Đã lưu giao diện website.");
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setPending(null);
    }
  }

  return (
    <section className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
      <h2 className="font-display text-lg font-bold text-[#071D42]">Giao diện website</h2>

      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-[#071D42]">Logo đầu trang và chân trang</h3>
        <div className="flex w-fit items-center rounded-lg bg-[#071D42] px-4 py-3">
          <GieoLogo src={appearance.logoUrl} variant="light" className="h-9" />
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <label className="text-sm font-semibold">
            {pending === "upload" ? "Đang tải logo…" : "Tải ảnh logo"}
            <input
              type="file"
              accept={imageAccept}
              disabled={pending !== null}
              onChange={handleLogoUpload}
              className="mt-1 block max-w-full text-sm font-normal file:mr-3 file:rounded-lg file:border-0 file:bg-[#D5E9FC] file:px-3 file:py-2 file:font-semibold file:text-[#071D42]"
            />
          </label>
          {appearance.logoUrl && (
            <button
              type="button"
              disabled={pending !== null}
              onClick={() => {
                setAppearance((current) => ({ ...current, logoUrl: "" }));
                setMessage("");
              }}
              className={buttonClass}
            >
              Dùng logo mặc định
            </button>
          )}
        </div>
      </div>

      <div className="grid items-start gap-4 xl:grid-cols-3">
        {groupKeys.map((group) => {
          const items = orderNavigation(group, appearance[group]);
          return (
            <fieldset key={group} disabled={pending !== null} className="min-w-0 rounded-lg border border-slate-200 p-3">
              <legend className="px-1 text-sm font-semibold text-[#071D42]">{navigationGroups[group].label}</legend>
              <ol className="divide-y divide-slate-100">
                {items.map((item, index) => (
                  <li key={item.href} className="flex items-center justify-between gap-2 py-1.5 text-sm">
                    <span>{item.vi}</span>
                    <div className="flex shrink-0 gap-1">
                      <button
                        type="button"
                        aria-label={`Đưa ${item.vi} lên`}
                        disabled={index === 0}
                        onClick={() => moveItem(group, index, -1)}
                        className={buttonClass}
                      >
                        <ArrowUp className="h-4 w-4" aria-hidden />
                      </button>
                      <button
                        type="button"
                        aria-label={`Đưa ${item.vi} xuống`}
                        disabled={index === items.length - 1}
                        onClick={() => moveItem(group, index, 1)}
                        className={buttonClass}
                      >
                        <ArrowDown className="h-4 w-4" aria-hidden />
                      </button>
                    </div>
                  </li>
                ))}
              </ol>
            </fieldset>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={saveAppearance}
          disabled={pending !== null || appearance === savedAppearance}
          className="rounded-lg bg-[#071D42] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1240FF] disabled:opacity-50"
        >
          {pending === "save" ? "Đang lưu…" : "Lưu giao diện"}
        </button>
        {message && <p role="status" className="text-sm text-emerald-700">{message}</p>}
        {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
      </div>
    </section>
  );
}
