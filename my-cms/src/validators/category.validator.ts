import { z } from "zod";

export const createCategorySchema = z.object({
  slug: z
    .string()
    .min(2, "Slug is required")
    .regex(/^[a-z0-9-]+$/, "Slug must contain lowercase letters, numbers, and hyphens only"),
  nameVi: z.string().min(2, "Vietnamese name is required"),
  nameEn: z.string().min(2, "English name is required"),
  descriptionVi: z.string().optional().default(""),
  descriptionEn: z.string().optional().default(""),
  type: z.enum(["INSIGHT", "PROJECT", "SERVICE"]).default("INSIGHT"),
  order: z.number().int().default(0),
});

export const updateCategorySchema = createCategorySchema.partial();

export type CreateCategoryInput = z.infer<typeof createCategorySchema>;
export type UpdateCategoryInput = z.infer<typeof updateCategorySchema>;
