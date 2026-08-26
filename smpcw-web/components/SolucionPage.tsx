"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence, useInView, animate } from "framer-motion";
import {
  AlertTriangle,
  Search,
  Clock,
  Package,
  Zap,
  Eye,
  Users,
  BarChart2,
  Star,
  Printer,
  Radio,
  CheckSquare,
  Download,
  ShoppingCart,
  Truck,
  ShoppingBag,
  Smartphone,
  Tag,
  ChevronLeft,
  ChevronRight,
  X,
  Video,
  Images,
  type LucideIcon,
} from "lucide-react";
import type { soluciones } from "@/data/soluciones";
import LazyVideo from "@/components/LazyVideo";

const iconMap: Record<string, LucideIcon> = {
  AlertTriangle,
  Search,
  Clock,
  Package,
  Zap,
  Eye,
  Users,
  BarChart2,
  Star,
  Printer,
  Radio,
  CheckSquare,
  Download,
  ShoppingCart,
  Truck,
  ShoppingBag,
  Smartphone,
  Tag,
};

type SolucionData = (typeof soluciones)[keyof typeof soluciones];

function parseMetricValue(value: string) {
  const match = value.match(/^([↑↓]?)(\d+)(%?)$/);
  if (!match) return { prefix: "", target: 0, suffix: value };
  return { prefix: match[1], target: Number(match[2]), suffix: match[3] };
}

function CountUpMetric({
  prefix,
  target,
  suffix,
}: {
  prefix: string;
  target: number;
  suffix: string;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, target, {
      duration: 2,
      ease: "easeOut",
      onUpdate: (v) => setCount(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, target]);

  return (
    <span ref={ref}>
      {prefix}
      {count}
      {suffix}
    </span>
  );
}

export default function SolucionPage({ data }: { data: SolucionData }) {
  const [activeVideo, setActiveVideo] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const videos = data.mediaGallery.videos;
  const imagenes = data.mediaGallery.imagenes;

  return (
    <>
      {/* SECCIÓN 1 — HERO */}
      <section
        className="flex items-center justify-center text-center"
        style={{
          position: "relative",
          overflow: "hidden",
          paddingTop: "160px",
          paddingBottom: "120px",
        }}
      >
        <Image
          src={data.hero.imagen}
          alt=""
          fill
          style={{ objectFit: "cover", objectPosition: "center", zIndex: 0 }}
          priority
        />

        <div
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 1,
            background:
              "linear-gradient(rgba(8,9,10,0.55), rgba(8,9,10,0.78))",
          }}
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mx-auto max-w-[820px] px-6 flex flex-col items-center gap-6"
          style={{ position: "relative", zIndex: 2 }}
        >
          <span
            className="inline-block rounded-full px-4 py-1.5 text-[12px] uppercase tracking-widest"
            style={{
              fontFamily: "var(--font-dm-sans)",
              color: "#00A7E1",
              background: "rgba(0,167,225,0.12)",
              border: "1px solid rgba(0,167,225,0.35)",
            }}
          >
            {data.hero.eyebrow}
          </span>

          <h1
            className="uppercase leading-none text-cream"
            style={{
              fontFamily: "var(--font-bebas-neue)",
              fontSize: "clamp(48px,7vw,80px)",
            }}
          >
            {data.hero.titulo}
          </h1>

          <p
            className="text-[20px] leading-relaxed"
            style={{
              fontFamily: "var(--font-inter-var)",
              color: "rgba(240,244,255,0.70)",
            }}
          >
            {data.hero.subtitulo}
          </p>

          <p
            className="mx-auto max-w-[680px] text-[16px] leading-relaxed"
            style={{
              fontFamily: "var(--font-inter-var)",
              color: "rgba(240,244,255,0.60)",
            }}
          >
            {data.intro}
          </p>

          <Link
            href="/#cotizar"
            className="inline-flex items-center justify-center rounded-full px-8 py-3 text-[14px] uppercase tracking-wide text-white transition-colors duration-200 hover:opacity-90"
            style={{
              background: "#1B5FBB",
              fontFamily: "var(--font-dm-sans)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#00A7E1";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "#1B5FBB";
            }}
          >
            Solicitar diagnóstico gratuito
          </Link>
        </motion.div>
      </section>

      {/* SECCIÓN 2 — RETOS */}
      <section className="py-24" style={{ background: "#08090A" }}>
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="mb-14"
          >
            <p
              className="text-[12px] uppercase tracking-widest mb-3"
              style={{ fontFamily: "var(--font-dm-sans)", color: "#00A7E1" }}
            >
              EL RETO
            </p>
            <h2
              className="text-[clamp(36px,5vw,56px)] uppercase leading-none text-cream"
              style={{ fontFamily: "var(--font-bebas-neue)" }}
            >
              DESAFÍOS QUE CONOCEMOS BIEN
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {data.retos.map((reto, i) => {
              const Icon = iconMap[reto.icono];
              return (
                <motion.div
                  key={reto.titulo}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.6,
                    delay: i * 0.1,
                    ease: "easeOut",
                  }}
                  className="glass-card p-8"
                >
                  {Icon && (
                    <Icon
                      size={28}
                      style={{ color: "#00A7E1" }}
                      className="mb-4"
                      aria-hidden="true"
                    />
                  )}
                  <h3
                    className="text-[18px] font-bold text-cream mb-2"
                    style={{ fontFamily: "var(--font-dm-sans)" }}
                  >
                    {reto.titulo}
                  </h3>
                  <p
                    className="text-[15px] leading-relaxed"
                    style={{
                      fontFamily: "var(--font-inter-var)",
                      color: "rgba(240,244,255,0.60)",
                    }}
                  >
                    {reto.descripcion}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECCIÓN 3 — SOLUCIONES RECOMENDADAS */}
      <section className="py-24" style={{ background: "#0F1B3D" }}>
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="mb-14"
          >
            <p
              className="text-[12px] uppercase tracking-widest mb-3"
              style={{ fontFamily: "var(--font-dm-sans)", color: "#00A7E1" }}
            >
              SOLUCIONES
            </p>
            <h2
              className="text-[clamp(36px,5vw,56px)] uppercase leading-none text-cream"
              style={{ fontFamily: "var(--font-bebas-neue)" }}
            >
              TECNOLOGÍA ZEBRA PARA TU OPERACIÓN
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {data.soluciones.map((sol, i) => {
              const Icon = iconMap[sol.icono];
              return (
                <motion.div
                  key={sol.area}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.6,
                    delay: i * 0.1,
                    ease: "easeOut",
                  }}
                  whileHover={{ y: -4 }}
                  className="glass-card p-8 transition-colors duration-200"
                  style={{ borderColor: "rgba(255,255,255,0.08)" }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor =
                      "rgba(27,95,187,0.3)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor =
                      "rgba(255,255,255,0.08)";
                  }}
                >
                  {Icon && (
                    <Icon
                      size={32}
                      style={{ color: "#00A7E1" }}
                      className="mb-4"
                      aria-hidden="true"
                    />
                  )}
                  <p
                    className="text-[13px] uppercase tracking-wide mb-3"
                    style={{
                      fontFamily: "var(--font-dm-sans)",
                      color: "#00A7E1",
                      fontWeight: 700,
                    }}
                  >
                    {sol.area}
                  </p>
                  <p
                    className="text-[15px] leading-relaxed mb-5"
                    style={{
                      fontFamily: "var(--font-inter-var)",
                      color: "rgba(240,244,255,0.65)",
                    }}
                  >
                    {sol.descripcion}
                  </p>
                  <Link
                    href={`/productos/${sol.productos[0].split("/")[2]}`}
                    className="text-[14px] hover:underline"
                    style={{
                      color: "#00A7E1",
                      fontFamily: "var(--font-dm-sans)",
                    }}
                  >
                    Ver soluciones completas →
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECCIÓN 4 — RESULTADOS */}
      <section className="py-24" style={{ background: "#08090A" }}>
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-[clamp(36px,5vw,56px)] uppercase leading-none text-cream mb-16"
            style={{ fontFamily: "var(--font-bebas-neue)" }}
          >
            RESULTADOS TÍPICOS
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex flex-col sm:flex-row items-center justify-center gap-12"
          >
            {data.resultados.map((r, i) => {
              const { prefix, target, suffix } = parseMetricValue(r.valor);
              return (
              <div
                key={r.descripcion}
                className="flex items-center gap-12"
              >
                <div className="flex flex-col items-center gap-2">
                  <span
                    className="leading-none"
                    style={{
                      fontFamily: "var(--font-bebas-neue)",
                      fontSize: "72px",
                      color: "#00A7E1",
                    }}
                  >
                    <CountUpMetric prefix={prefix} target={target} suffix={suffix} />
                  </span>
                  <span
                    className="text-[14px] uppercase tracking-wider"
                    style={{
                      fontFamily: "var(--font-dm-sans)",
                      color: "rgba(240,244,255,0.60)",
                    }}
                  >
                    {r.descripcion}
                  </span>
                </div>
                {i < data.resultados.length - 1 && (
                  <div
                    className="hidden sm:block self-stretch w-px"
                    style={{ background: "rgba(255,255,255,0.10)" }}
                  />
                )}
              </div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* SECCIÓN 6 — GALERÍA DE CONTENIDO */}
      <section className="py-24" style={{ background: "#0F1B3D" }}>
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="mb-14"
          >
            <p
              className="text-[12px] uppercase tracking-widest mb-3"
              style={{ fontFamily: "var(--font-dm-sans)", color: "#00A7E1" }}
            >
              EN ACCIÓN
            </p>
            <h2
              className="text-[clamp(36px,5vw,56px)] uppercase leading-none text-cream"
              style={{ fontFamily: "var(--font-bebas-neue)" }}
            >
              TECNOLOGÍA QUE PUEDES VER
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-10 lg:gap-12">
            {/* PARTE A — VIDEOS */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <div className="flex items-center gap-2 mb-4">
                <Video size={14} style={{ color: "#00A7E1" }} aria-hidden="true" />
                <span
                  className="text-[12px] uppercase tracking-widest"
                  style={{ fontFamily: "var(--font-dm-sans)", color: "#00A7E1" }}
                >
                  VIDEOS
                </span>
              </div>

              <LazyVideo
                key={videos[activeVideo].src}
                src={videos[activeVideo].src}
                poster={videos[activeVideo].poster}
                title={videos[activeVideo].titulo}
                style={{
                  width: "100%",
                  borderRadius: "16px",
                  aspectRatio: "16/9",
                  backgroundColor: "#000",
                }}
              />

              {videos.length > 1 && (
                <div className="flex gap-3 mt-4 overflow-x-auto pb-1">
                  {videos.map((v, i) => (
                    <button
                      key={v.src}
                      type="button"
                      onClick={() => setActiveVideo(i)}
                      aria-label={`Ver video: ${v.titulo}`}
                      className="flex flex-col items-start gap-1"
                      style={{
                        position: "relative",
                        flexShrink: 0,
                        width: "120px",
                        cursor: "pointer",
                      }}
                    >
                      <div
                        style={{
                          position: "relative",
                          width: "100%",
                          height: "64px",
                          borderRadius: "6px",
                          overflow: "hidden",
                          background: "#0F1B3D",
                          border:
                            i === activeVideo
                              ? "2px solid #00A7E1"
                              : "2px solid transparent",
                          opacity: i === activeVideo ? 1 : 0.6,
                          transition: "opacity 200ms, border-color 200ms",
                        }}
                      >
                        <Image
                          src={v.poster}
                          alt={`Miniatura de ${v.titulo}`}
                          fill
                          unoptimized
                          className="object-cover"
                        />
                      </div>
                      <span
                        className="text-[11px] w-full text-left truncate"
                        style={{
                          fontFamily: "var(--font-dm-sans)",
                          color: "#F0F4FF",
                        }}
                      >
                        {v.titulo}
                      </span>
                    </button>
                  ))}
                </div>
              )}

              <h3
                className="text-[16px] font-bold text-cream mt-5"
                style={{ fontFamily: "var(--font-dm-sans)" }}
              >
                {videos[activeVideo].titulo}
              </h3>
            </motion.div>

            {/* PARTE B — IMÁGENES */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <div className="flex items-center gap-2 mb-4">
                <Images size={14} style={{ color: "#00A7E1" }} aria-hidden="true" />
                <span
                  className="text-[12px] uppercase tracking-widest"
                  style={{ fontFamily: "var(--font-dm-sans)", color: "#00A7E1" }}
                >
                  GALERÍA
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {imagenes.map((img, i) => (
                  <div
                    key={img.src}
                    onClick={() => setLightboxIndex(i)}
                    role="button"
                    tabIndex={0}
                    aria-label={`Ampliar imagen: ${img.alt}`}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ")
                        setLightboxIndex(i);
                    }}
                    style={{
                      position: "relative",
                      width: "100%",
                      aspectRatio: "4/3",
                      borderRadius: "12px",
                      overflow: "hidden",
                      cursor: "pointer",
                    }}
                  >
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      style={{ objectFit: "cover" }}
                      className="transition-transform duration-300 hover:scale-[1.03]"
                    />
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* LIGHTBOX */}
        <AnimatePresence>
          {lightboxIndex !== null && (
            <motion.div
              key="lightbox"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              onClick={() => setLightboxIndex(null)}
              style={{
                position: "fixed",
                inset: 0,
                zIndex: 50,
                background: "rgba(0,0,0,0.92)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex(null);
                }}
                aria-label="Cerrar galería"
                style={{
                  position: "absolute",
                  top: "24px",
                  right: "24px",
                  color: "#FFFFFF",
                  background: "transparent",
                  border: "none",
                  cursor: "pointer",
                }}
              >
                <X size={32} />
              </button>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex(
                    (lightboxIndex - 1 + imagenes.length) % imagenes.length
                  );
                }}
                aria-label="Imagen anterior"
                style={{
                  position: "absolute",
                  left: "16px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  color: "#FFFFFF",
                  background: "rgba(255,255,255,0.10)",
                  border: "none",
                  borderRadius: "9999px",
                  padding: "10px",
                  cursor: "pointer",
                }}
              >
                <ChevronLeft size={28} />
              </button>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((lightboxIndex + 1) % imagenes.length);
                }}
                aria-label="Imagen siguiente"
                style={{
                  position: "absolute",
                  right: "16px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  color: "#FFFFFF",
                  background: "rgba(255,255,255,0.10)",
                  border: "none",
                  borderRadius: "9999px",
                  padding: "10px",
                  cursor: "pointer",
                }}
              >
                <ChevronRight size={28} />
              </button>

              <div
                onClick={(e) => e.stopPropagation()}
                style={{ position: "relative", maxWidth: "90vw", maxHeight: "85vh" }}
              >
                <Image
                  src={imagenes[lightboxIndex].src}
                  alt={imagenes[lightboxIndex].alt}
                  width={1600}
                  height={1200}
                  style={{
                    width: "auto",
                    height: "auto",
                    maxWidth: "90vw",
                    maxHeight: "85vh",
                    objectFit: "contain",
                    borderRadius: "8px",
                  }}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* SECCIÓN 5 — CTA FINAL */}
      <section
        className="py-[100px]"
        style={{
          background: "linear-gradient(135deg, #1B5FBB 0%, #0F1B3D 100%)",
        }}
      >
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex flex-col items-center gap-6 text-center"
          >
            <h2
              className="uppercase leading-none text-cream"
              style={{
                fontFamily: "var(--font-bebas-neue)",
                fontSize: "56px",
              }}
            >
              {data.cta.titulo}
            </h2>
            <p
              className="max-w-[560px] text-[18px] leading-relaxed"
              style={{
                fontFamily: "var(--font-inter-var)",
                color: "rgba(240,244,255,0.80)",
              }}
            >
              {data.cta.subtitulo}
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
              <Link
                href="/#cotizar"
                className="inline-flex items-center justify-center rounded-full px-7 py-3 text-[14px] uppercase tracking-wide transition-colors duration-200"
                style={{
                  background: "#FFFFFF",
                  color: "#1B5FBB",
                  fontFamily: "var(--font-dm-sans)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(255,255,255,0.90)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "#FFFFFF";
                }}
              >
                Solicitar cotización
              </Link>
              <Link
                href="/productos"
                className="inline-flex items-center justify-center rounded-full px-7 py-3 text-[14px] uppercase tracking-wide transition-colors duration-200"
                style={{
                  border: "1px solid rgba(255,255,255,0.40)",
                  color: "#F0F4FF",
                  background: "transparent",
                  fontFamily: "var(--font-dm-sans)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "#FFFFFF";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor =
                    "rgba(255,255,255,0.40)";
                }}
              >
                Ver todos los productos
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
