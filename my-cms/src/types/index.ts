export type Locale = "vi" | "en";

export type UserRole = "ADMIN" | "EDITOR" | "AUTHOR";
export type PostType = "INSIGHT" | "PROJECT";
export type PostStatus = "DRAFT" | "PUBLISHED" | "ARCHIVED";
export type CategoryType = "INSIGHT" | "PROJECT" | "SERVICE";

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  meta?: {
    total?: number;
    page?: number;
    limit?: number;
    totalPages?: number;
  };
}

export interface AuthPayload {
  userId: string;
  email: string;
  name: string;
  role: UserRole;
}

export interface ServiceItem {
  slug: "branding" | "creative" | "media" | "events" | "heritage" | "community";
  code: string;
  nameVi: string;
  nameEn: string;
  taglineVi: string;
  taglineEn: string;
  heroTitleVi: string;
  heroTitleEn: string;
  descriptionVi: string;
  descriptionEn: string;
  deliverablesVi: string;
  deliverablesEn: string;
  approachVi: string[];
  approachEn: string[];
  capabilities: {
    name: string;
    descriptionVi: string;
    descriptionEn: string;
  }[];
  iconName: string;
}
