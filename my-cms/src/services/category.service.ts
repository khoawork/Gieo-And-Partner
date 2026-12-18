import { unstable_cache } from "next/cache";
import { CMS_CACHE_TAGS } from "@/lib/cms-cache";
import { categoryRepository } from "@/repositories/category.repository";
import { toCategoryModel, type CategoryModel } from "@/models/category.model";
import type {
  CreateCategoryInput,
  UpdateCategoryInput,
} from "@/validators/category.validator";
import type { CategoryType } from "@/types";

async function runListCategories(type?: CategoryType): Promise<CategoryModel[]> {
  const categories = await categoryRepository.findAll(type);
  return categories.map(toCategoryModel);
}

const cachedListCategories = unstable_cache(
  runListCategories,
  ["categories-list"],
  { revalidate: 120, tags: [CMS_CACHE_TAGS.categories] }
);

export const categoryService = {
  async listCategories(type?: CategoryType): Promise<CategoryModel[]> {
    try {
      return await cachedListCategories(type);
    } catch {
      return [];
    }
  },

  async getCategoryById(id: string): Promise<CategoryModel | null> {
    const category = await categoryRepository.findById(id);
    return category ? toCategoryModel(category) : null;
  },

  async getCategoryBySlug(slug: string): Promise<CategoryModel | null> {
    const category = await categoryRepository.findBySlug(slug);
    return category ? toCategoryModel(category) : null;
  },

  async createCategory(input: CreateCategoryInput): Promise<CategoryModel> {
    const existing = await categoryRepository.findBySlug(input.slug);
    if (existing) {
      throw new Error("Category slug already exists");
    }
    const created = await categoryRepository.create(input);
    return toCategoryModel(created);
  },

  async updateCategory(
    id: string,
    input: UpdateCategoryInput
  ): Promise<CategoryModel> {
    const existing = await categoryRepository.findById(id);
    if (!existing) {
      throw new Error("Category not found");
    }
    const updated = await categoryRepository.update(id, input);
    return toCategoryModel(updated);
  },

  async deleteCategory(id: string): Promise<void> {
    await categoryRepository.delete(id);
  },
};
