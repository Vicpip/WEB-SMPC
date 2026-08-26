import type { ProductCategory, ProductSeries, ProductVideo } from "@/lib/types/catalog";
import impresoras from "./impresoras";
import handhelds from "./handhelds";
import rfid from "./rfid";
import scanners from "./scanners";

export { impresoras, handhelds, rfid, scanners };

const byCategory: Record<ProductCategory, ProductSeries[]> = {
  impresoras,
  handhelds,
  rfid,
  scanners,
};

export const CATEGORY_LABELS: Record<ProductCategory, string> = {
  impresoras: "Impresoras",
  handhelds: "Handhelds",
  rfid: "RFID",
  scanners: "Scanners",
};

export const CATEGORY_DESCRIPTIONS: Record<ProductCategory, string> = {
  impresoras: "Industriales, de escritorio y móviles",
  handhelds: "Computadoras móviles robustas",
  rfid: "Lectores y sistemas RFID",
  scanners: "Escáneres de código de barras",
};

export function getAllSeries(): ProductSeries[] {
  return [...impresoras, ...handhelds, ...rfid, ...scanners];
}

export function getSeriesByCategory(categoria: ProductCategory): ProductSeries[] {
  return byCategory[categoria] ?? [];
}

export function getSeriesById(id: string): ProductSeries | undefined {
  return getAllSeries().find((serie) => serie.id === id);
}

/** Normaliza `videos` (nuevo) y `video_url` (legado) a una sola lista. */
export function getProductVideos(producto: ProductSeries): ProductVideo[] {
  if (producto.videos && producto.videos.length > 0) return producto.videos;
  if (producto.video_url) return [{ url: producto.video_url, titulo: producto.nombre }];
  return [];
}
