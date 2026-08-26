export interface AdminUser {
  id: string;
  email: string;
  name: string | null;
  role: "ADMIN" | "EDITOR";
}

export interface Product {
  id: string;
  slug: string;
  nombre: string;
  tagline: string | null;
  imagenPrincipal: string | null;
  category: { slug: string; nombre: string };
  destacado: boolean;
  activo: boolean;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string | null;
  coverImageUrl: string | null;
  status: "DRAFT" | "PUBLISHED";
  publishedAt: string | null;
  author: { name: string | null } | null;
  createdAt: string;
  updatedAt: string;
}

export interface Lead {
  id: string;
  nombre: string;
  empresa: string;
  telefono: string;
  email: string;
  producto: string;
  mensaje: string | null;
  status: "NUEVO" | "CONTACTADO" | "CERRADO";
  source: string | null;
  createdAt: string;
}

export interface Setting {
  key: string;
  value: string;
  label: string | null;
  group: string | null;
}

export interface BlogPostInput {
  title: string;
  slug?: string;
  excerpt?: string;
  contentHtml: string;
  coverImageUrl?: string;
  status?: "DRAFT" | "PUBLISHED";
  metaTitle?: string;
  metaDescription?: string;
  ogImageUrl?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface ApiDataResponse<T> {
  data: T;
}

export interface LoginResponse {
  token: string;
  user: AdminUser;
}

export interface UploadResult {
  uploaded: { url: string; originalName: string; size: number }[];
  skipped: { originalName: string; reason: string }[];
  total: number;
  uploadedCount: number;
  skippedCount: number;
}
