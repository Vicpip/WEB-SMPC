"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const industries = [
  {
    category: "Manufactura",
    color: "#1B5FBB",
    title: "Manufactura e Inspección",
    description:
      "Trazabilidad de componentes, control de calidad en línea e inspección automatizada con tecnología Zebra de alto rendimiento.",
    image:
      "/IMG/09_Industries/manufacturing/rfd90-photography-website-blog-long-range-tc26-manufacturing-plant-floor-part-rfid-1280x720.jpg",
    alt: "Solución Zebra en planta de manufactura con lector RFID RFD90",
    width: 1280,
    height: 720,
    href: "/soluciones/manufactura",
  },
  {
    category: "Almacén y Logística",
    color: "#00A7E1",
    title: "Almacén y Logística",
    description:
      "Control de inventario en tiempo real, trazabilidad de pallets y flujos de mercancía con lectores RFID ATR7000 y terminales TC701.",
    image:
      "/IMG/09_Industries/warehouse/tc701-gun-photography-website-warehouse-cross-docking-pallet-1x1.jpg",
    alt: "Terminal Zebra TC701 en almacén para cross-docking de pallets",
    width: 3600,
    height: 3600,
    href: "/soluciones/almacen",
  },
  {
    category: "Retail",
    color: "#1B5FBB",
    title: "Retail y Punto de Venta",
    description:
      "Agiliza tus cajas, mejora la experiencia del cliente y gestiona tu inventario con soluciones Zebra para retail moderno.",
    image:
      "/IMG/09_Industries/retail/retail-photography-lifestyle-tc501-rfid-shopping-cart-compliance.jpg",
    alt: "Terminal Zebra TC501 en carrito de compras para cumplimiento RFID en retail",
    width: 3600,
    height: 2400,
    href: "/soluciones/retail",
  },
];

export default function IndustrySolutions() {
  return (
    <section
      className="py-24"
      style={{ background: "#08090A" }}
      id="soluciones"
    >
      <span id="industrias" className="sr-only" aria-hidden="true" />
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
            style={{
              fontFamily: "var(--font-dm-sans)",
              color: "#00A7E1",
            }}
          >
            SOLUCIONES
          </p>
          <h2
            className="text-[clamp(40px,5vw,64px)] uppercase leading-none text-cream"
            style={{ fontFamily: "var(--font-bebas-neue)" }}
          >
            PARA TU INDUSTRIA
          </h2>
        </motion.div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {industries.map((ind, i) => (
            <motion.div
              key={ind.category}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15, ease: "easeOut" }}
              whileHover={{ y: -4 }}
              className="glass-card overflow-hidden cursor-pointer"
              style={{ borderRadius: "20px" }}
            >
              {/* Image */}
              <div className="relative h-60 overflow-hidden rounded-xl mx-3 mt-3">
                <Image
                  src={ind.image}
                  alt={ind.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>

              {/* Body */}
              <div className="p-6">
                {/* Badge */}
                <span
                  className="inline-block rounded-full px-3 py-1 text-[11px] uppercase tracking-widest mb-3"
                  style={{
                    fontFamily: "var(--font-dm-sans)",
                    background: `rgba(${ind.color === "#1B5FBB" ? "27,95,187" : "0,167,225"},0.15)`,
                    color: ind.color,
                    border: `1px solid ${ind.color}40`,
                  }}
                >
                  {ind.category}
                </span>

                <h3
                  className="text-[28px] uppercase leading-tight text-cream mb-3"
                  style={{ fontFamily: "var(--font-bebas-neue)" }}
                >
                  {ind.title}
                </h3>

                <p
                  className="text-[14px] leading-relaxed mb-4"
                  style={{
                    fontFamily: "var(--font-inter-var)",
                    color: "rgba(240,244,255,0.60)",
                  }}
                >
                  {ind.description}
                </p>

                <Link
                  href={ind.href}
                  className="cursor-pointer text-[14px] font-medium transition-all duration-200 hover:underline"
                  style={{ color: "#00A7E1", fontFamily: "var(--font-dm-sans)" }}
                >
                  Ver solución →
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
