"use client";

import React, { useState } from "react";
import { Plus, Trash2, Loader2 } from "lucide-react";
import type { CategoryModel } from "@/models/category.model";

export function CategoriesManager({
  initialCategories,
}: {
  initialCategories: CategoryModel[];
}) {
  const [categories, setCategories] = useState<CategoryModel[]>(initialCategories);
  const [slug, setSlug] = useState("");
  const [nameVi, setNameVi] = useState("");
  const [nameEn, setNameEn] = useState("");
  const [type, setType] = useState<"INSIGHT" | "PROJECT" | "SERVICE">("INSIGHT");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      const res = await fetch("/api/categories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug, nameVi, nameEn, type }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed to create category");
      }
      setCategories((prev) => [...prev, data.data]);
      setSlug("");
      setNameVi("");
      setNameEn("");
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this category?")) return;
    const res = await fetch(`/api/categories/${id}`, { method: "DELETE" });
    if (res.ok) {
      setCategories((prev) => prev.filter((c) => c.id !== id));
    }
  }

  return (
    <div className="space-y-8">
      <form
        onSubmit={handleCreate}
        className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4"
      >
        <h2 className="font-display text-lg font-bold text-[#050C19]">
          Add New Category
        </h2>
        {error && (
          <div className="rounded-lg bg-red-50 p-3 text-xs text-red-700">{error}</div>
        )}
        <div className="grid gap-4 sm:grid-cols-4">
          <input
            required
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            placeholder="slug-name"
            className="rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
          />
          <input
            required
            value={nameVi}
            onChange={(e) => setNameVi(e.target.value)}
            placeholder="Tên tiếng Việt"
            className="rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
          />
          <input
            required
            value={nameEn}
            onChange={(e) => setNameEn(e.target.value)}
            placeholder="English Name"
            className="rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
          />
          <select
            value={type}
            onChange={(e) =>
              setType(e.target.value as "INSIGHT" | "PROJECT" | "SERVICE")
            }
            className="rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
          >
            <option value="INSIGHT">INSIGHT</option>
            <option value="PROJECT">PROJECT</option>
            <option value="SERVICE">SERVICE</option>
          </select>
        </div>
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-xl bg-[#1240FF] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#071D42]"
        >
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
          Add Category
        </button>
      </form>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase text-slate-500">
            <tr>
              <th className="px-5 py-3.5">Slug</th>
              <th className="px-5 py-3.5">Name (VI / EN)</th>
              <th className="px-5 py-3.5">Type</th>
              <th className="px-5 py-3.5">Posts</th>
              <th className="px-5 py-3.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {categories.map((cat) => (
              <tr key={cat.id}>
                <td className="px-5 py-3.5 font-mono text-xs text-slate-600">
                  {cat.slug}
                </td>
                <td className="px-5 py-3.5">
                  <div className="font-semibold text-[#050C19]">{cat.nameVi}</div>
                  <div className="text-xs text-slate-500">{cat.nameEn}</div>
                </td>
                <td className="px-5 py-3.5 text-xs font-semibold text-[#1240FF]">
                  {cat.type}
                </td>
                <td className="px-5 py-3.5 text-xs text-slate-600">
                  {cat.postCount ?? 0}
                </td>
                <td className="px-5 py-3.5 text-right">
                  <button
                    type="button"
                    onClick={() => handleDelete(cat.id)}
                    className="rounded-lg p-1.5 text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
