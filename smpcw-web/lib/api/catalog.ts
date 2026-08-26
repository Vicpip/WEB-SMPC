/**
 * Cliente de smpcw-api para Server Components. Los tipos aquí reflejan la
 * forma real de las respuestas de la API (ver smpcw-api/src/types/api.ts),
 * no los JSONs legados de lib/data/catalog.
 */

const API_URL =
  process.env.API_URL || process.env.NEXT_PUBLIC_API_URL || "http://localhost:3002";

interface ApiEnvelope<T> {
  data: T;
}

export interface Category {
  id: string;
  slug: string;
  nombre: string;
  descripcion: string | null;
  order: number;
  _count?: { productos: number };
}

export interface ProductSummary {
  id: string;
  slug: string;
  nombre: string;
  tagline: string | null;
  imagenPrincipal: string | null;
  category: { slug: string; nombre: string };
  destacado: boolean;
  order: number;
}

export interface ProductImage {
  id: string;
  url: string;
  alt: string | null;
  isMain: boolean;
  order: number;
}

export interface ProductVideo {
  id: string;
  url: string;
  titulo: string | null;
  order: number;
}

export interface ProductDetail extends ProductSummary {
  descripcion: string | null;
  pdfPath: string | null;
  pdfDisponible: boolean;
  videoUrl: string | null;
  especificaciones: Record<string, unknown> | null;
  mercadosAplicaciones: Record<string, string[]> | null;
  atributosExtra: Record<string, unknown> | null;
  images: ProductImage[];
  videos: ProductVideo[];
  createdAt: string;
  updatedAt: string;
}

export interface SettingEntry {
  value: string;
  label: string | null;
}

/** GET /api/settings agrupa por `group` y, dentro de cada grupo, por `key`. */
export type SettingsMap = Record<string, Record<string, SettingEntry>>;

export interface BlogPostSummary {
  id: string;
  slug: string;
  title: string;
  excerpt: string | null;
  coverImageUrl: string | null;
  publishedAt: string | null;
  author: { name: string | null } | null;
}

export interface BlogPostDetail extends BlogPostSummary {
  contentHtml: string;
  metaTitle: string | null;
  metaDescription: string | null;
  ogImageUrl: string | null;
}

async function fetchAPI<T>(endpoint: string, revalidate: number = 600): Promise<T> {
  const res = await fetch(`${API_URL}${endpoint}`, { next: { revalidate } });
  if (!res.ok) {
    throw new Error(`smpcw-api respondió ${res.status} en ${endpoint}`);
  }
  const body: ApiEnvelope<T> = await res.json();
  return body.data;
}

async function fetchAPIOrNull<T>(endpoint: string, revalidate: number = 600): Promise<T | null> {
  const res = await fetch(`${API_URL}${endpoint}`, { next: { revalidate } });
  if (res.status === 404) return null;
  if (!res.ok) {
    throw new Error(`smpcw-api respondió ${res.status} en ${endpoint}`);
  }
  const body: ApiEnvelope<T> = await res.json();
  return body.data;
}

export async function getCategorias(): Promise<Category[]> {
  return fetchAPI<Category[]>("/api/categorias", 600);
}

export async function getProductos(categoria?: string): Promise<ProductSummary[]> {
  const qs = categoria ? `?categoria=${encodeURIComponent(categoria)}` : "";
  return fetchAPI<ProductSummary[]>(`/api/productos${qs}`, 600);
}

export async function getProducto(slug: string): Promise<ProductDetail | null> {
  return fetchAPIOrNull<ProductDetail>(`/api/productos/${encodeURIComponent(slug)}`, 600);
}

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  const categorias = await getCategorias();
  return categorias.find((c) => c.slug === slug) ?? null;
}

export async function getSettings(): Promise<SettingsMap> {
  return fetchAPI<SettingsMap>("/api/settings", 3600);
}

export async function getBlogPosts(): Promise<BlogPostSummary[]> {
  return fetchAPI<BlogPostSummary[]>("/api/blog?limit=20", 600);
}

export async function getBlogPost(slug: string): Promise<BlogPostDetail | null> {
  return fetchAPIOrNull<BlogPostDetail>(`/api/blog/${encodeURIComponent(slug)}`, 600);
}
