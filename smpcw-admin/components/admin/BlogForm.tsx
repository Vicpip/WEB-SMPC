"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, Columns2, Eye, Loader2, Pencil, X } from "lucide-react";
import { createBlogPost, updateBlogPost } from "@/lib/api";
import type { BlogPostDetail } from "@/lib/api";
import FormSection from "./FormSection";
import ImagePreview from "./ImagePreview";
import RichTextEditor from "./RichTextEditor";
import BlogPreview from "./BlogPreview";

const EDITOR_MODE_STORAGE_KEY = "smpcw_editor_mode";
type EditorMode = "edit" | "preview" | "split";

function readStoredEditorMode(): EditorMode {
  const stored = localStorage.getItem(EDITOR_MODE_STORAGE_KEY);
  return stored === "edit" || stored === "preview" || stored === "split" ? stored : "edit";
}

interface BlogFormProps {
  initialPost?: BlogPostDetail;
}

interface FormState {
  title: string;
  slug: string;
  excerpt: string;
  contentHtml: string;
  coverImageUrl: string;
  metaTitle: string;
  metaDescription: string;
  ogImageUrl: string;
}

type SaveState = "idle" | "loading" | "success" | "error";
type PostStatus = "DRAFT" | "PUBLISHED";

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

function toFormState(p?: BlogPostDetail): FormState {
  return {
    title: p?.title ?? "",
    slug: p?.slug ?? "",
    excerpt: p?.excerpt ?? "",
    contentHtml: p?.contentHtml ?? "",
    coverImageUrl: p?.coverImageUrl ?? "",
    metaTitle: p?.metaTitle ?? "",
    metaDescription: p?.metaDescription ?? "",
    ogImageUrl: p?.ogImageUrl ?? "",
  };
}

export default function BlogForm({ initialPost }: BlogFormProps) {
  const router = useRouter();
  const isNew = !initialPost;

  const [form, setForm] = useState<FormState>(() => toFormState(initialPost));
  const [slugTouched, setSlugTouched] = useState(!isNew);
  const [currentStatus, setCurrentStatus] = useState<PostStatus>(
    initialPost?.status === "PUBLISHED" ? "PUBLISHED" : "DRAFT",
  );
  const [savingStatus, setSavingStatus] = useState<PostStatus | null>(null);
  const [saveState, setSaveState] = useState<SaveState>("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [editorMode, setEditorMode] = useState<EditorMode>(readStoredEditorMode);

  function changeEditorMode(mode: EditorMode) {
    setEditorMode(mode);
    localStorage.setItem(EDITOR_MODE_STORAGE_KEY, mode);
  }

  function setField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function handleTitleChange(value: string) {
    setField("title", value);
    if (!slugTouched) {
      setField("slug", slugify(value));
    }
  }

  async function handleSave(status: PostStatus) {
    if (!form.title.trim() || !form.contentHtml.trim()) {
      setErrorMsg("Título y contenido son requeridos");
      setSaveState("error");
      return;
    }

    setErrorMsg(null);
    setSavingStatus(status);
    setSaveState("loading");

    const payload = {
      title: form.title.trim(),
      slug: form.slug.trim() || undefined,
      excerpt: form.excerpt.trim() || undefined,
      contentHtml: form.contentHtml,
      coverImageUrl: form.coverImageUrl.trim() || undefined,
      status,
      metaTitle: form.metaTitle.trim() || undefined,
      metaDescription: form.metaDescription.trim() || undefined,
      ogImageUrl: form.ogImageUrl.trim() || undefined,
    };

    try {
      if (isNew) {
        const created = await createBlogPost(payload);
        router.push(`/blog/${created.slug}`);
        return;
      }

      const updated = await updateBlogPost(initialPost!.slug, payload);
      setCurrentStatus(updated.status);
      setSaveState("success");
      setSavingStatus(null);
      setTimeout(() => setSaveState("idle"), 2500);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Error al guardar el artículo");
      setSaveState("error");
      setSavingStatus(null);
      setTimeout(() => setSaveState("idle"), 3000);
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <FormSection title="Contenido">
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-text">Título</label>
          <input
            type="text"
            value={form.title}
            onChange={(e) => handleTitleChange(e.target.value)}
            className="rounded-md border border-border bg-bg px-3 py-2 text-sm text-text"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-text">Slug</label>
          <input
            type="text"
            value={form.slug}
            disabled={!isNew}
            onChange={(e) => {
              setSlugTouched(true);
              setField("slug", e.target.value);
            }}
            className="rounded-md border border-border bg-bg px-3 py-2 text-sm text-text disabled:text-text-secondary"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-text">Extracto</label>
          <textarea
            rows={3}
            value={form.excerpt}
            onChange={(e) => setField("excerpt", e.target.value)}
            className="rounded-md border border-border bg-bg px-3 py-2 text-sm text-text"
          />
        </div>

        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-text">Contenido</label>
            <div className="flex gap-0.5 rounded-md border border-border p-0.5">
              <button
                type="button"
                onClick={() => changeEditorMode("edit")}
                title="Editar"
                aria-label="Editar"
                className={`flex items-center gap-1.5 rounded px-2 py-1 text-xs font-medium transition-colors ${
                  editorMode === "edit" ? "bg-accent text-white" : "text-text-secondary hover:bg-bg"
                }`}
              >
                <Pencil size={14} />
                Editar
              </button>
              <button
                type="button"
                onClick={() => changeEditorMode("preview")}
                title="Vista previa"
                aria-label="Vista previa"
                className={`flex items-center gap-1.5 rounded px-2 py-1 text-xs font-medium transition-colors ${
                  editorMode === "preview" ? "bg-accent text-white" : "text-text-secondary hover:bg-bg"
                }`}
              >
                <Eye size={14} />
                Vista previa
              </button>
              <button
                type="button"
                onClick={() => changeEditorMode("split")}
                title="Dividido"
                aria-label="Dividido"
                className={`flex items-center gap-1.5 rounded px-2 py-1 text-xs font-medium transition-colors ${
                  editorMode === "split" ? "bg-accent text-white" : "text-text-secondary hover:bg-bg"
                }`}
              >
                <Columns2 size={14} />
                Dividido
              </button>
            </div>
          </div>

          {editorMode === "edit" && (
            <RichTextEditor content={form.contentHtml} onChange={(html) => setField("contentHtml", html)} />
          )}
          {editorMode === "preview" && <BlogPreview html={form.contentHtml} />}
          {editorMode === "split" && (
            <div className="flex gap-4">
              <div className="flex-1">
                <RichTextEditor content={form.contentHtml} onChange={(html) => setField("contentHtml", html)} />
              </div>
              <div className="flex-1">
                <BlogPreview html={form.contentHtml} />
              </div>
            </div>
          )}
        </div>
      </FormSection>

      <FormSection title="Imagen y SEO">
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-text">URL imagen de portada</label>
          <input
            type="text"
            value={form.coverImageUrl}
            onChange={(e) => setField("coverImageUrl", e.target.value)}
            className="rounded-md border border-border bg-bg px-3 py-2 text-sm text-text"
          />
          {form.coverImageUrl && (
            <div className="mt-2">
              <ImagePreview src={form.coverImageUrl} size={96} />
            </div>
          )}
        </div>

        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-text">Meta título</label>
            <span className="text-xs text-text-secondary">{form.metaTitle.length}/60</span>
          </div>
          <input
            type="text"
            maxLength={60}
            value={form.metaTitle}
            onChange={(e) => setField("metaTitle", e.target.value)}
            className="rounded-md border border-border bg-bg px-3 py-2 text-sm text-text"
          />
        </div>

        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-text">Meta descripción</label>
            <span className="text-xs text-text-secondary">{form.metaDescription.length}/160</span>
          </div>
          <textarea
            rows={2}
            maxLength={160}
            value={form.metaDescription}
            onChange={(e) => setField("metaDescription", e.target.value)}
            className="rounded-md border border-border bg-bg px-3 py-2 text-sm text-text"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-text">URL imagen OG</label>
          <input
            type="text"
            value={form.ogImageUrl}
            onChange={(e) => setField("ogImageUrl", e.target.value)}
            className="rounded-md border border-border bg-bg px-3 py-2 text-sm text-text"
          />
        </div>
      </FormSection>

      <FormSection title="Publicación">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => handleSave("DRAFT")}
            disabled={saveState === "loading"}
            className={`inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-70 ${
              currentStatus === "DRAFT"
                ? "border-2 border-warning bg-warning/10 text-warning"
                : "border border-border text-text hover:bg-bg"
            }`}
          >
            {savingStatus === "DRAFT" && saveState === "loading" && (
              <Loader2 size={16} className="animate-spin" />
            )}
            Guardar como borrador
          </button>

          <button
            type="button"
            onClick={() => handleSave("PUBLISHED")}
            disabled={saveState === "loading"}
            className={`inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-70 ${
              currentStatus === "PUBLISHED"
                ? "border-2 border-success bg-success/10 text-success"
                : "border border-border text-text hover:bg-bg"
            }`}
          >
            {savingStatus === "PUBLISHED" && saveState === "loading" && (
              <Loader2 size={16} className="animate-spin" />
            )}
            Publicar
          </button>

          {saveState === "success" && (
            <span className="inline-flex items-center gap-1 text-sm font-medium text-success">
              <Check size={16} /> Guardado
            </span>
          )}
          {saveState === "error" && errorMsg && (
            <span className="inline-flex items-center gap-1 text-sm font-medium text-error">
              <X size={16} /> {errorMsg}
            </span>
          )}
        </div>
      </FormSection>
    </div>
  );
}
