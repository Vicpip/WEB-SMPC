"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Shield,
  Zap,
  Award,
  Target,
  Headphones,
  RefreshCw,
  Printer,
  Package,
  Settings,
  Mail,
  Phone,
  type LucideIcon,
} from "lucide-react";
import LogoMarquee from "./LogoMarquee";

interface Differentiator {
  Icon: LucideIcon;
  label: string;
}

const differentiators: Differentiator[] = [
  { Icon: Shield, label: "Soporte técnico certificado" },
  { Icon: Zap, label: "Respuesta rápida en CDMX y EDOMEX" },
  { Icon: Award, label: "Partner autorizado Zebra" },
];

interface Value {
  Icon: LucideIcon;
  title: string;
  description: string;
}

const values: Value[] = [
  {
    Icon: Target,
    title: "Soluciones a medida",
    description: "Analizamos tu operación antes de proponer equipo.",
  },
  {
    Icon: Headphones,
    title: "Soporte postventa",
    description: "No desaparecemos al cerrar la venta.",
  },
  {
    Icon: RefreshCw,
    title: "Actualización constante",
    description: "Certificaciones vigentes y productos actualizados.",
  },
];

interface Service {
  Icon: LucideIcon;
  title: string;
  description: string;
}

const services: Service[] = [
  {
    Icon: Printer,
    title: "Servicios técnicos",
    description:
      "Mantenimiento preventivo y correctivo de impresoras Zebra, con técnicos certificados y refacciones originales.",
  },
  {
    Icon: Package,
    title: "Venta de consumibles",
    description:
      "Etiquetas, ribbons y papel térmico con amplia variedad de medidas y características para cualquier aplicación.",
  },
  {
    Icon: Settings,
    title: "Soluciones de almacén",
    description:
      "Optimización de procesos mediante tecnología Zebra: RFID, lectores, terminales y software de gestión.",
  },
];

export default function NosotrosContent() {
  return (
    <>
      {/* ── Sección 1: Hero de página ────────────────────────── */}
      <section
        className="relative overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #0F1B3D 0%, #08090A 60%)",
          paddingTop: "120px",
          paddingBottom: "120px",
        }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at 80% 20%, rgba(0,167,225,0.12) 0%, transparent 60%)",
          }}
        />
        <div className="relative mx-auto max-w-[1440px] px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex flex-col items-center gap-6 text-center"
          >
            <div
              className="inline-flex items-center self-center rounded-full px-4 py-1.5 text-[11px] uppercase tracking-widest"
              style={{
                border: "1px solid #1B5FBB",
                background: "rgba(27,95,187,0.12)",
                color: "#00A7E1",
                fontFamily: "var(--font-dm-sans)",
              }}
            >
              Nuestra Empresa
            </div>

            <h1
              className="uppercase leading-none text-cream"
              style={{
                fontFamily: "var(--font-bebas-neue)",
                fontSize: "clamp(48px,8vw,80px)",
              }}
            >
              QUIÉNES SOMOS
            </h1>

            <p
              className="max-w-[560px] text-[18px] leading-relaxed"
              style={{
                fontFamily: "var(--font-inter-var)",
                color: "rgba(240,244,255,0.70)",
              }}
            >
              Partner autorizado Zebra Technologies en México
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Sección 2: Historia y misión ─────────────────────── */}
      <section className="py-24" style={{ background: "#08090A" }}>
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-16">
            {/* Columna izquierda */}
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
                Nuestra Historia
              </div>

              <h2
                className="uppercase leading-none text-cream"
                style={{
                  fontFamily: "var(--font-bebas-neue)",
                  fontSize: "clamp(32px,4.5vw,48px)",
                }}
              >
                MÁS DE 10 AÑOS
                <br />
                EN EL MERCADO
              </h2>

              <p
                className="text-[16px] leading-relaxed"
                style={{
                  fontFamily: "var(--font-inter-var)",
                  color: "rgba(240,244,255,0.70)",
                }}
              >
                Somos una empresa mexicana dedicada a la innovación con una
                perspectiva de mercado diferente. Brindamos soluciones
                integrales de excelencia en venta y posventa: hardware,
                software y servicios técnicos de mantenimiento preventivo
                para impresoras de código de barras, con asesoría
                personalizada por parte de ingenieros 100% certificados.
              </p>

              <p
                className="text-[16px] leading-relaxed"
                style={{
                  fontFamily: "var(--font-inter-var)",
                  color: "rgba(240,244,255,0.70)",
                }}
              >
                Somos Registered Partner de Zebra Technologies, lo que nos
                permite ofrecer acceso directo a productos, soporte técnico
                certificado y programas especiales para nuestros clientes.
              </p>
            </motion.div>

            {/* Columna derecha: logo */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden p-12"
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: "16px",
              }}
            >
              <Image
                src="/IMG/LOGO/logo_smp.png"
                alt="Servicios Main PC"
                width={400}
                height={267}
                style={{ objectFit: "contain" }}
                className="h-auto w-full max-w-[320px]"
              />
            </motion.div>
          </div>

          {/* Diferenciadores */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {differentiators.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1, ease: "easeOut" }}
                className="glass-card flex items-center gap-4 p-6"
              >
                <div
                  className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-xl"
                  style={{ background: "rgba(27,95,187,0.10)" }}
                >
                  <item.Icon
                    size={28}
                    style={{ color: "#00A7E1" }}
                    aria-hidden="true"
                  />
                </div>
                <span
                  className="text-[17px] uppercase leading-tight text-cream"
                  style={{ fontFamily: "var(--font-bebas-neue)" }}
                >
                  {item.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Sección 3: Nuestros servicios ─────────────────────── */}
      <section className="py-24" style={{ background: "#0F1B3D" }}>
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="mb-16 uppercase leading-none text-cream"
            style={{
              fontFamily: "var(--font-bebas-neue)",
              fontSize: "clamp(32px,4.5vw,48px)",
            }}
          >
            NUESTROS SERVICIOS
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15, ease: "easeOut" }}
                className="glass-card flex flex-col gap-4 p-6"
              >
                <div
                  className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-xl"
                  style={{ background: "rgba(27,95,187,0.10)" }}
                >
                  <service.Icon
                    size={28}
                    style={{ color: "#00A7E1" }}
                    aria-hidden="true"
                  />
                </div>
                <h3
                  className="text-[22px] uppercase leading-tight text-cream"
                  style={{ fontFamily: "var(--font-bebas-neue)" }}
                >
                  {service.title}
                </h3>
                <p
                  className="text-[15px] leading-relaxed"
                  style={{
                    fontFamily: "var(--font-inter-var)",
                    color: "rgba(240,244,255,0.60)",
                  }}
                >
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Sección 4: Valores / cómo trabajamos ─────────────── */}
      <section className="py-24" style={{ background: "#08090A" }}>
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="mb-16 uppercase leading-none text-cream"
            style={{
              fontFamily: "var(--font-bebas-neue)",
              fontSize: "clamp(32px,4.5vw,48px)",
            }}
          >
            CÓMO TRABAJAMOS
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, i) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15, ease: "easeOut" }}
                className="flex flex-col gap-4"
              >
                <value.Icon
                  size={40}
                  style={{ color: "#00A7E1" }}
                  aria-hidden="true"
                />
                <h3
                  className="text-[24px] uppercase leading-tight text-cream"
                  style={{ fontFamily: "var(--font-bebas-neue)" }}
                >
                  {value.title}
                </h3>
                <p
                  className="text-[15px] leading-relaxed"
                  style={{
                    fontFamily: "var(--font-inter-var)",
                    color: "rgba(240,244,255,0.60)",
                  }}
                >
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Sección 5: Clientes ──────────────────────────────── */}
      <section className="py-24" style={{ background: "#0F1B3D" }}>
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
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
              style={{
                fontFamily: "var(--font-bebas-neue)",
                fontSize: "clamp(28px,4vw,40px)",
              }}
            >
              EMPRESAS QUE HAN CONFIADO EN NOSOTROS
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

      {/* ── Sección 6: Contacto rápido ────────────────────────── */}
      <section className="py-24" style={{ background: "#08090A" }}>
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex flex-col items-center gap-8 p-10 sm:p-14"
            style={{
              background: "rgba(27,95,187,0.08)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: "16px",
            }}
          >
            <h3
              className="text-center uppercase leading-none text-cream"
              style={{
                fontFamily: "var(--font-bebas-neue)",
                fontSize: "clamp(24px,3.5vw,32px)",
              }}
            >
              CONTÁCTANOS DIRECTAMENTE
            </h3>

            <div className="flex flex-col sm:flex-row items-center gap-8 sm:gap-16">
              <a
                href="mailto:ventas@mainservicepc.com"
                className="flex items-center gap-3 transition-colors duration-200"
                style={{
                  color: "rgba(240,244,255,0.80)",
                  fontFamily: "var(--font-inter-var)",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.color = "#00A7E1";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.color =
                    "rgba(240,244,255,0.80)";
                }}
              >
                <Mail size={20} style={{ color: "#00A7E1" }} aria-hidden="true" />
                <span className="text-[16px]">ventas@mainservicepc.com</span>
              </a>

              <a
                href="tel:+5215517834605"
                className="flex items-center gap-3 transition-colors duration-200"
                style={{
                  color: "rgba(240,244,255,0.80)",
                  fontFamily: "var(--font-inter-var)",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.color = "#00A7E1";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.color =
                    "rgba(240,244,255,0.80)";
                }}
              >
                <Phone size={20} style={{ color: "#00A7E1" }} aria-hidden="true" />
                <span className="text-[16px]">55 1783 4605</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Sección 7: CTA final ──────────────────────────────── */}
      <section
        className="py-24"
        style={{
          background:
            "linear-gradient(135deg, #1B5FBB 0%, #14488f 100%)",
        }}
      >
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex flex-col items-center gap-6 text-center"
          >
            <h2
              className="uppercase leading-none text-cream"
              style={{
                fontFamily: "var(--font-bebas-neue)",
                fontSize: "clamp(32px,5vw,56px)",
              }}
            >
              ¿LISTO PARA OPTIMIZAR TU OPERACIÓN?
            </h2>
            <p
              className="max-w-[560px] text-[16px] leading-relaxed"
              style={{
                fontFamily: "var(--font-inter-var)",
                color: "rgba(240,244,255,0.85)",
              }}
            >
              Cuéntanos tu reto y te proponemos la solución Zebra ideal.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
              <Link
                href="/#cotizar"
                className="inline-flex items-center justify-center rounded-full px-7 py-3 text-[14px] uppercase tracking-wide transition-colors duration-200"
                style={{
                  background: "#08090A",
                  color: "#F0F4FF",
                  fontFamily: "var(--font-dm-sans)",
                }}
              >
                Solicitar cotización
              </Link>
              <Link
                href="/productos"
                className="inline-flex items-center justify-center rounded-full px-7 py-3 text-[14px] uppercase tracking-wide transition-colors duration-200"
                style={{
                  border: "1px solid rgba(240,244,255,0.5)",
                  color: "#F0F4FF",
                  background: "transparent",
                  fontFamily: "var(--font-dm-sans)",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.background =
                    "rgba(255,255,255,0.10)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.background =
                    "transparent";
                }}
              >
                Ver nuestros productos
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
