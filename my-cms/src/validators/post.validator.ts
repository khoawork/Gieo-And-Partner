import { z } from "zod";

export const createPostSchema = z.object({
  slug: z
    .string()
    .min(2, "Slug is required")
    .regex(/^[a-z0-9-]+$/, "Slug must contain lowercase letters, numbers, and hyphens only"),
  type: z.enum(["INSIGHT", "PROJECT"]).default("INSIGHT"),
  status: z.enum(["DRAFT", "PUBLISHED", "ARCHIVED"]).default("DRAFT"),
  titleVi: z.string().min(2, "Vietnamese title is required"),
  titleEn: z.string().min(2, "English title is required"),
  excerptVi: z.string().optional().default(""),
  excerptEn: z.string().optional().default(""),
  contentVi: z.string().min(1, "Vietnamese content is required"),
  contentEn: z.string().min(1, "English content is required"),
  featuredImageId: z.string().optional().nullable(),
  categoryId: z.string().optional().nullable(),
  authorId: z.string().optional().nullable(),
  clientName: z.string().optional().nullable(),
  partnerName: z.string().optional().nullable(),
  timeline: z.string().optional().nullable(),
  location: z.string().optional().nullable(),
  roleVi: z.string().optional().nullable(),
  roleEn: z.string().optional().nullable(),
  tags: z.string().optional().nullable(),
  isFeatured: z.boolean().default(false),
});

export const updatePostSchema = createPostSchema.partial();

export type CreatePostInput = z.infer<typeof createPostSchema>;
export type UpdatePostInput = z.infer<typeof updatePostSchema>;
