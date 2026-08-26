import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import FooterServer from "@/components/FooterServer";
import { getBlogPosts } from "@/lib/api/catalog";

export const metadata: Metadata = {
  title: "Blog | Servicios Main PC",
  description:
    "Artículos sobre impresión industrial, RFID, cómputo móvil y captura de datos Zebra Technologies para empresas en México.",
};

function formatDate(iso: string | null): string {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("es-MX", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function BlogPage() {
  const posts = await getBlogPosts();

  return (
    <>
      <Navbar />
      <main className="pt-40 pb-24" style={{ background: "#08090A" }}>
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <p
            className="text-[12px] uppercase tracking-widest mb-3"
            style={{ fontFamily: "var(--font-dm-sans)", color: "#00A7E1" }}
          >
            BLOG
          </p>
          <h1
            className="text-[clamp(40px,6vw,72px)] uppercase leading-none text-cream mb-4"
            style={{ fontFamily: "var(--font-bebas-neue)" }}
          >
            Artículos y recursos
          </h1>
          <p
            className="text-[16px] max-w-2xl mb-14"
            style={{ color: "rgba(240,244,255,0.60)", fontFamily: "var(--font-inter-var)" }}
          >
            Noticias, guías y casos de uso sobre impresión industrial, RFID y captura de datos.
          </p>

          {posts.length === 0 ? (
            <div
              className="glass-card p-12 text-center"
              style={{ borderRadius: "20px" }}
            >
              <p
                className="text-[16px]"
                style={{ color: "rgba(240,244,255,0.60)", fontFamily: "var(--font-inter-var)" }}
              >
                Próximamente, estamos preparando contenido para ti.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {posts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="glass-card flex flex-col h-full cursor-pointer overflow-hidden"
                  style={{ borderRadius: "20px" }}
                >
                  <div
                    className="relative aspect-[16/10] w-full"
                    style={{ background: "var(--color-navy)" }}
                  >
                    {post.coverImageUrl && (
                      <Image
                        src={post.coverImageUrl}
                        alt={post.title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                    )}
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    {post.publishedAt && (
                      <p
                        className="text-[11px] uppercase tracking-widest mb-2"
                        style={{ color: "rgba(240,244,255,0.40)", fontFamily: "var(--font-dm-sans)" }}
                      >
                        {formatDate(post.publishedAt)}
                      </p>
                    )}
                    <h2
                      className="text-[22px] uppercase leading-tight text-cream mb-3"
                      style={{ fontFamily: "var(--font-bebas-neue)" }}
                    >
                      {post.title}
                    </h2>
                    {post.excerpt && (
                      <p
                        className="text-[14px] leading-relaxed flex-1"
                        style={{ color: "rgba(240,244,255,0.60)", fontFamily: "var(--font-inter-var)" }}
                      >
                        {post.excerpt}
                      </p>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </main>
      <FooterServer />
    </>
  );
}
