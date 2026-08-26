import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import Navbar from "@/components/Navbar";
import FooterServer from "@/components/FooterServer";
import Breadcrumb from "@/components/catalog/Breadcrumb";
import ModelBadge from "@/components/catalog/ModelBadge";
import SpecsTable from "@/components/catalog/SpecsTable";
import ProductGallery from "@/components/catalog/ProductGallery";
import LazyVideo from "@/components/LazyVideo";
import { getProductos, getProducto } from "@/lib/api/catalog";
import { resolveProductImage } from "@/lib/utils/images";
import type { Especificaciones } from "@/lib/types/catalog";

const CATEGORY_LABELS: Record<string, string> = {
  impresoras: "Impresoras",
  handhelds: "Handhelds",
  rfid: "RFID",
  scanners: "Scanners",
};

function formatMarketLabel(key: string): string {
  return key
    .replace(/_/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

export async function generateStaticParams() {
  const productos = await getProductos();
  return productos.map((p) => ({ category: p.category.slug, series: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; series: string }>;
}): Promise<Metadata> {
  const { series } = await params;
  const producto = await getProducto(series);
  if (!producto) return {};

  return {
    title: `${producto.nombre} — ${CATEGORY_LABELS[producto.category.slug] ?? producto.category.nombre} Zebra | Servicios Main PC`,
    description: `${producto.tagline ?? ""}. ${producto.descripcion ?? ""}`.trim(),
  };
}

export default async function SeriesPage({
  params,
}: {
  params: Promise<{ category: string; series: string }>;
}) {
  const { category, series } = await params;
  const producto = await getProducto(series);
  if (!producto || producto.category.slug !== category) notFound();

  const imageSrc = resolveProductImage(producto.imagenPrincipal);
  const mercados = Object.entries(producto.mercadosAplicaciones ?? {});
  const especificaciones = (producto.especificaciones ?? {}) as Especificaciones;

  const atributosExtra = (producto.atributosExtra ?? {}) as Record<string, unknown>;
  const modelos = Array.isArray(atributosExtra.modelos) ? (atributosExtra.modelos as string[]) : [];
  const caracteristicasClave = Array.isArray(atributosExtra.caracteristicas_clave)
    ? (atributosExtra.caracteristicas_clave as string[])
    : [];

  const galleryImages = producto.images.map((img) => img.url);
  const mainImage = producto.imagenPrincipal ?? producto.images.find((i) => i.isMain)?.url ?? galleryImages[0];
  const additionalImages = galleryImages.filter((url) => url !== mainImage);

  const videos: { url: string; titulo: string | null }[] = [];
  if (producto.videoUrl) videos.push({ url: producto.videoUrl, titulo: null });
  for (const v of producto.videos) {
    if (!videos.some((x) => x.url === v.url)) videos.push({ url: v.url, titulo: v.titulo });
  }

  return (
    <>
      <Navbar />
      <main style={{ background: "#08090A" }}>
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12 pt-32">
          <Breadcrumb
            items={[
              { label: "Inicio", href: "/" },
              { label: "Catálogo", href: "/productos" },
              {
                label: CATEGORY_LABELS[producto.category.slug] ?? producto.category.nombre,
                href: `/productos/${producto.category.slug}`,
              },
              { label: producto.nombre },
            ]}
          />
        </div>

        {/* Hero */}
        <section className="pb-20">
          <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Image */}
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl">
                {imageSrc ? (
                  <Image
                    src={imageSrc}
                    alt={producto.nombre}
                    fill
                    className="object-contain product-glow"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    priority
                  />
                ) : (
                  <div
                    className="flex h-full w-full items-center justify-center"
                    style={{ background: "var(--color-navy)" }}
                  >
                    <p
                      className="text-sm opacity-60"
                      style={{ color: "var(--color-cream)", fontFamily: "var(--font-inter-var)" }}
                    >
                      Imagen próximamente
                    </p>
                  </div>
                )}
              </div>

              {/* Content */}
              <div>
                <h1
                  className="text-[clamp(36px,5vw,60px)] uppercase leading-none text-cream mb-4"
                  style={{ fontFamily: "var(--font-bebas-neue)" }}
                >
                  {producto.nombre}
                </h1>

                {modelos.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-5">
                    {modelos.map((m) => (
                      <ModelBadge key={m} model={m} variant="accent" />
                    ))}
                  </div>
                )}

                {producto.tagline && (
                  <p
                    className="text-[16px] italic mb-4"
                    style={{ color: "#00A7E1", fontFamily: "var(--font-inter-var)" }}
                  >
                    {producto.tagline}
                  </p>
                )}

                {producto.descripcion && (
                  <p
                    className="text-[15px] leading-relaxed mb-8"
                    style={{ color: "rgba(240,244,255,0.70)", fontFamily: "var(--font-inter-var)" }}
                  >
                    {producto.descripcion}
                  </p>
                )}

                <div className="flex flex-wrap gap-4">
                  <Link
                    href="/#contacto"
                    className="cursor-pointer inline-flex items-center rounded-full px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-primary"
                    style={{ background: "#1B5FBB", fontFamily: "var(--font-dm-sans)" }}
                  >
                    Solicitar cotización
                  </Link>
                  {producto.pdfDisponible && producto.pdfPath && (
                    <a
                      href={producto.pdfPath}
                      target="_blank"
                      rel="noopener noreferrer"
                      download
                      className="inline-flex items-center gap-2 border border-[var(--color-accent)] text-[var(--color-accent)] px-6 py-3 rounded-lg hover:bg-[var(--color-accent)] hover:text-white transition-colors"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                        <polyline points="7 10 12 15 17 10"/>
                        <line x1="12" y1="15" x2="12" y2="3"/>
                      </svg>
                      Descargar datasheet PDF
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Galería de imágenes */}
        {mainImage && (
          <section className="pb-20">
            <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
              <h2
                className="text-[clamp(28px,3.5vw,40px)] uppercase leading-none text-cream mb-8"
                style={{ fontFamily: "var(--font-bebas-neue)" }}
              >
                Galería
              </h2>
              <ProductGallery
                mainImage={mainImage}
                additionalImages={additionalImages}
                productName={producto.nombre}
              />
            </div>
          </section>
        )}

        {/* Video */}
        {videos.length > 0 && (
          <section className="w-full py-12 bg-[var(--color-bg)]">
            <div className="max-w-5xl mx-auto px-4">
              <h2 className="text-2xl font-bold text-[var(--color-cream)] mb-6" style={{ fontFamily: 'Bebas Neue, sans-serif', letterSpacing: '0.05em' }}>
                VÉALO EN ACCIÓN
              </h2>
              <div className="flex flex-col gap-10">
                {videos.map((v) => (
                  <div key={v.url}>
                    {videos.length > 1 && v.titulo && (
                      <p
                        className="text-sm uppercase tracking-widest mb-3"
                        style={{ color: "rgba(240,244,255,0.5)", fontFamily: "var(--font-dm-sans)" }}
                      >
                        {v.titulo}
                      </p>
                    )}
                    <LazyVideo
                      src={v.url}
                      poster={imageSrc}
                      title={v.titulo ?? producto.nombre}
                      className="w-full rounded-xl aspect-video"
                    />
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Características clave */}
        {caracteristicasClave.length > 0 && (
          <section className="pb-20">
            <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
              <h2
                className="text-[clamp(28px,3.5vw,40px)] uppercase leading-none text-cream mb-8"
                style={{ fontFamily: "var(--font-bebas-neue)" }}
              >
                Características clave
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {caracteristicasClave.map((c) => (
                  <div key={c} className="glass-card p-5 flex items-start gap-3" style={{ borderRadius: "16px" }}>
                    <Check size={18} className="mt-0.5 flex-shrink-0" style={{ color: "#00A7E1" }} aria-hidden="true" />
                    <p
                      className="text-[14px] leading-relaxed"
                      style={{ color: "rgba(240,244,255,0.75)", fontFamily: "var(--font-inter-var)" }}
                    >
                      {c}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Especificaciones técnicas */}
        <section className="pb-20">
          <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
            <h2
              className="text-[clamp(28px,3.5vw,40px)] uppercase leading-none text-cream mb-8"
              style={{ fontFamily: "var(--font-bebas-neue)" }}
            >
              Especificaciones técnicas
            </h2>
            <SpecsTable specs={especificaciones} />
          </div>
        </section>

        {/* Aplicaciones / industrias */}
        {mercados.length > 0 && (
          <section className="pb-20">
            <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
              <h2
                className="text-[clamp(28px,3.5vw,40px)] uppercase leading-none text-cream mb-8"
                style={{ fontFamily: "var(--font-bebas-neue)" }}
              >
                Aplicaciones e industrias
              </h2>
              <div className="flex flex-col gap-6">
                {mercados.map(([segmento, casos]) => (
                  <div key={segmento}>
                    <p
                      className="text-[12px] uppercase tracking-widest mb-3"
                      style={{ color: "rgba(240,244,255,0.40)", fontFamily: "var(--font-dm-sans)" }}
                    >
                      {formatMarketLabel(segmento)}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {casos.map((caso) => (
                        <span
                          key={caso}
                          className="inline-block rounded-full px-4 py-2 text-[13px]"
                          style={{
                            background: "var(--color-navy)",
                            color: "var(--color-cream)",
                            fontFamily: "var(--font-inter-var)",
                          }}
                        >
                          {caso}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* CTA final */}
        <section
          className="py-20"
          style={{ background: "linear-gradient(135deg, #0B1F3D 0%, #0F3E6B 100%)" }}
        >
          <div className="mx-auto max-w-[1440px] px-6 lg:px-12 text-center">
            <h2
              className="text-[clamp(32px,4.5vw,52px)] uppercase leading-none text-cream mb-6"
              style={{ fontFamily: "var(--font-bebas-neue)" }}
            >
              ¿Listo para implementar esta solución?
            </h2>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/#contacto"
                className="cursor-pointer inline-flex items-center rounded-full px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-primary"
                style={{ background: "#00A7E1", fontFamily: "var(--font-dm-sans)" }}
              >
                Contactar a un experto
              </Link>
              <Link
                href="/productos"
                className="cursor-pointer inline-flex items-center rounded-full px-6 py-3 text-sm font-semibold transition-all duration-200 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-primary"
                style={{
                  border: "1px solid rgba(255,255,255,0.30)",
                  color: "var(--color-cream)",
                  fontFamily: "var(--font-dm-sans)",
                }}
              >
                Ver más productos
              </Link>
            </div>
          </div>
        </section>
      </main>
      <FooterServer />
    </>
  );
}
