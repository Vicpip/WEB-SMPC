import { clearSession, getToken } from "./auth";
import type {
  AdminUser,
  BlogPost,
  BlogPostInput,
  Lead,
  LoginResponse,
  PaginatedResponse,
  Product,
  Setting,
  UploadResult,
} from "./types";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3002";

async function apiFetch<T>(
  endpoint: string,
  options: RequestInit & { auth?: boolean } = {},
): Promise<T> {
  const { auth, headers, ...rest } = options;

  const finalHeaders: Record<string, string> = {
    "Content-Type": "application/json",
    ...(headers as Record<string, string> | undefined),
  };

  if (auth) {
    const token = getToken();
    if (token) finalHeaders.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(`${API_URL}${endpoint}`, { ...rest, headers: finalHeaders });

  if (res.status === 401) {
    clearSession();
    if (typeof window !== "undefined") {
      // Hard redirect: this runs outside the component tree (no router access)
      // and a full reload is desirable to clear any stale in-memory state.
      // eslint-disable-next-line @next/next/no-location-assign-relative-destination
      window.location.href = "/login";
    }
    throw new Error("No autorizado");
  }

  const body = await res.json().catch(() => null);

  if (!res.ok) {
    const message =
      body && typeof body === "object" && "error" in body
        ? String((body as { error: unknown }).error)
        : "Error en la solicitud";
    throw new Error(message);
  }

  return body as T;
}

async function apiFetchForm<T>(endpoint: string, formData: FormData): Promise<T> {
  const headers: Record<string, string> = {};
  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`${API_URL}${endpoint}`, {
    method: "POST",
    headers,
    body: formData,
  });

  if (res.status === 401) {
    clearSession();
    if (typeof window !== "undefined") {
      // eslint-disable-next-line @next/next/no-location-assign-relative-destination
      window.location.href = "/login";
    }
    throw new Error("No autorizado");
  }

  const body = await res.json().catch(() => null);

  if (!res.ok) {
    const message =
      body && typeof body === "object" && "error" in body
        ? String((body as { error: unknown }).error)
        : "Error en la solicitud";
    throw new Error(message);
  }

  return body as T;
}

export interface CategoriaConteo {
  id: string;
  slug: string;
  nombre: string;
  descripcion: string | null;
  order: number;
  count: number;
}

export interface ProductImageItem {
  id: string;
  url: string;
  alt: string | null;
  isMain: boolean;
  order: number;
}

export interface ProductDetail extends Product {
  descripcion: string | null;
  pdfPath: string | null;
  pdfDisponible: boolean;
  videoUrl: string | null;
  order: number;
  especificaciones: unknown;
  mercadosAplicaciones: unknown;
  atributosExtra: unknown;
  images: ProductImageItem[];
  videos: { url: string; titulo: string | null; order: number }[];
  createdAt: string;
  updatedAt: string;
}

export interface ProductAdminListItem {
  id: string;
  slug: string;
  nombre: string;
  imagenPrincipal: string | null;
  category: { slug: string; nombre: string };
  destacado: boolean;
  activo: boolean;
  order: number;
  _count: { images: number; videos: number };
}

export interface ProductUpdateInput {
  nombre?: string;
  tagline?: string | null;
  descripcion?: string | null;
  imagenPrincipal?: string | null;
  pdfPath?: string | null;
  pdfDisponible?: boolean;
  videoUrl?: string | null;
  destacado?: boolean;
  activo?: boolean;
  order?: number;
}

export interface ProductCreateInput {
  slug: string;
  categoryId: string;
  nombre: string;
  tagline?: string;
  descripcion?: string;
  destacado?: boolean;
  activo?: boolean;
}

export interface ProductImageInput {
  url?: string;
  alt?: string | null;
  isMain?: boolean;
}

export interface ProductImageUpdateInput {
  order?: number;
  alt?: string | null;
  isMain?: boolean;
}

export interface BlogPostDetail extends BlogPost {
  contentHtml: string;
  metaTitle: string | null;
  metaDescription: string | null;
  ogImageUrl: string | null;
}

export interface SettingValueLabel {
  value: string;
  label: string | null;
}

export interface AdminUserListItem {
  id: string;
  email: string;
  name: string | null;
  role: "ADMIN" | "EDITOR";
  createdAt: string;
}

export interface AdminUserCreateInput {
  email: string;
  password: string;
  name: string;
  role: "ADMIN" | "EDITOR";
}

export async function getProductos(categoria?: string): Promise<Product[]> {
  const qs = categoria ? `?categoria=${encodeURIComponent(categoria)}` : "";
  const res = await apiFetch<{ data: Omit<Product, "activo">[]; total: number }>(
    `/api/productos${qs}`,
    { auth: true },
  );
  return res.data.map((p) => ({ ...p, activo: true }));
}

export async function getProducto(slug: string): Promise<ProductDetail> {
  const res = await apiFetch<{ data: ProductDetail }>(`/api/productos/${slug}`, { auth: true });
  return res.data;
}

export async function getProductosAdmin(): Promise<ProductAdminListItem[]> {
  const res = await apiFetch<{ data: ProductAdminListItem[]; total: number }>(
    "/api/admin/productos",
    { auth: true },
  );
  return res.data;
}

export async function createProducto(data: ProductCreateInput): Promise<ProductDetail> {
  const res = await apiFetch<{ data: ProductDetail }>("/api/admin/productos", {
    method: "POST",
    auth: true,
    body: JSON.stringify(data),
  });
  return res.data;
}

export async function updateProducto(
  slug: string,
  data: ProductUpdateInput,
): Promise<ProductDetail> {
  const res = await apiFetch<{ data: ProductDetail }>(`/api/admin/productos/${slug}`, {
    method: "PATCH",
    auth: true,
    body: JSON.stringify(data),
  });
  return res.data;
}

export async function addProductImage(
  slug: string,
  data: ProductImageInput,
): Promise<ProductImageItem> {
  const res = await apiFetch<{ data: ProductImageItem }>(`/api/admin/productos/${slug}/images`, {
    method: "POST",
    auth: true,
    body: JSON.stringify(data),
  });
  return res.data;
}

export async function updateProductImage(
  slug: string,
  imageId: string,
  data: ProductImageUpdateInput,
): Promise<ProductImageItem> {
  const res = await apiFetch<{ data: ProductImageItem }>(
    `/api/admin/productos/${slug}/images/${imageId}`,
    { method: "PATCH", auth: true, body: JSON.stringify(data) },
  );
  return res.data;
}

export async function deleteProductImage(
  slug: string,
  imageId: string,
): Promise<{ success: boolean }> {
  return apiFetch(`/api/admin/productos/${slug}/images/${imageId}`, {
    method: "DELETE",
    auth: true,
  });
}

export async function uploadProductImages(files: File[]): Promise<UploadResult> {
  const formData = new FormData();
  files.forEach((file) => formData.append("files", file));
  return apiFetchForm<UploadResult>("/api/admin/uploads/productos", formData);
}

export async function setMainImage(
  slug: string,
  url: string,
): Promise<{ slug: string; imagenPrincipal: string | null }> {
  const res = await apiFetch<{ data: { slug: string; imagenPrincipal: string | null } }>(
    `/api/admin/uploads/productos/${slug}/set-main`,
    { method: "POST", auth: true, body: JSON.stringify({ url }) },
  );
  return res.data;
}

export async function getCategorias(): Promise<CategoriaConteo[]> {
  const res = await apiFetch<{
    data: Array<{
      id: string;
      slug: string;
      nombre: string;
      descripcion: string | null;
      order: number;
      _count: { productos: number };
    }>;
  }>("/api/categorias", { auth: true });
  return res.data.map((c) => ({
    id: c.id,
    slug: c.slug,
    nombre: c.nombre,
    descripcion: c.descripcion,
    order: c.order,
    count: c._count.productos,
  }));
}

export async function getSettings(): Promise<Record<string, Record<string, SettingValueLabel>>> {
  const res = await apiFetch<{ data: Record<string, Record<string, SettingValueLabel>> }>(
    "/api/settings",
    { auth: true },
  );
  return res.data;
}

export async function updateSetting(key: string, value: string): Promise<Setting> {
  const res = await apiFetch<{ data: Setting }>(`/api/settings/${encodeURIComponent(key)}`, {
    method: "PATCH",
    auth: true,
    body: JSON.stringify({ value }),
  });
  return res.data;
}

export async function getLeads(): Promise<Lead[]> {
  const res = await apiFetch<{ data: Lead[]; total: number }>("/api/leads", { auth: true });
  return res.data;
}

export async function updateLeadStatus(id: string, status: Lead["status"]): Promise<Lead> {
  const res = await apiFetch<{ data: Lead }>(`/api/leads/${id}/status`, {
    method: "PATCH",
    auth: true,
    body: JSON.stringify({ status }),
  });
  return res.data;
}

export async function getBlogPosts(admin = false): Promise<PaginatedResponse<BlogPost>> {
  const endpoint = admin ? "/api/blog/admin/posts" : "/api/blog";
  return apiFetch<PaginatedResponse<BlogPost>>(endpoint, { auth: admin });
}

export async function getBlogPost(slug: string): Promise<BlogPostDetail> {
  const res = await apiFetch<{ data: BlogPostDetail }>(`/api/blog/${slug}`, { auth: true });
  return res.data;
}

export async function getBlogPostAdmin(slug: string): Promise<BlogPostDetail> {
  const res = await apiFetch<{ data: BlogPostDetail }>(`/api/blog/admin/${slug}`, { auth: true });
  return res.data;
}

export async function createBlogPost(data: BlogPostInput): Promise<BlogPost> {
  const res = await apiFetch<{ data: BlogPost }>("/api/blog", {
    method: "POST",
    auth: true,
    body: JSON.stringify(data),
  });
  return res.data;
}

export async function updateBlogPost(
  slug: string,
  data: Partial<BlogPostInput>,
): Promise<BlogPost> {
  const res = await apiFetch<{ data: BlogPost }>(`/api/blog/${slug}`, {
    method: "PATCH",
    auth: true,
    body: JSON.stringify(data),
  });
  return res.data;
}

export async function deleteBlogPost(slug: string): Promise<{ success: boolean; message: string }> {
  return apiFetch(`/api/blog/${slug}`, { method: "DELETE", auth: true });
}

export async function login(email: string, password: string): Promise<LoginResponse> {
  return apiFetch<LoginResponse>("/api/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
}

export async function getMe(): Promise<AdminUser> {
  const res = await apiFetch<{ data: AdminUser }>("/api/auth/me", { auth: true });
  return res.data;
}

export async function getAdminUsers(): Promise<AdminUserListItem[]> {
  const res = await apiFetch<{ data: AdminUserListItem[] }>("/api/admin/users", { auth: true });
  return res.data;
}

export async function createAdminUser(data: AdminUserCreateInput): Promise<AdminUserListItem> {
  const res = await apiFetch<{ data: AdminUserListItem }>("/api/admin/users", {
    method: "POST",
    auth: true,
    body: JSON.stringify(data),
  });
  return res.data;
}
