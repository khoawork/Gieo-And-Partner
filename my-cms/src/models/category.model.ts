import type { CategoryType } from "@/types";

export interface DbCategoryRow {
  id: string;
  slug: string;
  nameVi: string;
  nameEn: string;
  descriptionVi: string | null;
  descriptionEn: string | null;
  type: CategoryType;
  order: number;
  createdAt: string | Date;
  updatedAt: string | Date;
  _count?: { posts: number };
}

export interface CategoryModel {
  id: string;
  slug: string;
  nameVi: string;
  nameEn: string;
  descriptionVi: string | null;
  descriptionEn: string | null;
  type: CategoryType;
  order: number;
  postCount?: number;
  createdAt: Date;
  updatedAt: Date;
}

export function toCategoryModel(category: DbCategoryRow): CategoryModel {
  return {
    id: category.id,
    slug: category.slug,
    nameVi: category.nameVi,
    nameEn: category.nameEn,
    descriptionVi: category.descriptionVi,
    descriptionEn: category.descriptionEn,
    type: category.type,
    order: category.order,
    postCount: category._count?.posts,
    createdAt: new Date(category.createdAt),
    updatedAt: new Date(category.updatedAt),
  };
}
