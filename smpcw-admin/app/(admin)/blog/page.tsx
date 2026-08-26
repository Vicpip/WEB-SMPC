"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import { getBlogPosts, deleteBlogPost } from "@/lib/api";
import type { BlogPost } from "@/lib/types";
import { getUser } from "@/lib/auth";

export default function BlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const isAdmin = getUser()?.role === "ADMIN";

  useEffect(() => {
    async function load() {
      try {
        const res = await getBlogPosts(true);
        setPosts(res.data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Error al cargar los artículos");
      } finally {
        setLoading(false);
      }
    }

    load();
  }, []);

  async function handleDelete(slug: string) {
    if (!confirm("¿Eliminar este artículo?")) return;
    try {
      await deleteBlogPost(slug);
      setPosts((prev) => prev.filter((p) => p.slug !== slug));
    } catch (err) {
      alert(err instanceof Error ? err.message : "Error al eliminar el artículo");
    }
  }

  if (loading) {
    return <p className="text-sm text-text-secondary">Cargando...</p>;
  }

  if (error) {
    return <p className="rounded-md bg-error/10 px-4 py-3 text-sm text-error">{error}</p>;
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold text-text">Blog</h1>
        <Link
          href="/blog/nuevo"
          className="inline-flex items-center gap-2 rounded-md bg-accent px-4 py-2 text-sm font-medium text-white"
        >
          <Plus size={16} />
          Nuevo artículo
        </Link>
      </div>

      <div className="overflow-x-auto rounded-lg border border-border bg-surface p-5">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-border text-text-secondary">
              <th className="pb-2 pr-4 font-medium">Título</th>
              <th className="pb-2 pr-4 font-medium">Slug</th>
              <th className="pb-2 pr-4 font-medium">Estado</th>
              <th className="pb-2 pr-4 font-medium">Autor</th>
              <th className="pb-2 pr-4 font-medium">Fecha</th>
              <th className="pb-2 font-medium">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {posts.map((p) => (
              <tr key={p.id} className="border-b border-border last:border-0">
                <td className="py-2.5 pr-4 text-text">{p.title}</td>
                <td className="py-2.5 pr-4 text-text-secondary">{p.slug}</td>
                <td className="py-2.5 pr-4">
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                      p.status === "PUBLISHED"
                        ? "bg-success/10 text-success"
                        : "bg-warning/10 text-warning"
                    }`}
                  >
                    {p.status === "PUBLISHED" ? "Publicado" : "Borrador"}
                  </span>
                </td>
                <td className="py-2.5 pr-4 text-text-secondary">{p.author?.name ?? "—"}</td>
                <td className="py-2.5 pr-4 text-text-secondary">
                  {new Date(
                    p.status === "PUBLISHED" && p.publishedAt ? p.publishedAt : p.updatedAt,
                  ).toLocaleDateString("es-MX")}
                </td>
                <td className="py-2.5">
                  <div className="flex items-center gap-3">
                    <Link
                      href={`/blog/${p.slug}`}
                      className="text-sm font-medium text-accent hover:underline"
                    >
                      Editar
                    </Link>
                    {isAdmin && (
                      <button
                        type="button"
                        onClick={() => handleDelete(p.slug)}
                        className="text-sm font-medium text-error hover:underline"
                      >
                        Eliminar
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
            {posts.length === 0 && (
              <tr>
                <td colSpan={6} className="py-6 text-center text-text-secondary">
                  Sin artículos.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
