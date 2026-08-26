"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { getBlogPostAdmin } from "@/lib/api";
import type { BlogPostDetail } from "@/lib/api";
import BlogForm from "@/components/admin/BlogForm";

export default function EditarBlogPostPage() {
  const params = useParams<{ slug: string }>();
  const slug = params.slug;

  const [post, setPost] = useState<BlogPostDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      try {
        setPost(await getBlogPostAdmin(slug));
      } catch (err) {
        setError(err instanceof Error ? err.message : "Error al cargar el artículo");
      } finally {
        setLoading(false);
      }
    }

    load();
  }, [slug]);

  if (loading) {
    return <p className="text-sm text-text-secondary">Cargando...</p>;
  }

  if (error || !post) {
    return (
      <p className="rounded-md bg-error/10 px-4 py-3 text-sm text-error">
        {error ?? "Artículo no encontrado"}
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-xl font-semibold text-text">Editar artículo</h1>
      <BlogForm initialPost={post} />
    </div>
  );
}
