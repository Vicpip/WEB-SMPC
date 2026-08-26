"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Download,
  CalendarCheck,
  Phone,
  Wrench,
  FileText,
  Monitor,
  Shield,
  MapPin,
  Plane,
  BarChart2,
  ClipboardList,
  History,
  Bell,
  CheckCircle,
  type LucideIcon,
} from "lucide-react";

const PDF_PATH =
  "/pdf_zebra/POLIZAS DE SERVICIO - SERVICIOS MAIN PC.pdf";

interface PlanItem {
  Icon: LucideIcon;
  title: string;
  description: string;
}

const planItems: PlanItem[] = [
  {
    Icon: CalendarCheck,
    title: "Visitas Preventivas",
    description:
      "4 visitas anuales programadas (cada 3 meses): limpieza, calibración de cabezal y rodillos, verificación de sensores y prueba de impresión.",
  },
  {
    Icon: Phone,
    title: "Soporte Telefónico y Remoto",
    description:
      "Atención Lunes a Viernes 9:00–18:00 h para diagnóstico de fallas, configuración de drivers, ZPL y orientación técnica inmediata.",
  },
  {
    Icon: Wrench,
    title: "Visitas Correctivas Ilimitadas",
    description:
      "Si el soporte remoto no resuelve la falla, enviamos al técnico sin costo adicional de mano de obra. Respuesta en 24–48 horas hábiles.",
  },
  {
    Icon: FileText,
    title: "Reporte Digital por Visita",
    description:
      "Cada visita genera automáticamente un reporte PDF con folio único, fotografías de evidencia y firma digital del técnico y del cliente.",
  },
  {
    Icon: Monitor,
    title: "Portal Digital de Cliente",
    description:
      "Acceso a tu historial de servicios, KPIs de disponibilidad, reportes descargables y alertas de próxima visita.",
  },
];

interface Brand {
  title: string;
  description: string;
}

const brands: Brand[] = [
  {
    title: "Zebra Technologies",
    description:
      "ZT, ZD, ZQ, ZP y todas las series industriales y de escritorio",
  },
  {
    title: "Honeywell / Intermec",
    description: "PC42, PX4, PM45 y familias industriales Honeywell",
  },
  {
    title: "Otras marcas",
    description:
      "Evaluación técnica previa para impresoras industriales de otras marcas",
  },
];

interface PortalModule {
  Icon: LucideIcon;
  title: string;
  description: string;
}

const portalModules: PortalModule[] = [
  {
    Icon: BarChart2,
    title: "Estadísticas e indicadores",
    description:
      "Dashboard con KPIs: visitas realizadas, disponibilidad del equipo y fallas recurrentes por modelo.",
  },
  {
    Icon: ClipboardList,
    title: "Reportes de servicio",
    description:
      "Consulta y descarga todos los reportes con evidencia fotográfica y firma digital del cliente.",
  },
  {
    Icon: History,
    title: "Historial por equipo",
    description:
      "Registro completo de intervenciones por número de serie — sabe exactamente qué se hizo y cuándo.",
  },
  {
    Icon: Bell,
    title: "Trazabilidad de póliza",
    description:
      "Seguimiento de cada visita: pendiente, en proceso o completada. Alertas automáticas de próxima visita.",
  },
];

const conditions: string[] = [
  "Vigencia anual renovable con 30 días de anticipación al vencimiento",
  "Visitas preventivas coordinadas con mínimo 5 días hábiles de anticipación",
  "Visitas correctivas atendidas en 24–48 horas hábiles",
  "Garantía de 30 días en refacciones instaladas durante servicio correctivo",
  "El cliente debe proveer acceso al equipo y un responsable técnico durante la visita",
  "Equipos con daños por mal uso sujetos a evaluación técnica previa",
];

const eyebrowStyle = {
  border: "1px solid #1B5FBB",
  background: "rgba(27,95,187,0.12)",
  color: "#00A7E1",
  fontFamily: "var(--font-dm-sans)",
} as const;

export default function PolizaContent() {
  return (
    <>
      {/* ── Sección 1: Hero ───────────────────────────────────── */}
      <section
        className="relative overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #0F1B3D 0%, #08090A 70%)",
          paddingTop: "140px",
          paddingBottom: "100px",
        }}
      >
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
              style={eyebrowStyle}
            >
              Pólizas de Servicio
            </div>

            <h1
              className="uppercase leading-none text-cream whitespace-pre-line"
              style={{
                fontFamily: "var(--font-bebas-neue)",
                fontSize: "clamp(44px,7vw,72px)",
              }}
            >
              {"PROTEGE TUS EQUIPOS\nCON UNA PÓLIZA ANUAL"}
            </h1>

            <p
              className="max-w-[640px] text-[16px] leading-relaxed"
              style={{
                fontFamily: "var(--font-inter-var)",
                color: "rgba(240,244,255,0.70)",
              }}
            >
              Mantenimiento preventivo y correctivo para impresoras Zebra,
              Honeywell e Intermec. Técnicos certificados en CDMX, Zona
              Metropolitana y servicio foráneo bajo cotización.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
              <Link
                href="/#contacto"
                className="inline-flex items-center justify-center rounded-full px-7 py-3 text-[14px] uppercase tracking-wide text-white transition-opacity duration-200 hover:opacity-90"
                style={{ background: "#1B5FBB", fontFamily: "var(--font-dm-sans)" }}
              >
                Solicitar cotización
              </Link>
              <a
                href={encodeURI(PDF_PATH)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 justify-center rounded-full px-7 py-3 text-[14px] uppercase tracking-wide transition-colors duration-200"
                style={{
                  border: "1px solid rgba(240,244,255,0.40)",
                  color: "#F0F4FF",
                  fontFamily: "var(--font-dm-sans)",
                }}
              >
                <Download size={16} aria-hidden="true" />
                Descargar información
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Sección 2: Qué incluye la póliza ──────────────────── */}
      <section className="py-24" style={{ background: "#08090A" }}>
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="mb-14"
          >
            <div
              className="inline-flex items-center self-start rounded-full px-4 py-1.5 text-[11px] uppercase tracking-widest mb-4"
              style={eyebrowStyle}
            >
              Plan de Servicio
            </div>
            <h2
              className="uppercase leading-none text-cream"
              style={{
                fontFamily: "var(--font-bebas-neue)",
                fontSize: "clamp(32px,4.5vw,48px)",
              }}
            >
              TODO LO QUE NECESITAS EN UNA SOLA PÓLIZA
            </h2>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
          >
            {planItems.map((item) => (
              <motion.div
                key={item.title}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
                }}
                className="glass-card p-6 flex flex-col gap-4"
              >
                <div
                  className="flex items-center justify-center w-14 h-14 rounded-xl flex-shrink-0"
                  style={{ background: "rgba(27,95,187,0.10)" }}
                >
                  <item.Icon size={28} style={{ color: "#00A7E1" }} aria-hidden="true" />
                </div>
                <h3
                  className="text-[22px] uppercase leading-tight text-cream"
                  style={{ fontFamily: "var(--font-bebas-neue)" }}
                >
                  {item.title}
                </h3>
                <p
                  className="text-[14px] leading-relaxed"
                  style={{
                    fontFamily: "var(--font-inter-var)",
                    color: "rgba(240,244,255,0.60)",
                  }}
                >
                  {item.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Sección 3: Equipos cubiertos ──────────────────────── */}
      <section className="py-24" style={{ background: "#0F1B3D" }}>
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="mb-14"
          >
            <div
              className="inline-flex items-center self-start rounded-full px-4 py-1.5 text-[11px] uppercase tracking-widest mb-4"
              style={eyebrowStyle}
            >
              Cobertura
            </div>
            <h2
              className="uppercase leading-none text-cream"
              style={{
                fontFamily: "var(--font-bebas-neue)",
                fontSize: "clamp(32px,4.5vw,48px)",
              }}
            >
              MARCAS Y EQUIPOS QUE ATENDEMOS
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Columna izquierda: marcas */}
            <motion.div
              className="flex flex-col gap-6"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
            >
              {brands.map((brand) => (
                <motion.div
                  key={brand.title}
                  variants={{
                    hidden: { opacity: 0, y: 30 },
                    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
                  }}
                  className="glass-card p-6 flex items-start gap-4"
                >
                  <div
                    className="flex items-center justify-center w-14 h-14 rounded-xl flex-shrink-0"
                    style={{ background: "rgba(27,95,187,0.10)" }}
                  >
                    <Shield size={28} style={{ color: "#00A7E1" }} aria-hidden="true" />
                  </div>
                  <div>
                    <h3
                      className="text-[20px] uppercase leading-tight text-cream mb-1"
                      style={{ fontFamily: "var(--font-bebas-neue)" }}
                    >
                      {brand.title}
                    </h3>
                    <p
                      className="text-[14px] leading-relaxed"
                      style={{
                        fontFamily: "var(--font-inter-var)",
                        color: "rgba(240,244,255,0.60)",
                      }}
                    >
                      {brand.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Columna derecha: cobertura geográfica */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="flex flex-col gap-4"
              style={{
                background: "rgba(27,95,187,0.08)",
                border: "1px solid rgba(27,95,187,0.25)",
                borderRadius: "16px",
                padding: "32px",
              }}
            >
              <MapPin size={32} style={{ color: "#00A7E1" }} aria-hidden="true" />
              <h3
                className="uppercase leading-tight text-cream"
                style={{ fontFamily: "var(--font-bebas-neue)", fontSize: "28px" }}
              >
                Cobertura geográfica
              </h3>
              <p
                className="text-[15px] leading-relaxed"
                style={{
                  fontFamily: "var(--font-inter-var)",
                  color: "rgba(240,244,255,0.70)",
                }}
              >
                Servicio en sitio en CDMX y Zona Metropolitana
              </p>

              <div style={{ borderTop: "1px solid rgba(255,255,255,0.10)" }} className="my-2" />

              <div className="flex items-center gap-2">
                <Plane size={20} style={{ color: "#00A7E1" }} aria-hidden="true" />
                <span
                  className="text-[15px] uppercase tracking-wide text-cream"
                  style={{ fontFamily: "var(--font-dm-sans)" }}
                >
                  Servicio foráneo disponible
                </span>
              </div>
              <p
                className="text-[14px] leading-relaxed"
                style={{
                  fontFamily: "var(--font-inter-var)",
                  color: "rgba(240,244,255,0.60)",
                }}
              >
                Atendemos plantas y almacenes fuera de la ZMVM bajo
                cotización individual. Hemos dado servicio en múltiples
                estados de la República.
              </p>

              <Link
                href="/#contacto"
                className="inline-flex items-center justify-center self-start rounded-full px-6 py-2.5 text-[13px] uppercase tracking-wide transition-colors duration-200 mt-2"
                style={{
                  border: "1px solid #00A7E1",
                  color: "#00A7E1",
                  fontFamily: "var(--font-dm-sans)",
                }}
              >
                Consultar servicio foráneo
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Sección 4: Portal digital ─────────────────────────── */}
      <section className="py-24" style={{ background: "#08090A" }}>
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Columna izquierda: contenido */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="mb-14"
              >
                <div
                  className="inline-flex items-center self-start rounded-full px-4 py-1.5 text-[11px] uppercase tracking-widest mb-4"
                  style={eyebrowStyle}
                >
                  Transparencia Total
                </div>
                <h2
                  className="uppercase leading-none text-cream mb-4"
                  style={{
                    fontFamily: "var(--font-bebas-neue)",
                    fontSize: "clamp(32px,4.5vw,48px)",
                  }}
                >
                  PORTAL DIGITAL DE CLIENTES
                </h2>
                <p
                  className="text-[16px] leading-relaxed"
                  style={{
                    fontFamily: "var(--font-inter-var)",
                    color: "rgba(240,244,255,0.70)",
                  }}
                >
                  Con tu póliza activa tienes acceso a un sistema web donde
                  puedes visualizar en tiempo real el estatus e historial de
                  todos tus equipos.
                </p>
              </motion.div>

              <motion.div
                className="grid grid-cols-1 sm:grid-cols-2 gap-6"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
              >
                {portalModules.map((mod) => (
                  <motion.div
                    key={mod.title}
                    variants={{
                      hidden: { opacity: 0, y: 30 },
                      visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
                    }}
                    className="glass-card p-6 flex flex-col gap-4"
                  >
                    <div
                      className="flex items-center justify-center w-14 h-14 rounded-xl flex-shrink-0"
                      style={{ background: "rgba(27,95,187,0.10)" }}
                    >
                      <mod.Icon size={28} style={{ color: "#00A7E1" }} aria-hidden="true" />
                    </div>
                    <h3
                      className="text-[20px] uppercase leading-tight text-cream"
                      style={{ fontFamily: "var(--font-bebas-neue)" }}
                    >
                      {mod.title}
                    </h3>
                    <p
                      className="text-[14px] leading-relaxed"
                      style={{
                        fontFamily: "var(--font-inter-var)",
                        color: "rgba(240,244,255,0.60)",
                      }}
                    >
                      {mod.description}
                    </p>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            {/* Columna derecha: showcase del portal */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="relative"
            >
              <div
                className="inline-flex items-center gap-2 absolute top-4 left-4 z-10 rounded-full px-3 py-1 text-[11px] uppercase tracking-widest"
                style={{
                  background: "rgba(0,0,0,0.70)",
                  color: "#4ADE80",
                  fontFamily: "var(--font-dm-sans)",
                }}
              >
                <span
                  className="inline-block w-2 h-2 rounded-full animate-pulse"
                  style={{ background: "#4ADE80" }}
                  aria-hidden="true"
                />
                Portal en Vivo
              </div>

              <Image
                src="/IMG/portal/dashboard.png"
                alt="Dashboard del portal digital de clientes"
                width={960}
                height={600}
                unoptimized
                className="w-full h-auto relative"
                style={{
                  borderRadius: "12px",
                  border: "1px solid rgba(255,255,255,0.10)",
                  boxShadow: "0 24px 48px rgba(0,0,0,0.5)",
                }}
              />
              <Image
                src="/IMG/portal/detalle_impresora.png"
                alt="Detalle de historial de impresora en el portal digital"
                width={960}
                height={600}
                unoptimized
                className="w-full h-auto relative"
                style={{
                  marginTop: "-40px",
                  marginLeft: "24px",
                  width: "calc(100% - 24px)",
                  borderRadius: "12px",
                  border: "1px solid rgba(255,255,255,0.10)",
                  boxShadow: "0 24px 48px rgba(0,0,0,0.5)",
                }}
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Sección 5: Condiciones clave ──────────────────────── */}
      <section className="py-24" style={{ background: "#0F1B3D" }}>
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="mb-12 uppercase leading-none text-cream"
            style={{
              fontFamily: "var(--font-bebas-neue)",
              fontSize: "clamp(32px,4.5vw,48px)",
            }}
          >
            CONDICIONES GENERALES
          </motion.h2>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }}
          >
            {conditions.map((condition) => (
              <motion.div
                key={condition}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
                }}
                className="flex items-start gap-3"
              >
                <CheckCircle
                  size={22}
                  style={{ color: "#00A7E1", flexShrink: 0, marginTop: "2px" }}
                  aria-hidden="true"
                />
                <p
                  className="text-[15px] leading-relaxed"
                  style={{
                    fontFamily: "var(--font-inter-var)",
                    color: "rgba(240,244,255,0.75)",
                  }}
                >
                  {condition}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Sección 6: CTA final ──────────────────────────────── */}
      <section
        className="py-24"
        style={{ background: "linear-gradient(135deg, #1B5FBB 0%, #0F1B3D 100%)" }}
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
              ¿LISTO PARA PROTEGER TUS IMPRESORAS?
            </h2>
            <p
              className="max-w-[560px] text-[16px] leading-relaxed"
              style={{
                fontFamily: "var(--font-inter-var)",
                color: "rgba(240,244,255,0.85)",
              }}
            >
              Un técnico especializado elaborará una propuesta
              personalizada según el inventario de equipos de tu empresa.
              Sin costo ni compromiso.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
              <Link
                href="/#contacto"
                className="inline-flex items-center justify-center rounded-full px-7 py-3 text-[14px] uppercase tracking-wide transition-colors duration-200"
                style={{
                  background: "#F0F4FF",
                  color: "#1B5FBB",
                  fontFamily: "var(--font-dm-sans)",
                }}
              >
                Solicitar propuesta
              </Link>
              <a
                href={encodeURI(PDF_PATH)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 justify-center rounded-full px-7 py-3 text-[14px] uppercase tracking-wide transition-colors duration-200"
                style={{
                  border: "1px solid rgba(255,255,255,0.40)",
                  color: "#F0F4FF",
                  fontFamily: "var(--font-dm-sans)",
                }}
              >
                <Download size={16} aria-hidden="true" />
                Descargar información completa
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
