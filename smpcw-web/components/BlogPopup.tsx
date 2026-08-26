"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FileText, X } from "lucide-react";

const STORAGE_KEY = "smpcw_blog_popup_seen";

export interface BlogPopupArticle {
  slug: string;
  title: string;
  excerpt: string | null;
  coverImageUrl: string | null;
}

export interface BlogPopupProps {
  articulos: BlogPopupArticle[];
}

export default function BlogPopup({ articulos }: BlogPopupProps) {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const [entered, setEntered] = useState(false);

  const isBlogRoute = pathname === "/blog" || pathname?.startsWith("/blog/");

  useEffect(() => {
    if (isBlogRoute || articulos.length === 0) return;
    if (localStorage.getItem(STORAGE_KEY)) return;

    const timer = setTimeout(() => setVisible(true), 7000);
    return () => clearTimeout(timer);
  }, [isBlogRoute, articulos.length]);

  useEffect(() => {
    if (!visible) return;
    const raf = requestAnimationFrame(() => setEntered(true));
    return () => cancelAnimationFrame(raf);
  }, [visible]);

  if (articulos.length === 0 || isBlogRoute || !visible) return null;

  const dismiss = () => {
    localStorage.setItem(STORAGE_KEY, "1");
    setVisible(false);
  };

  const [primero, ...resto] = articulos;

  return (
    <div
      className="fixed z-50 transition-all duration-300 ease-out"
      style={{
        bottom: 24,
        left: 24,
        width: 320,
        background: "rgba(15,20,40,0.97)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        border: "1px solid rgba(0,167,225,0.3)",
        borderRadius: 12,
        boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
        padding: 20,
        opacity: entered ? 1 : 0,
        transform: entered ? "translateY(0)" : "translateY(16px)",
      }}
    >
      <button
        type="button"
        onClick={dismiss}
        aria-label="Cerrar"
        className="absolute cursor-pointer transition-colors duration-200 hover:text-cream"
        style={{ top: 12, right: 12, color: "rgba(240,244,255,0.5)" }}
      >
        <X size={16} />
      </button>

      <p
        className="uppercase inline-flex items-center gap-1.5"
        style={{
          color: "#00A7E1",
          fontSize: 11,
          letterSpacing: "0.1em",
          fontFamily: "var(--font-dm-sans)",
        }}
      >
        <FileText size={13} style={{ color: "#00A7E1" }} aria-hidden="true" />
        Nuevo en el blog
      </p>

      <p
        className="mt-2 overflow-hidden"
        style={{
          color: "rgba(240,244,255,0.95)",
          fontSize: 15,
          fontWeight: 600,
          fontFamily: "var(--font-dm-sans)",
          display: "-webkit-box",
          WebkitLineClamp: 2,
          WebkitBoxOrient: "vertical",
        }}
      >
        {primero.title}
      </p>

      {primero.excerpt && (
        <p
          className="mt-1 overflow-hidden"
          style={{
            color: "rgba(240,244,255,0.6)",
            fontSize: 13,
            fontFamily: "var(--font-inter-var)",
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
          }}
        >
          {primero.excerpt}
        </p>
      )}

      <Link
        href={`/blog/${primero.slug}`}
        onClick={dismiss}
        className="mt-3 inline-block cursor-pointer transition-all duration-200 hover:underline"
        style={{
          color: "#00A7E1",
          fontSize: 13,
          fontFamily: "var(--font-dm-sans)",
        }}
      >
        Leer artículo →
      </Link>

      {resto.length > 0 && (
        <Link
          href="/blog"
          onClick={dismiss}
          className="mt-2 block cursor-pointer transition-colors duration-200 hover:text-cream"
          style={{
            color: "rgba(240,244,255,0.4)",
            fontSize: 12,
            fontFamily: "var(--font-inter-var)",
          }}
        >
          + {resto.length} artículos más en el blog →
        </Link>
      )}
    </div>
  );
}
