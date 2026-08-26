"use client";

import { useRef, useState } from "react";
import { AlertTriangle, Loader2, Trash2, UploadCloud, X } from "lucide-react";
import { addProductImage, deleteProductImage, setMainImage, uploadProductImages } from "@/lib/api";
import type { ProductImageItem } from "@/lib/api";
import { getUser } from "@/lib/auth";
import ImagePreview from "./ImagePreview";

const ACCEPTED_TYPES = ["image/jpeg", "image/png", "image/webp"];

interface PendingFile {
  file: File;
  previewUrl: string;
}

interface ImageUploaderProps {
  productSlug: string;
  currentImages: ProductImageItem[];
  mainImage: string | null;
  onUploadComplete: (urls: string[]) => void;
}

export default function ImageUploader({
  productSlug,
  currentImages,
  mainImage,
  onUploadComplete,
}: ImageUploaderProps) {
  const [images, setImages] = useState<ProductImageItem[]>(currentImages);
  const [mainUrl, setMainUrl] = useState<string | null>(mainImage);
  const [pending, setPending] = useState<PendingFile[]>([]);
  const [dragActive, setDragActive] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState<{ done: number; total: number } | null>(null);
  const [skipped, setSkipped] = useState<{ originalName: string; reason: string }[]>([]);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const isAdmin = getUser()?.role === "ADMIN";

  function addFiles(fileList: FileList | File[]) {
    const files = Array.from(fileList).filter((f) => ACCEPTED_TYPES.includes(f.type));
    if (files.length === 0) return;
    const next = files.map((file) => ({ file, previewUrl: URL.createObjectURL(file) }));
    setPending((prev) => [...prev, ...next]);
  }

  function removePending(index: number) {
    setPending((prev) => {
      const target = prev[index];
      if (target) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((_, i) => i !== index);
    });
  }

  async function handleUpload() {
    if (pending.length === 0) return;
    setUploading(true);
    setError(null);
    setSkipped([]);
    try {
      const result = await uploadProductImages(pending.map((p) => p.file));
      setSkipped(result.skipped);

      const createdUrls: string[] = [];
      setProgress({ done: 0, total: result.uploaded.length });
      for (let i = 0; i < result.uploaded.length; i++) {
        const item = result.uploaded[i];
        const created = await addProductImage(productSlug, { url: item.url });
        setImages((prev) => [...prev, created]);
        createdUrls.push(item.url);
        setProgress({ done: i + 1, total: result.uploaded.length });
      }

      pending.forEach((p) => URL.revokeObjectURL(p.previewUrl));
      setPending([]);
      onUploadComplete(createdUrls);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error al subir las imágenes");
    } finally {
      setUploading(false);
      setProgress(null);
    }
  }

  async function handleSetMain(url: string) {
    try {
      await setMainImage(productSlug, url);
      setMainUrl(url);
    } catch (err) {
      alert(err instanceof Error ? err.message : "Error al actualizar la imagen principal");
    }
  }

  async function handleDelete(imageId: string) {
    if (!confirm("¿Eliminar esta imagen?")) return;
    try {
      await deleteProductImage(productSlug, imageId);
      setImages((prev) => prev.filter((img) => img.id !== imageId));
    } catch (err) {
      alert(err instanceof Error ? err.message : "Error al eliminar la imagen");
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragActive(true);
        }}
        onDragLeave={() => setDragActive(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragActive(false);
          if (e.dataTransfer.files) addFiles(e.dataTransfer.files);
        }}
        onClick={() => inputRef.current?.click()}
        className={`flex cursor-pointer flex-col items-center justify-center gap-2 rounded-md border-2 border-dashed p-8 text-center transition-colors ${
          dragActive ? "border-accent bg-accent/5" : "border-border"
        }`}
      >
        <UploadCloud size={28} className="text-text-secondary" />
        <p className="text-sm text-text-secondary">
          Arrastra imágenes aquí o haz clic para seleccionar
        </p>
        <input
          ref={inputRef}
          type="file"
          multiple
          accept={ACCEPTED_TYPES.join(",")}
          className="hidden"
          onChange={(e) => {
            if (e.target.files) addFiles(e.target.files);
            e.target.value = "";
          }}
        />
      </div>

      {pending.length > 0 && (
        <div className="flex flex-col gap-3">
          <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6">
            {pending.map((p, i) => (
              <div key={p.previewUrl} className="relative">
                <div className="aspect-square overflow-hidden rounded-md border border-border">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.previewUrl}
                    alt={p.file.name}
                    className="h-full w-full object-cover"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => removePending(i)}
                  className="absolute -top-2 -right-2 rounded-full bg-error p-1 text-white"
                  aria-label="Quitar imagen"
                >
                  <X size={12} />
                </button>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={handleUpload}
            disabled={uploading}
            className="inline-flex w-fit items-center gap-2 rounded-md bg-accent px-4 py-2 text-sm font-medium text-white disabled:cursor-not-allowed disabled:opacity-70"
          >
            {uploading && <Loader2 size={16} className="animate-spin" />}
            {progress
              ? `Guardando ${progress.done} de ${progress.total}...`
              : uploading
                ? "Subiendo..."
                : `Subir ${pending.length} imagen${pending.length === 1 ? "" : "es"}`}
          </button>
        </div>
      )}

      {error && <p className="rounded-md bg-error/10 px-4 py-3 text-sm text-error">{error}</p>}

      {skipped.length > 0 && (
        <div className="flex items-start gap-2 rounded-md bg-warning/10 px-4 py-3 text-sm text-warning">
          <AlertTriangle size={16} className="mt-0.5 shrink-0" />
          <div>
            <p className="font-medium">Algunos archivos fueron omitidos:</p>
            <ul className="mt-1 list-disc pl-4">
              {skipped.map((s, i) => (
                <li key={i}>
                  {s.originalName} — {s.reason}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      <div className="flex flex-col gap-3">
        {images.length === 0 && (
          <p className="text-sm text-text-secondary">Sin imágenes subidas.</p>
        )}
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6">
          {images.map((img) => (
            <div key={img.id} className="flex flex-col gap-1">
              <div className="relative">
                <ImagePreview src={img.url} alt={img.alt ?? ""} size={96} />
                {img.url === mainUrl && (
                  <span className="absolute top-1 left-1 rounded bg-accent px-1.5 py-0.5 text-[10px] font-medium text-white">
                    Principal
                  </span>
                )}
                {isAdmin && (
                  <button
                    type="button"
                    onClick={() => handleDelete(img.id)}
                    className="absolute top-1 right-1 rounded-full bg-error p-1 text-white"
                    aria-label="Eliminar imagen"
                  >
                    <Trash2 size={12} />
                  </button>
                )}
              </div>
              {img.url !== mainUrl && (
                <button
                  type="button"
                  onClick={() => handleSetMain(img.url)}
                  className="rounded-md border border-border px-2 py-1 text-xs font-medium text-text hover:bg-bg"
                >
                  Hacer principal
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
