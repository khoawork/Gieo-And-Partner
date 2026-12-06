import { categoryService } from "@/services/category.service";
import { CategoriesManager } from "@/components/admin/CategoriesManager";

export const dynamic = "force-dynamic";

export default async function AdminCategoriesPage() {
  const categories = await categoryService.listCategories();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold text-[#050C19]">
          Categories
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Organize Insights, Projects, and Services.
        </p>
      </div>
      <CategoriesManager initialCategories={categories} />
    </div>
  );
}
