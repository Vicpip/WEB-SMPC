/**
 * Tipos inferidos de la estructura real de data/productos/**\/*.json.
 * Ver CLAUDE.md y data/productos para la fuente de verdad.
 */

export type ProductCategory = "impresoras" | "handhelds" | "rfid" | "scanners";

/** Los bloques de `especificaciones` mezclan strings, listas y objetos anidados por modelo. */
export type EspecificacionValor =
  | string
  | string[]
  | { [key: string]: EspecificacionValor };

export type Especificaciones = Record<string, EspecificacionValor>;

/** Cada categoría de mercado (ej. "retail", "manufactura") mapea a una lista de casos de uso. */
export type MercadosAplicaciones = Record<string, string[]>;

export interface ContactoSMPC {
  telefono: string;
  email: string;
  web: string;
}

export interface ProductVideo {
  url: string;
  titulo?: string;
}

export interface ProductSeries {
  id: string;
  nombre: string;
  modelos: string[];
  categoria: ProductCategory;
  subcategoria: string;
  serie?: string;
  tagline: string;
  descripcion_corta: string;
  descripcion_larga: string;
  caracteristicas_clave: string[];
  especificaciones: Especificaciones;
  mercados_aplicaciones: MercadosAplicaciones;
  imagen_producto?: string | null;
  imagenes_adicionales?: string[];
  video?: string;
  /** @deprecated usar `videos` — se conserva para compatibilidad con datos existentes */
  video_url?: string | null;
  videos?: ProductVideo[];
  nota_imagenes?: string;
  pdf_disponible: boolean;
  pdf_path?: string | null;
  contacto_smpc: ContactoSMPC;

  // Bloques presentes solo en algunos productos (no se renderizan en el catálogo actual).
  opciones_accesorios?: Record<string, unknown>;
  software_print_dna?: Record<string, string>;
  funciones_estandar?: string[];
  mobility_dna?: string[];
  zebra_dna?: string;
  datacapture_dna?: string[];
  iot_connector?: string;
  capacidades_desarrollo?: Record<string, string>;
  rfid_reader_management?: { descripcion: string; caracteristicas: string[] };
  modelos_descripcion?: Record<string, string>;
  accesorios?: Record<string, string> | string;
  sensores_interactivos?: string[];
}
