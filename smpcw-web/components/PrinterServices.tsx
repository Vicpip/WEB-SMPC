"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Wrench,
  Settings,
  FileCode,
  ClipboardList,
  Phone,
  ArrowRight,
} from "lucide-react";

const serviceCards = [
  {
    Icon: Wrench,
    title: "MANTENIMIENTO PREVENTIVO",
    desc: "Limpieza, calibración y ajuste de cabezal, rodillo y mecanismo de avance.",
  },
  {
    Icon: Settings,
    title: "REPARACIÓN CORRECTIVA",
    desc: "Diagnóstico y reparación de fallas eléctricas, mecánicas y de firmware.",
  },
  {
    Icon: FileCode,
    title: "PROGRAMACIÓN ZPL",
    desc: "Diseño y optimización de formatos de etiqueta en ZPL/ZPL II para tu proceso.",
  },
  {
    Icon: ClipboardList,
    title: "PÓLIZAS DE SERVICIO",
    desc: "Contratos de mantenimiento periódico con tiempos de respuesta garantizados.",
  },
];

const compatibleModels = [
  "ZT410", "ZT411", "ZT420", "ZT421", "ZT610", "ZD420", "ZD621", "110Xi4",
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

export default function PrinterServices() {
  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="servicios" className="py-24" style={{ background: "#08090A" }}>
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        {/* Header */}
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
            SOPORTE TÉCNICO
          </p>
          <h2
            className="text-[clamp(40px,5vw,64px)] uppercase leading-none text-cream mb-4"
            style={{ fontFamily: "var(--font-bebas-neue)" }}
          >
            SERVICIO A IMPRESORAS
          </h2>
          <p
            className="text-[16px] leading-relaxed max-w-2xl"
            style={{
              fontFamily: "var(--font-inter-var)",
              color: "rgba(240,244,255,0.50)",
            }}
          >
            Técnicos certificados Zebra para mantenimiento preventivo y correctivo
            de toda la línea de impresoras industriales y desktop.
          </p>
        </motion.div>

        {/* 2×2 service card grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {serviceCards.map((card) => (
            <motion.div
              key={card.title}
              variants={cardVariants}
              className="glass-card p-6 flex flex-col gap-4"
              style={{ borderRadius: "20px" }}
            >
              <div
                className="flex items-center justify-center w-14 h-14 rounded-xl flex-shrink-0"
                style={{ background: "rgba(27,95,187,0.10)" }}
              >
                <card.Icon size={28} style={{ color: "#00A7E1" }} aria-hidden="true" />
              </div>
              <h3
                className="text-[24px] uppercase leading-tight text-cream"
                style={{ fontFamily: "var(--font-bebas-neue)" }}
              >
                {card.title}
              </h3>
              <p
                className="text-[14px] leading-relaxed"
                style={{
                  fontFamily: "var(--font-inter-var)",
                  color: "rgba(240,244,255,0.60)",
                }}
              >
                {card.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Compatible models pill */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="glass-card mt-8 rounded-2xl px-6 py-4 flex flex-wrap items-center gap-x-4 gap-y-2"
          style={{ border: "1px solid rgba(27,95,187,0.30)" }}
        >
          <span
            className="text-[12px] uppercase tracking-widest"
            style={{
              fontFamily: "var(--font-dm-sans)",
              color: "rgba(240,244,255,0.60)",
            }}
          >
            Equipos compatibles:
          </span>
          {compatibleModels.map((model, i) => (
            <span key={model} className="flex items-center gap-4">
              <span
                className="text-[12px] font-semibold"
                style={{ fontFamily: "var(--font-dm-sans)", color: "#00A7E1" }}
              >
                {model}
              </span>
              {i < compatibleModels.length - 1 && (
                <span style={{ color: "rgba(240,244,255,0.20)" }} aria-hidden="true">
                  ·
                </span>
              )}
            </span>
          ))}
        </motion.div>

        {/* Urgent service strip */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mt-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 rounded-2xl p-6"
          style={{ background: "#080910", border: "1px solid rgba(255,255,255,0.06)" }}
        >
          <div>
            <p
              className="uppercase leading-tight text-cream mb-1"
              style={{ fontFamily: "var(--font-bebas-neue)", fontSize: "24px" }}
            >
              ¿NECESITAS SERVICIO URGENTE?
            </p>
            <p
              className="text-[14px]"
              style={{
                fontFamily: "var(--font-inter-var)",
                color: "rgba(240,244,255,0.50)",
              }}
            >
              Contáctanos para atención prioritaria.
            </p>
          </div>
          <button
            onClick={() => scrollTo("#contacto")}
            className="inline-flex items-center gap-2 rounded-full px-8 py-3 text-sm font-semibold text-white flex-shrink-0 cursor-pointer transition-opacity hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-primary"
            style={{ background: "#1B5FBB", fontFamily: "var(--font-dm-sans)" }}
          >
            <Phone size={16} aria-hidden="true" />
            Contactar Ahora
          </button>
        </motion.div>

        {/* Poliza de servicio CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mt-8 flex justify-center"
        >
          <Link
            href="/poliza-de-servicio"
            className="inline-flex items-center gap-2 rounded-full px-8 py-3 text-sm font-semibold transition-colors duration-200"
            style={{
              border: "1px solid #1B5FBB",
              color: "#00A7E1",
              fontFamily: "var(--font-dm-sans)",
            }}
          >
            Ver pólizas de servicio
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
