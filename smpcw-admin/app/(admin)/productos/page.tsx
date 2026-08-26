"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import { getProductosAdmin } from "@/lib/api";
import type { ProductAdminListItem } from "@/lib/api";
import ImagePreview from "@/components/admin/ImagePreview";

export default function ProductosPage() {
  const [productos, setProductos] = useState<ProductAdminListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      try {
        setProductos(await getProductosAdmin());
      } catch (err) {
        setError(err instanceof Error ? err.message : "Error al cargar los productos");
      } finally {
        setLoading(false);
      }
    }

    load();
  }, []);

  const grupos = useMemo(() => {
    const map = new Map<string, { nombre: string; productos: ProductAdminListItem[] }>();
    for (const p of productos) {
      const key = p.category.slug;
      if (!map.has(key)) {
        map.set(key, { nombre: p.category.nombre, productos: [] });
      }
      map.get(key)!.productos.push(p);
    }
    return Array.from(map.values());
  }, [productos]);

  if (loading) {
    return <p className="text-sm text-text-secondary">Cargando...</p>;
  }

  if (error) {
    return <p className="rounded-md bg-error/10 px-4 py-3 text-sm text-error">{error}</p>;
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold text-text">Productos</h1>
        <Link
          href="/productos/nuevo"
          className="inline-flex items-center gap-2 rounded-md bg-accent px-4 py-2 text-sm font-medium text-white"
        >
          <Plus size={16} />
          Nuevo producto
        </Link>
      </div>

      {grupos.map((grupo) => (
        <div key={grupo.nombre} className="rounded-lg border border-border bg-surface p-5">
          <h2 className="mb-4 text-sm font-semibold text-text">{grupo.nombre}</h2>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-border text-text-secondary">
                  <th className="pb-2 pr-4 font-medium">Imagen</th>
                  <th className="pb-2 pr-4 font-medium">Nombre</th>
                  <th className="pb-2 pr-4 font-medium">Slug</th>
                  <th className="pb-2 pr-4 font-medium">Estado</th>
                  <th className="pb-2 pr-4 font-medium">Destacado</th>
                  <th className="pb-2 font-medium">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {grupo.productos.map((p) => (
                  <tr key={p.id} className="border-b border-border last:border-0">
                    <td className="py-2.5 pr-4">
                      <ImagePreview src={p.imagenPrincipal} alt={p.nombre} size={48} />
                    </td>
                    <td className="py-2.5 pr-4 text-text">{p.nombre}</td>
                    <td className="py-2.5 pr-4 text-text-secondary">{p.slug}</td>
                    <td className="py-2.5 pr-4">
                      <span
                        className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                          p.activo ? "bg-success/10 text-success" : "bg-text-secondary/10 text-text-secondary"
                        }`}
                      >
                        {p.activo ? "Activo" : "Inactivo"}
                      </span>
                    </td>
                    <td className="py-2.5 pr-4">
                      {p.destacado && (
                        <span className="rounded-full bg-accent/10 px-2 py-0.5 text-xs font-medium text-accent">
                          Destacado
                        </span>
                      )}
                    </td>
                    <td className="py-2.5">
                      <Link
                        href={`/productos/${p.slug}`}
                        className="text-sm font-medium text-accent hover:underline"
                      >
                        Editar
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </div>
  );
}
