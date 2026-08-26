"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { getProducto, updateProducto } from "@/lib/api";
import type { ProductDetail } from "@/lib/api";
import FormSection from "@/components/admin/FormSection";
import ToggleSwitch from "@/components/admin/ToggleSwitch";
import SaveButton, { type SaveStatus } from "@/components/admin/SaveButton";
import ImageUploader from "@/components/admin/ImageUploader";

interface FormState {
  nombre: string;
  tagline: string;
  descripcion: string;
  pdfDisponible: boolean;
  pdfPath: string;
  videoUrl: string;
  activo: boolean;
  destacado: boolean;
  order: number;
}

function toFormState(p: ProductDetail): FormState {
  return {
    nombre: p.nombre,
    tagline: p.tagline ?? "",
    descripcion: p.descripcion ?? "",
    pdfDisponible: p.pdfDisponible,
    pdfPath: p.pdfPath ?? "",
    videoUrl: p.videoUrl ?? "",
    activo: p.activo,
    destacado: p.destacado,
    order: p.order,
  };
}

export default function ProductoEditPage() {
  const params = useParams<{ slug: string }>();
  const router = useRouter();
  const slug = params.slug;

  const [producto, setProducto] = useState<ProductDetail | null>(null);
  const [form, setForm] = useState<FormState | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [saveStatus, setSaveStatus] = useState<SaveStatus>("idle");

  useEffect(() => {
    async function load() {
      try {
        const data = await getProducto(slug);
        setProducto(data);
        setForm(toFormState(data));
      } catch (err) {
        setError(err instanceof Error ? err.message : "Error al cargar el producto");
      } finally {
        setLoading(false);
      }
    }

    load();
  }, [slug]);

  function setField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => (prev ? { ...prev, [key]: value } : prev));
  }

  async function handleSave() {
    if (!form) return;
    setSaveStatus("loading");
    try {
      const updated = await updateProducto(slug, {
        nombre: form.nombre,
        tagline: form.tagline || null,
        descripcion: form.descripcion || null,
        pdfDisponible: form.pdfDisponible,
        pdfPath: form.pdfPath || null,
        videoUrl: form.videoUrl || null,
        activo: form.activo,
        destacado: form.destacado,
        order: form.order,
      });
      setProducto(updated);
      setForm(toFormState(updated));
      setSaveStatus("success");
      setTimeout(() => setSaveStatus("idle"), 2000);
    } catch {
      setSaveStatus("error");
      setTimeout(() => setSaveStatus("idle"), 3000);
    }
  }

  if (loading) {
    return <p className="text-sm text-text-secondary">Cargando...</p>;
  }

  if (error || !producto || !form) {
    return (
      <p className="rounded-md bg-error/10 px-4 py-3 text-sm text-error">
        {error ?? "Producto no encontrado"}
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-xl font-semibold text-text">Editar producto</h1>

      <FormSection title="Información básica">
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-text">Nombre</label>
          <input
            type="text"
            value={form.nombre}
            onChange={(e) => setField("nombre", e.target.value)}
            className="rounded-md border border-border bg-bg px-3 py-2 text-sm text-text"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-text">Tagline</label>
          <input
            type="text"
            value={form.tagline}
            onChange={(e) => setField("tagline", e.target.value)}
            className="rounded-md border border-border bg-bg px-3 py-2 text-sm text-text"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-text">Descripción</label>
          <textarea
            rows={6}
            value={form.descripcion}
            onChange={(e) => setField("descripcion", e.target.value)}
            className="rounded-md border border-border bg-bg px-3 py-2 text-sm text-text"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-text">Categoría</label>
            <input
              type="text"
              value={producto.category.nombre}
              disabled
              className="rounded-md border border-border bg-bg px-3 py-2 text-sm text-text-secondary"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-text">Slug</label>
            <input
              type="text"
              value={producto.slug}
              disabled
              className="rounded-md border border-border bg-bg px-3 py-2 text-sm text-text-secondary"
            />
          </div>
        </div>
      </FormSection>

      <FormSection title="Estado y visibilidad">
        <ToggleSwitch checked={form.activo} onChange={(v) => setField("activo", v)} label="Activo" />
        <ToggleSwitch
          checked={form.destacado}
          onChange={(v) => setField("destacado", v)}
          label="Destacado"
        />
        <div className="flex flex-col gap-1 sm:w-40">
          <label className="text-sm font-medium text-text">Orden</label>
          <input
            type="number"
            value={form.order}
            onChange={(e) => setField("order", Number(e.target.value))}
            className="rounded-md border border-border bg-bg px-3 py-2 text-sm text-text"
          />
        </div>
      </FormSection>

      <FormSection title="Archivos">
        <ToggleSwitch
          checked={form.pdfDisponible}
          onChange={(v) => setField("pdfDisponible", v)}
          label="PDF disponible"
        />

        {form.pdfDisponible && (
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-text">Ruta del PDF</label>
            <input
              type="text"
              value={form.pdfPath}
              onChange={(e) => setField("pdfPath", e.target.value)}
              className="rounded-md border border-border bg-bg px-3 py-2 text-sm text-text"
            />
          </div>
        )}

        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-text">Video URL</label>
          <input
            type="text"
            value={form.videoUrl}
            onChange={(e) => setField("videoUrl", e.target.value)}
            className="rounded-md border border-border bg-bg px-3 py-2 text-sm text-text"
          />
        </div>
      </FormSection>

      <FormSection title="Imágenes">
        <ImageUploader
          key={slug}
          productSlug={slug}
          currentImages={producto.images}
          mainImage={producto.imagenPrincipal}
          onUploadComplete={() => {}}
        />
      </FormSection>

      <div className="flex items-center gap-3">
        <SaveButton status={saveStatus} onClick={handleSave} />
        <button
          type="button"
          onClick={() => router.push("/productos")}
          className="rounded-md border border-border px-4 py-2 text-sm font-medium text-text hover:bg-surface"
        >
          Cancelar
        </button>
      </div>
    </div>
  );
}
