import { z } from "zod";

export const updateMediaSchema = z.object({
  altVi: z.string().optional().nullable(),
  altEn: z.string().optional().nullable(),
  folder: z.string().min(1).optional(),
});

export type UpdateMediaInput = z.infer<typeof updateMediaSchema>;
