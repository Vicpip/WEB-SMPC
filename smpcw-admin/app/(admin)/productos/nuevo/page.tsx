"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { createProducto, getCategorias } from "@/lib/api";
import type { CategoriaConteo } from "@/lib/api";
import FormSection from "@/components/admin/FormSection";
import ToggleSwitch from "@/components/admin/ToggleSwitch";

function slugify(text: string): string {
  const withoutAccents = Array.from(text.normalize("NFD"))
    .filter((ch) => ch.codePointAt(0)! < 0x0300 || ch.codePointAt(0)! > 0x036f)
    .join("");

  return withoutAccents
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export default function NuevoProductoPage() {
  const router = useRouter();

  const [categorias, setCategorias] = useState<CategoriaConteo[]>([]);
  const [loadingCategorias, setLoadingCategorias] = useState(true);

  const [nombre, setNombre] = useState("");
  const [slug, setSlug] = useState("");
  const [slugTouched, setSlugTouched] = useState(false);
  const [categoryId, setCategoryId] = useState("");
  const [tagline, setTagline] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [activo, setActivo] = useState(true);
  const [destacado, setDestacado] = useState(false);

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      try {
        const data = await getCategorias();
        setCategorias(data);
        setCategoryId((prev) => prev || data[0]?.id || "");
      } catch (err) {
        setError(err instanceof Error ? err.message : "Error al cargar las categorías");
      } finally {
        setLoadingCategorias(false);
      }
    }

    load();
  }, []);

  function handleNombreChange(value: string) {
    setNombre(value);
    if (!slugTouched) {
      setSlug(slugify(value));
    }
  }

  async function handleSubmit() {
    if (!nombre.trim() || !slug.trim() || !categoryId) {
      setError("Nombre, slug y categoría son requeridos");
      return;
    }

    setError(null);
    setSaving(true);

    try {
      const producto = await createProducto({
        slug: slug.trim(),
        categoryId,
        nombre: nombre.trim(),
        tagline: tagline.trim() || undefined,
        descripcion: descripcion.trim() || undefined,
        activo,
        destacado,
      });
      router.push(`/productos/${producto.slug}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error al crear el producto");
      setSaving(false);
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-xl font-semibold text-text">Nuevo producto</h1>

      <FormSection title="Información básica">
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-text">Nombre</label>
          <input
            type="text"
            value={nombre}
            onChange={(e) => handleNombreChange(e.target.value)}
            className="rounded-md border border-border bg-bg px-3 py-2 text-sm text-text"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-text">Slug</label>
            <input
              type="text"
              value={slug}
              onChange={(e) => {
                setSlugTouched(true);
                setSlug(e.target.value);
              }}
              className="rounded-md border border-border bg-bg px-3 py-2 text-sm text-text"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-text">Categoría</label>
            <select
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              disabled={loadingCategorias}
              className="rounded-md border border-border bg-bg px-3 py-2 text-sm text-text"
            >
              {categorias.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.nombre}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-text">Tagline</label>
          <input
            type="text"
            value={tagline}
            onChange={(e) => setTagline(e.target.value)}
            className="rounded-md border border-border bg-bg px-3 py-2 text-sm text-text"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-text">Descripción</label>
          <textarea
            rows={6}
            value={descripcion}
            onChange={(e) => setDescripcion(e.target.value)}
            className="rounded-md border border-border bg-bg px-3 py-2 text-sm text-text"
          />
        </div>
      </FormSection>

      <FormSection title="Estado y visibilidad">
        <ToggleSwitch checked={activo} onChange={setActivo} label="Activo" />
        <ToggleSwitch checked={destacado} onChange={setDestacado} label="Destacado" />
      </FormSection>

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={handleSubmit}
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-md bg-accent px-4 py-2 text-sm font-medium text-white disabled:cursor-not-allowed disabled:opacity-70"
        >
          {saving && <Loader2 size={16} className="animate-spin" />}
          Crear producto
        </button>
        <button
          type="button"
          onClick={() => router.push("/productos")}
          className="rounded-md border border-border px-4 py-2 text-sm font-medium text-text hover:bg-surface"
        >
          Cancelar
        </button>
        {error && <span className="text-sm font-medium text-error">{error}</span>}
      </div>
    </div>
  );
}
