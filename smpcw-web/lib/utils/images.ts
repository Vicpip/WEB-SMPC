/**
 * Resuelve una URL de imagen devuelta por smpcw-api a una ruta usable por
 * next/image. Las imágenes ahora viven en smpcw-api (/uploads/...) o, para
 * rutas legado, en public/IMG/. Ya no se verifica existencia en disco — si
 * la imagen no existe, next/image maneja el error en el cliente.
 */
export function resolveProductImage(url?: string | null): string | null {
  if (!url) return null;
  if (url.startsWith("/uploads/") || url.startsWith("/IMG/")) return url;
  return null;
}

export function resolveProductImages(urls?: (string | null | undefined)[]): string[] {
  if (!urls) return [];
  return urls
    .map((u) => resolveProductImage(u))
    .filter((u): u is string => u !== null);
}
