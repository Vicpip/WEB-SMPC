"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import LogoMarquee from "./LogoMarquee";

const stats = [
  { value: "10+", label: "Años de experiencia" },
  { value: "Partner", label: "Autorizado Zebra" },
  { value: "CDMX", label: "+ Zona Metropolitana" },
];

export default function AboutUs() {
  return (
    <section className="py-24" style={{ background: "#0F1B3D" }} id="nosotros">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        {/* ── Bloque 1: Quiénes somos ─────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-20">
          {/* Texto */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex flex-col gap-6"
          >
            <div
              className="inline-flex items-center self-start rounded-full px-4 py-1.5 text-[11px] uppercase tracking-widest"
              style={{
                border: "1px solid #1B5FBB",
                background: "rgba(27,95,187,0.12)",
                color: "#00A7E1",
                fontFamily: "var(--font-dm-sans)",
              }}
            >
              Nosotros
            </div>

            <h2
              className="uppercase leading-none text-cream"
              style={{
                fontFamily: "var(--font-bebas-neue)",
                fontSize: "clamp(36px,5vw,64px)",
              }}
            >
              MÁS DE 10 AÑOS
              <br />
              CONECTANDO INDUSTRIAS
            </h2>

            <p
              className="text-[16px] leading-relaxed max-w-[520px]"
              style={{
                fontFamily: "var(--font-inter-var)",
                color: "rgba(240,244,255,0.70)",
              }}
            >
              Somos una empresa mexicana especializada en soluciones Zebra
              Technologies, con sede en Tultitlán, Estado de México. Damos
              cobertura a CDMX y la zona metropolitana con un equipo técnico
              certificado en hardware, software e integración de sistemas
              Zebra.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1, ease: "easeOut" }}
                  className="flex flex-col gap-1 rounded-xl px-4 py-4"
                  style={{
                    border: "1px solid rgba(255,255,255,0.08)",
                    background: "rgba(255,255,255,0.03)",
                  }}
                >
                  <span
                    className="text-[48px] leading-none"
                    style={{
                      fontFamily: "var(--font-bebas-neue)",
                      color: "#00A7E1",
                    }}
                  >
                    {stat.value}
                  </span>
                  <span
                    className="text-[13px] uppercase tracking-wider"
                    style={{
                      fontFamily: "var(--font-inter-var)",
                      color: "rgba(240,244,255,0.60)",
                    }}
                  >
                    {stat.label}
                  </span>
                </motion.div>
              ))}
            </div>

            <Link
              href="/nosotros"
              className="inline-flex items-center gap-2 self-start rounded-full px-5 py-2.5 text-[14px] uppercase tracking-wide transition-colors duration-200"
              style={{
                border: "1px solid #1B5FBB",
                color: "#00A7E1",
                fontFamily: "var(--font-dm-sans)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.background =
                  "rgba(27,95,187,0.15)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.background =
                  "transparent";
              }}
            >
              Conoce más sobre nosotros
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </motion.div>

          {/* Imagen */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="relative aspect-[4/3] w-full overflow-hidden"
            style={{ borderRadius: "16px" }}
          >
            <Image
              src="/IMG/09_Industries/warehouse/atr7000-vehicle-passthrough-photography-lifestyle.jpg"
              alt="Almacen con soluciones Zebra Technologies"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div
              className="absolute inset-0"
              style={{ background: "rgba(8,9,10,0.2)" }}
            />
          </motion.div>
        </div>

        {/* Divider */}
        <div
          className="mb-20"
          style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}
        />

        {/* ── Bloque 2: Clientes ──────────────────────────────── */}
        <div className="flex flex-col gap-4 mb-10">
          <div
            className="inline-flex items-center self-start rounded-full px-4 py-1.5 text-[11px] uppercase tracking-widest"
            style={{
              border: "1px solid #1B5FBB",
              background: "rgba(27,95,187,0.12)",
              color: "#00A7E1",
              fontFamily: "var(--font-dm-sans)",
            }}
          >
            Clientes
          </div>
          <h3
            className="uppercase leading-none text-cream"
            style={{ fontFamily: "var(--font-bebas-neue)", fontSize: "clamp(28px,4vw,40px)" }}
          >
            EMPRESAS QUE CONFÍAN EN NOSOTROS
          </h3>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <LogoMarquee />
        </motion.div>
      </div>
    </section>
  );
}
