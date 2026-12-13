import type { PostStatus, PostType } from "@/types";

export interface PostModel {
  id: string;
  slug: string;
  type: PostType;
  status: PostStatus;
  titleVi: string;
  titleEn: string;
  excerptVi: string | null;
  excerptEn: string | null;
  contentVi: string;
  contentEn: string;
  featuredImageId: string | null;
  featuredImageUrl: string | null;
  categoryId: string | null;
  categorySlug: string | null;
  categoryNameVi: string | null;
  categoryNameEn: string | null;
  authorId: string | null;
  authorName: string | null;
  clientName: string | null;
  partnerName: string | null;
  timeline: string | null;
  location: string | null;
  roleVi: string | null;
  roleEn: string | null;
  tags: string | null;
  isFeatured: boolean;
  publishedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface PostWithRelations {
  id: string;
  slug: string;
  type: PostType;
  status: PostStatus;
  titleVi: string;
  titleEn: string;
  excerptVi: string | null;
  excerptEn: string | null;
  contentVi: string;
  contentEn: string;
  featuredImageId: string | null;
  categoryId: string | null;
  authorId: string | null;
  clientName: string | null;
  partnerName: string | null;
  timeline: string | null;
  location: string | null;
  roleVi: string | null;
  roleEn: string | null;
  tags: string | null;
  isFeatured: boolean;
  publishedAt: string | Date | null;
  createdAt: string | Date;
  updatedAt: string | Date;
  category?: { slug: string; nameVi: string; nameEn: string } | null;
  featuredImage?: { url: string } | null;
  author?: { id: string; name: string; email: string } | null;
}

export function toPostModel(post: PostWithRelations): PostModel {
  return {
    id: post.id,
    slug: post.slug,
    type: post.type,
    status: post.status,
    titleVi: post.titleVi,
    titleEn: post.titleEn,
    excerptVi: post.excerptVi,
    excerptEn: post.excerptEn,
    contentVi: post.contentVi ?? "",
    contentEn: post.contentEn ?? "",
    featuredImageId: post.featuredImageId,
    featuredImageUrl: post.featuredImage?.url ?? null,
    categoryId: post.categoryId,
    categorySlug: post.category?.slug ?? null,
    categoryNameVi: post.category?.nameVi ?? null,
    categoryNameEn: post.category?.nameEn ?? null,
    authorId: post.authorId,
    authorName: post.author?.name ?? null,
    clientName: post.clientName,
    partnerName: post.partnerName,
    timeline: post.timeline,
    location: post.location,
    roleVi: post.roleVi,
    roleEn: post.roleEn,
    tags: post.tags,
    isFeatured: post.isFeatured,
    publishedAt: post.publishedAt ? new Date(post.publishedAt) : null,
    createdAt: new Date(post.createdAt),
    updatedAt: new Date(post.updatedAt),
  };
}
