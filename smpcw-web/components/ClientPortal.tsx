"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle, ExternalLink } from "lucide-react";

const bullets = [
  "Dashboard con KPIs de disponibilidad por equipo",
  "Historial completo de intervenciones por número de serie",
  "Reportes PDF con evidencia fotográfica y firma digital",
  "Alertas automáticas de próxima visita preventiva",
];

export default function ClientPortal() {
  return (
    <section style={{ background: "#08090A", padding: "100px 0" }}>
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-[40%_60%] gap-16 items-center">
          {/* Left column — text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <span
              className="inline-block rounded-full px-4 py-1.5 text-[12px] uppercase tracking-widest mb-5"
              style={{
                fontFamily: "var(--font-dm-sans)",
                color: "#00A7E1",
                background: "rgba(0,167,225,0.10)",
                border: "1px solid rgba(0,167,225,0.30)",
              }}
            >
              PORTAL DE CLIENTES
            </span>
            <h2
              className="uppercase leading-none text-cream mb-6 text-[36px] lg:text-[56px]"
              style={{ fontFamily: "var(--font-bebas-neue)" }}
            >
              VISIBILIDAD TOTAL
              <br />
              DE TUS EQUIPOS
            </h2>
            <p
              className="text-[16px] leading-relaxed mb-8"
              style={{
                fontFamily: "var(--font-inter-var)",
                color: "rgba(240,244,255,0.60)",
              }}
            >
              Con tu póliza de mantenimiento activa, accedes a un portal web
              exclusivo donde puedes monitorear el estado de todas tus impresoras,
              consultar el historial de servicios y descargar reportes con firma
              digital — en tiempo real, desde cualquier dispositivo.
            </p>
            <ul className="flex flex-col gap-3 mb-10">
              {bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-3">
                  <CheckCircle
                    size={16}
                    style={{ color: "#00A7E1", marginTop: "3px", flexShrink: 0 }}
                    aria-hidden="true"
                  />
                  <span
                    className="text-[14px] leading-relaxed"
                    style={{
                      fontFamily: "var(--font-inter-var)",
                      color: "rgba(240,244,255,0.70)",
                    }}
                  >
                    {bullet}
                  </span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/poliza-de-servicio"
                className="inline-flex items-center gap-2 rounded-full px-8 py-3 text-sm font-semibold text-white cursor-pointer transition-opacity hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-primary"
                style={{ background: "#1B5FBB", fontFamily: "var(--font-dm-sans)" }}
              >
                Ver pólizas de servicio
              </Link>
              <a
                href="https://clientes.mainservicepc.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full px-8 py-3 text-sm font-semibold cursor-pointer transition-colors duration-200"
                style={{
                  border: "1px solid #1B5FBB",
                  color: "#00A7E1",
                  fontFamily: "var(--font-dm-sans)",
                }}
              >
                Acceder al portal
                <ExternalLink size={16} aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          {/* Right column — floating screenshots */}
          <div className="relative h-[480px]">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
              className="absolute top-0 left-0"
              style={{ width: "90%" }}
            >
              <div
                className="relative overflow-hidden"
                style={{
                  borderRadius: "12px",
                  boxShadow: "0 24px 48px rgba(0,0,0,0.5)",
                  border: "1px solid rgba(255,255,255,0.10)",
                }}
              >
                <Image
                  src="/IMG/portal/dashboard.png"
                  alt="Dashboard del portal de clientes con KPIs de disponibilidad"
                  width={900}
                  height={600}
                  unoptimized
                  style={{ width: "100%", height: "auto", display: "block" }}
                />
                <div
                  className="absolute flex items-center gap-2 rounded-full px-3 py-1"
                  style={{
                    top: "12px",
                    left: "12px",
                    background: "rgba(0,0,0,0.75)",
                  }}
                >
                  <span
                    className="animate-pulse rounded-full"
                    style={{ width: "8px", height: "8px", background: "#4ADE80" }}
                    aria-hidden="true"
                  />
                  <span
                    className="text-[11px] uppercase tracking-widest text-cream"
                    style={{ fontFamily: "var(--font-dm-sans)" }}
                  >
                    PORTAL EN VIVO
                  </span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.25, ease: "easeOut" }}
              className="absolute bottom-0 right-0"
              style={{ width: "75%" }}
            >
              <Image
                src="/IMG/portal/detalle_impresora.png"
                alt="Detalle de historial y estado de una impresora en el portal"
                width={750}
                height={500}
                unoptimized
                style={{
                  width: "100%",
                  height: "auto",
                  display: "block",
                  borderRadius: "12px",
                  boxShadow: "0 24px 48px rgba(0,0,0,0.5)",
                  border: "1px solid rgba(255,255,255,0.10)",
                }}
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
