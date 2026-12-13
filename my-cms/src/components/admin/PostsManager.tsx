"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Plus,
  Pencil,
  Trash2,
  X,
  Loader2,
  Search,
  ExternalLink,
  FileText,
  Briefcase,
} from "lucide-react";
import type { PostModel } from "@/models/post.model";
import type { CategoryModel } from "@/models/category.model";
import type { MediaModel } from "@/models/media.model";
import { imageAccept, uploadImage } from "@/lib/upload-image";

export function PostsManager({
  initialPosts,
  categories,
  mediaItems,
}: {
  initialPosts: PostModel[];
  categories: CategoryModel[];
  mediaItems: MediaModel[];
}) {
  const [posts, setPosts] = useState<PostModel[]>(initialPosts);
  const [filterType, setFilterType] = useState<"ALL" | "PROJECT" | "INSIGHT">("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<PostModel | null>(null);
  const [uploadedImages, setUploadedImages] = useState<MediaModel[]>([]);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    slug: "",
    type: "INSIGHT" as "INSIGHT" | "PROJECT",
    status: "PUBLISHED" as "DRAFT" | "PUBLISHED" | "ARCHIVED",
    titleVi: "",
    titleEn: "",
    excerptVi: "",
    excerptEn: "",
    contentVi: "",
    contentEn: "",
    categoryId: "",
    featuredImageId: "",
    timeline: "",
    location: "",
    roleVi: "",
    roleEn: "",
    isFeatured: false,
  });

  function openCreate() {
    setEditing(null);
    setError("");
    setForm({
      slug: "",
      type: filterType === "PROJECT" ? "PROJECT" : "INSIGHT",
      status: "PUBLISHED",
      titleVi: "",
      titleEn: "",
      excerptVi: "",
      excerptEn: "",
      contentVi: "",
      contentEn: "",
      categoryId: categories[0]?.id ?? "",
      featuredImageId: "",
      timeline: "",
      location: "",
      roleVi: "",
      roleEn: "",
      isFeatured: false,
    });
    setModalOpen(true);
  }

  function openEdit(post: PostModel) {
    setEditing(post);
    setError("");
    setForm({
      slug: post.slug,
      type: post.type,
      status: post.status,
      titleVi: post.titleVi,
      titleEn: post.titleEn,
      excerptVi: post.excerptVi ?? "",
      excerptEn: post.excerptEn ?? "",
      contentVi: post.contentVi,
      contentEn: post.contentEn,
      categoryId: post.categoryId ?? "",
      featuredImageId: post.featuredImageId ?? "",
      timeline: post.timeline ?? "",
      location: post.location ?? "",
      roleVi: post.roleVi ?? "",
      roleEn: post.roleEn ?? "",
      isFeatured: post.isFeatured,
    });
    setModalOpen(true);
  }

  async function handleFeaturedImageUpload(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.currentTarget.files?.[0];
    event.currentTarget.value = "";
    if (!file) return;

    setUploadingImage(true);
    setError("");
    try {
      const image = await uploadImage(file, "post-images");
      setUploadedImages((current) => [image, ...current]);
      setForm((current) => ({ ...current, featuredImageId: image.id }));
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setUploadingImage(false);
    }
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (uploadingImage || saving) return;
    setSaving(true);
    setError("");

    const payload = {
      ...form,
      categoryId: form.categoryId || null,
      featuredImageId: form.featuredImageId || null,
    };

    try {
      const res = await fetch(
        editing ? `/api/posts/${editing.id}` : "/api/posts",
        {
          method: editing ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Lưu thất bại");
      }
      if (editing) {
        setPosts((prev) => prev.map((p) => (p.id === editing.id ? data.data : p)));
      } else {
        setPosts((prev) => [data.data, ...prev]);
      }
      setModalOpen(false);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Xóa nội dung này?")) return;
    const res = await fetch(`/api/posts/${id}`, { method: "DELETE" });
    if (res.ok) {
      setPosts((prev) => prev.filter((p) => p.id !== id));
    }
  }

  const filtered = posts.filter((p) => {
    const matchType = filterType === "ALL" ? true : p.type === filterType;
    const q = searchQuery.trim().toLowerCase();
    const matchSearch =
      !q ||
      p.titleVi.toLowerCase().includes(q) ||
      p.titleEn.toLowerCase().includes(q) ||
      p.slug.toLowerCase().includes(q);
    return matchType && matchSearch;
  });

  const tabs: { key: "ALL" | "PROJECT" | "INSIGHT"; label: string }[] = [
    { key: "ALL", label: "Tất cả" },
    { key: "PROJECT", label: "Dự án" },
    { key: "INSIGHT", label: "Bài viết" },
  ];

  return (
    <div className="space-y-5">
      {/* Pill Tabs Bar */}
      <div className="inline-flex flex-wrap items-center gap-1.5 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-xs">
        {tabs.map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => setFilterType(t.key)}
            className={`rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
              filterType === t.key
                ? "bg-[#071D42] text-white"
                : "text-slate-600 hover:bg-slate-100 hover:text-[#050C19]"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Subheader + Search + Add */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="relative w-full max-w-sm">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Tìm theo tên hoặc slug..."
            className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm focus:border-[#1240FF] focus:outline-none"
          />
        </div>

        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 rounded-xl bg-[#071D42] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1240FF]"
        >
          <Plus className="h-4 w-4" />
          {filterType === "PROJECT" ? "Thêm dự án" : "Thêm bài viết"}
        </button>
      </div>

      {/* 2-Column Card Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center text-sm text-slate-500">
          Không có nội dung phù hợp.
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((post) => {
            const isPublished = post.status === "PUBLISHED";
            const publicUrl =
              post.type === "PROJECT"
                ? `/projects/${post.slug}`
                : `/insights/${post.slug}`;

            return (
              <div
                key={post.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 transition-all hover:border-[#1240FF]/40 hover:shadow-sm"
              >
                <div className="flex gap-4">
                  <div className="h-20 w-24 shrink-0 overflow-hidden rounded-xl bg-[#071D42]">
                    {post.featuredImageUrl ? (
                      <img
                        src={post.featuredImageUrl}
                        alt={post.titleVi}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-[#00C9EF]">
                        {post.type === "PROJECT" ? (
                          <Briefcase className="h-6 w-6" />
                        ) : (
                          <FileText className="h-6 w-6" />
                        )}
                      </div>
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="line-clamp-2 font-display text-sm font-bold text-[#050C19]">
                      {post.titleVi}
                    </h3>
                    <p className="mt-1 truncate text-xs text-slate-500">
                      {post.categoryNameVi ?? post.type}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                      isPublished
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {isPublished ? "Đã xuất bản" : "Bản nháp"}
                  </span>

                  <div className="flex items-center gap-1">
                    <Link
                      href={publicUrl}
                      target="_blank"
                      title="Xem trên website"
                      className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-[#1240FF]"
                    >
                      <ExternalLink className="h-4 w-4" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => openEdit(post)}
                      title="Chỉnh sửa"
                      className="rounded-lg p-1.5 text-slate-600 hover:bg-slate-100 hover:text-[#1240FF]"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(post.id)}
                      title="Xóa"
                      className="rounded-lg p-1.5 text-red-600 hover:bg-red-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <h2 className="font-display text-xl font-bold text-[#050C19]">
                {editing ? "Chỉnh sửa nội dung" : "Thêm nội dung mới"}
              </h2>
              <button type="button" disabled={uploadingImage} onClick={() => setModalOpen(false)}>
                <X className="h-5 w-5 text-slate-500" />
              </button>
            </div>

            <form onSubmit={handleSave} className="mt-5 space-y-4">
              {error && (
                <div className="rounded-lg bg-red-50 p-3 text-xs text-red-700">{error}</div>
              )}

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="block text-xs font-semibold">Slug *</label>
                  <input
                    required
                    value={form.slug}
                    onChange={(e) => setForm({ ...form, slug: e.target.value })}
                    placeholder="my-post-slug"
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold">Loại</label>
                  <select
                    value={form.type}
                    onChange={(e) =>
                      setForm({ ...form, type: e.target.value as "INSIGHT" | "PROJECT" })
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  >
                    <option value="INSIGHT">Bài viết (INSIGHT)</option>
                    <option value="PROJECT">Dự án (PROJECT)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold">Trạng thái</label>
                  <select
                    value={form.status}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        status: e.target.value as "DRAFT" | "PUBLISHED" | "ARCHIVED",
                      })
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  >
                    <option value="PUBLISHED">Đã xuất bản</option>
                    <option value="DRAFT">Bản nháp</option>
                    <option value="ARCHIVED">Lưu trữ</option>
                  </select>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold">Chuyên mục</label>
                  <select
                    value={form.categoryId}
                    onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  >
                    <option value="">-- Chưa chọn --</option>
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.nameVi} ({c.type})
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="featured-image" className="block text-xs font-semibold">
                    Ảnh đại diện (Cloudflare R2)
                  </label>
                  <select
                    id="featured-image"
                    value={form.featuredImageId}
                    disabled={uploadingImage}
                    onChange={(e) => setForm({ ...form, featuredImageId: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  >
                    <option value="">-- Không chọn --</option>
                    {[...uploadedImages, ...mediaItems].map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.originalName} ({m.folder})
                      </option>
                    ))}
                  </select>
                  <label className="mt-2 block text-xs font-semibold">
                    {uploadingImage ? "Đang tải ảnh…" : "Tải ảnh đại diện mới"}
                    <input
                      type="file"
                      accept={imageAccept}
                      disabled={uploadingImage || saving}
                      onChange={handleFeaturedImageUpload}
                      className="mt-1 block max-w-full text-xs font-normal file:mr-2 file:rounded-lg file:border-0 file:bg-[#D5E9FC] file:px-2.5 file:py-2 file:font-semibold file:text-[#071D42]"
                    />
                  </label>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold">Tiêu đề (VI) *</label>
                  <input
                    required
                    value={form.titleVi}
                    onChange={(e) => setForm({ ...form, titleVi: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold">Tiêu đề (EN) *</label>
                  <input
                    required
                    value={form.titleEn}
                    onChange={(e) => setForm({ ...form, titleEn: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold">Tóm tắt (VI)</label>
                  <textarea
                    rows={2}
                    value={form.excerptVi}
                    onChange={(e) => setForm({ ...form, excerptVi: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold">Tóm tắt (EN)</label>
                  <textarea
                    rows={2}
                    value={form.excerptEn}
                    onChange={(e) => setForm({ ...form, excerptEn: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold">Nội dung (VI) *</label>
                  <textarea
                    required
                    rows={5}
                    value={form.contentVi}
                    onChange={(e) => setForm({ ...form, contentVi: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold">Nội dung (EN) *</label>
                  <textarea
                    required
                    rows={5}
                    value={form.contentEn}
                    onChange={(e) => setForm({ ...form, contentEn: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <label className="flex items-center gap-2 text-xs font-semibold">
                <input
                  type="checkbox"
                  checked={form.isFeatured}
                  onChange={(e) => setForm({ ...form, isFeatured: e.target.checked })}
                />
                Hiển thị nổi bật trên Trang chủ
              </label>

              <div className="flex justify-end gap-3 border-t border-slate-200 pt-4">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  disabled={uploadingImage}
                  className="rounded-xl border border-slate-300 px-5 py-2 text-sm font-semibold text-slate-700"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  disabled={saving || uploadingImage}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#071D42] px-6 py-2 text-sm font-semibold text-white hover:bg-[#1240FF]"
                >
                  {saving && <Loader2 className="h-4 w-4 animate-spin" />}
                  Lưu lại
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
