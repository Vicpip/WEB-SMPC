"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Tag, Radio, Layers, FileText, Settings, Shield } from "lucide-react";
import type { LucideIcon } from "lucide-react";

type Consumible = {
  categoria: string;
  filtro: "etiquetas" | "ribbons" | "papel" | "accesorios";
  nombre: string;
  descripcion: string;
  Icon: LucideIcon;
  color: string;
  imagen: string;
};

const consumibles: Consumible[] = [
  {
    categoria: "ETIQUETAS",
    filtro: "etiquetas",
    nombre: "Etiquetas Térmicas Directas",
    descripcion:
      "Fabricación propia en las medidas más demandadas: 102×152, 102×165, 102×76 y más. Térmico directo para logística, envío y retail sin necesidad de ribbon.",
    Icon: Tag,
    color: "#00A7E1",
    imagen: "/IMG/consumibles/etiquetas.jpg",
  },
  {
    categoria: "ETIQUETAS",
    filtro: "etiquetas",
    nombre: "Etiquetas de Transferencia Térmica",
    descripcion:
      "Mayor durabilidad ante calor, humedad y químicos. Fabricamos a medida para manufactura, trazabilidad y etiquetado de larga vida útil.",
    Icon: Tag,
    color: "#00A7E1",
    imagen:
      "/IMG/consumibles/TT.jpg",
  },
  {
    categoria: "ETIQUETAS",
    filtro: "etiquetas",
    nombre: "Etiquetas RFID UHF",
    descripcion:
      "Inlays RFID certificados compatibles con impresoras Zebra y otras marcas. Lectura sin línea de vista para inventarios y trazabilidad avanzada.",
    Icon: Radio,
    color: "#1B5FBB",
    imagen: "/IMG/consumibles/etiquetas_RFID.png",
  },
  {
    categoria: "RIBBONS",
    filtro: "ribbons",
    nombre: "Ribbon Cera (Wax)",
    descripcion:
      "Para etiquetas de papel en aplicaciones generales. Manejamos múltiples marcas para garantizar compatibilidad con tu impresora y el mejor costo.",
    Icon: Layers,
    color: "#00A7E1",
    imagen: "/IMG/consumibles/Ribbon_Cera.jpg",
  },
  {
    categoria: "RIBBONS",
    filtro: "ribbons",
    nombre: "Ribbon Cera-Resina (Wax-Resin)",
    descripcion:
      "Balance entre durabilidad y costo. Resistente a humedad y roce. Compatible con impresoras Zebra y otras marcas del mercado.",
    Icon: Layers,
    color: "#00A7E1",
    imagen:
      "/IMG/consumibles/3400waxresin-ribbon-portfolio-groupshot2-supplies-photography-product.jpg",
  },
  {
    categoria: "RIBBONS",
    filtro: "ribbons",
    nombre: "Ribbon Resina (Resin)",
    descripcion:
      "Máxima resistencia a químicos, solventes y temperaturas extremas. Para etiquetas sintéticas en entornos severos de manufactura e industria.",
    Icon: Layers,
    color: "#1B5FBB",
    imagen: "/IMG/consumibles/wax-ribbon-group-image-emea-supplies-photography-product.jpg",
  },
  {
    categoria: "PAPEL TÉRMICO",
    filtro: "papel",
    nombre: "Papel Térmico para Recibos",
    descripcion:
      "Rollos de papel térmico directo para impresoras de punto de venta. Alta velocidad de impresión, compatible con múltiples marcas.",
    Icon: FileText,
    color: "#00A7E1",
    imagen: "/IMG/consumibles/papel_termico.jpg",
  },
  {
    categoria: "MANTENIMIENTO",
    filtro: "accesorios",
    nombre: "Kits de Limpieza y Mantenimiento",
    descripcion:
      "Tarjetas, hisopos y soluciones de limpieza para mantener el rendimiento de tus impresoras. Consulta también nuestra póliza de mantenimiento preventivo.",
    Icon: Settings,
    color: "#1B5FBB",
    imagen: "/IMG/consumibles/Mantenimiento.png",
  },
];

const filtros = [
  { label: "Todos", value: "todos" },
  { label: "Etiquetas", value: "etiquetas" },
  { label: "Ribbons", value: "ribbons" },
  { label: "Papel térmico", value: "papel" },
  { label: "Accesorios", value: "accesorios" },
] as const;

type FiltroValue = (typeof filtros)[number]["value"];

export default function Consumables() {
  const [filtroActivo, setFiltroActivo] = useState<FiltroValue>("todos");

  const itemsFiltrados =
    filtroActivo === "todos"
      ? consumibles
      : consumibles.filter((c) => c.filtro === filtroActivo);

  return (
    <motion.section
      id="consumibles"
      className="py-24"
      style={{ background: "#0F1B3D" }}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        {/* Header */}
        <div className="mb-10 text-center">
          <span
            className="inline-block text-[12px] uppercase tracking-widest mb-4 px-4 py-1.5 rounded-full"
            style={{
              fontFamily: "var(--font-dm-sans)",
              color: "#00A7E1",
              background: "rgba(0,167,225,0.10)",
              border: "1px solid rgba(0,167,225,0.25)",
            }}
          >
            CONSUMIBLES
          </span>
          <h2
            className="text-[clamp(40px,5vw,64px)] uppercase leading-none text-cream mb-4"
            style={{ fontFamily: "var(--font-bebas-neue)" }}
          >
            SUMINISTROS PARA TU OPERACIÓN
          </h2>
          <p
            className="text-[16px] leading-relaxed max-w-2xl mx-auto"
            style={{
              fontFamily: "var(--font-inter-var)",
              color: "rgba(240,244,255,0.60)",
            }}
          >
            Fabricantes de etiquetas y distribuidores de ribbons, papel térmico y
            consumibles de múltiples marcas. Te proveemos el insumo exacto — en la
            medida, material y cantidad que tu operación necesita.
          </p>
        </div>

        {/* Filtros */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {filtros.map((f) => {
            const activo = filtroActivo === f.value;
            return (
              <button
                key={f.value}
                onClick={() => setFiltroActivo(f.value)}
                className="text-[13px] uppercase tracking-wide px-6 py-2 cursor-pointer"
                style={{
                  fontFamily: "var(--font-dm-sans)",
                  borderRadius: "50px",
                  border: activo
                    ? "1px solid transparent"
                    : "1px solid rgba(255,255,255,0.15)",
                  background: activo ? "#1B5FBB" : "transparent",
                  color: activo ? "#F0F4FF" : "rgba(240,244,255,0.55)",
                  transition: "all 200ms ease",
                }}
                onMouseEnter={(e) => {
                  if (!activo) {
                    e.currentTarget.style.borderColor = "rgba(255,255,255,0.30)";
                    e.currentTarget.style.color = "rgba(240,244,255,0.80)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!activo) {
                    e.currentTarget.style.borderColor = "rgba(255,255,255,0.15)";
                    e.currentTarget.style.color = "rgba(240,244,255,0.55)";
                  }
                }}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        {/* Grid animado */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {itemsFiltrados.map((item, index) => (
              <motion.div
                key={item.nombre}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2, delay: index * 0.05 }}
                className="glass-card overflow-hidden flex flex-col group"
                style={{ borderRadius: "16px", transition: "transform 250ms ease, border-color 250ms ease" }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-4px)";
                  e.currentTarget.style.borderColor = `${item.color}66`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
                }}
              >
                {/* Imagen */}
                <div className="relative w-full" style={{ height: "180px" }}>
                  <Image
                    src={item.imagen}
                    alt={`Consumible Zebra — ${item.nombre}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(to bottom, rgba(8,9,10,0.10), rgba(8,9,10,0.65))",
                    }}
                  />
                  <span
                    className="absolute top-3 left-3 text-[11px] uppercase tracking-widest px-3 py-1"
                    style={{
                      fontFamily: "var(--font-dm-sans)",
                      borderRadius: "50px",
                      background: "rgba(0,0,0,0.60)",
                      color: item.color,
                    }}
                  >
                    {item.categoria}
                  </span>
                </div>

                {/* Cuerpo */}
                <div className="p-5 flex flex-col flex-1">
                  <h3
                    className="text-[22px] uppercase leading-tight text-cream mb-2"
                    style={{ fontFamily: "var(--font-bebas-neue)" }}
                  >
                    {item.nombre}
                  </h3>
                  <p
                    className="text-[14px] leading-[1.6] flex-1"
                    style={{
                      fontFamily: "var(--font-inter-var)",
                      color: "rgba(240,244,255,0.60)",
                    }}
                  >
                    {item.descripcion}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Banner de póliza de mantenimiento */}
        <div
          className="mt-12 flex flex-col sm:flex-row items-start sm:items-center gap-4 justify-between"
          style={{
            background: "rgba(27,95,187,0.10)",
            border: "1px solid rgba(27,95,187,0.25)",
            borderRadius: "12px",
            padding: "24px",
          }}
        >
          <div className="flex items-start sm:items-center gap-4">
            <Shield size={24} style={{ color: "#00A7E1", flexShrink: 0 }} aria-hidden="true" />
            <p
              className="text-[14px] leading-relaxed"
              style={{
                fontFamily: "var(--font-inter-var)",
                color: "rgba(240,244,255,0.75)",
              }}
            >
              ¿Tus impresoras necesitan mantenimiento preventivo? Contamos con
              pólizas de servicio técnico certificado para mantener tu equipo en
              óptimas condiciones.
            </p>
          </div>
          <Link
            href="#servicios"
            className="shrink-0 inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-[13px] uppercase tracking-wide whitespace-nowrap transition-colors"
            style={{
              fontFamily: "var(--font-dm-sans)",
              border: "1px solid rgba(0,167,225,0.40)",
              color: "#00A7E1",
            }}
          >
            Conoce nuestras pólizas →
          </Link>
        </div>

        {/* CTA principal */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mt-16 flex flex-col items-center gap-4 text-center"
        >
          <p
            className="text-[16px] max-w-xl"
            style={{
              fontFamily: "var(--font-inter-var)",
              color: "rgba(240,244,255,0.60)",
            }}
          >
            ¿Necesitas una medida o especificación especial? Cotizamos cualquier
            consumible a la medida.
          </p>
          <Link
            href="/#contacto"
            className="inline-flex items-center gap-2 rounded-full px-8 py-3 text-sm font-semibold transition-opacity hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-accent"
            style={{
              background: "#00A7E1",
              color: "#08090A",
              fontFamily: "var(--font-dm-sans)",
            }}
          >
            Solicitar cotización
          </Link>
        </motion.div>
      </div>
    </motion.section>
  );
}
