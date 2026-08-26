export interface ApiResponse<T> {
  data: T;
  total?: number;
}

export interface ApiError {
  error: string;
  [key: string]: unknown;
}

export interface ProductSummary {
  id: string;
  slug: string;
  nombre: string;
  tagline: string | null;
  imagenPrincipal: string | null;
  categoryId: string;
  category: {
    slug: string;
    nombre: string;
  };
  destacado: boolean;
  order: number;
}

export interface ProductDetail {
  id: string;
  slug: string;
  nombre: string;
  tagline: string | null;
  descripcion: string | null;
  imagenPrincipal: string | null;
  pdfPath: string | null;
  pdfDisponible: boolean;
  videoUrl: string | null;
  especificaciones: unknown;
  mercadosAplicaciones: unknown;
  atributosExtra: unknown;
  destacado: boolean;
  activo: boolean;
  category: {
    slug: string;
    nombre: string;
  };
  images: {
    url: string;
    alt: string | null;
    isMain: boolean;
    order: number;
  }[];
  videos: {
    url: string;
    titulo: string | null;
    order: number;
  }[];
  createdAt: Date;
  updatedAt: Date;
}

export interface BlogPostSummary {
  id: string;
  slug: string;
  title: string;
  excerpt: string | null;
  coverImageUrl: string | null;
  publishedAt: Date | null;
  author: {
    name: string | null;
  } | null;
  metaTitle: string | null;
  metaDescription: string | null;
}

export interface BlogPostDetail {
  id: string;
  slug: string;
  title: string;
  excerpt: string | null;
  contentHtml: string;
  coverImageUrl: string | null;
  status: string;
  publishedAt: Date | null;
  author: {
    id: string;
    name: string | null;
  } | null;
  metaTitle: string | null;
  metaDescription: string | null;
  ogImageUrl: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export type BlogPostAdmin = BlogPostDetail;

export interface CategoryWithCount {
  id: string;
  slug: string;
  nombre: string;
  descripcion: string | null;
  order: number;
  _count: {
    productos: number;
  };
}
