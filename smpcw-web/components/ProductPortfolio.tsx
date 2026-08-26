"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const products = [
  {
    category: "Impresoras Térmicas",
    slug: "impresoras",
    name: "IMPRESORAS ZEBRA",
    description: "Industriales, desktop y móviles",
    image: "/IMG/03_Printers/ats-portfolio-group-photography-product-en-us.png",
    alt: "Impresora térmica Zebra ZT610 operando en entorno industrial exigente",
    width: 3600,
    height: 2400,
  },
  {
    category: "Lectores RFID",
    slug: "rfid",
    name: "SOLUCIONES RFID",
    description: "Lectores fijos y portátiles",
    image: "/IMG/01_RFID/FXR90.png",
    alt: "Lector RFID Zebra ATR7000 rastreando contenedores retornables en planta automotriz",
    width: 3600,
    height: 2025,
  },
  {
    category: "Terminales Móviles",
    slug: "handhelds",
    name: "COMPUTADORAS MÓVILES",
    description: "Terminales robustas Android",
    image: "/IMG/02_Handhelds/handhelds.png",
    alt: "Empleado escaneando una caja con terminal móvil Zebra TC701",
    width: 3600,
    height: 2025,
  },
  {
    category: "Scanners",
    slug: "scanners",
    name: "ESCÁNERES",
    description: "Lectores 1D/2D para cualquier entorno",
    image: "/IMG/05_Scanners/DS3600XR/DS3600XR.png",
    alt: "Scanner Zebra DS3600XR para la industria",
    width: 3600,
    height: 2880,
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

export default function ProductPortfolio() {
  return (
    <section
      className="py-24"
      style={{ background: "#0A0C10" }}
      id="productos"
    >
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
            PORTAFOLIO
          </p>
          <h2
            className="text-[clamp(40px,5vw,64px)] uppercase leading-none text-cream"
            style={{ fontFamily: "var(--font-bebas-neue)" }}
          >
            PORTAFOLIO ZEBRA
          </h2>
        </motion.div>

        {/* Products grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {products.map((product) => (
            <motion.div key={product.slug} variants={cardVariants}>
              <Link
                href={`/productos/${product.slug}`}
                className="group glass-card p-5 flex flex-col cursor-pointer h-full"
                style={{ borderRadius: "20px" }}
              >
                {/* Square image area */}
                <div className="relative aspect-square w-full mb-4 overflow-hidden rounded-xl">
                  <Image
                    src={product.image}
                    alt={product.alt}
                    fill
                    className="object-contain product-glow"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                </div>

                {/* Text */}
                <div className="flex flex-col flex-1">
                  <span
                    className="text-[11px] uppercase tracking-widest mb-1"
                    style={{
                      fontFamily: "var(--font-dm-sans)",
                      color: "rgba(240,244,255,0.40)",
                    }}
                  >
                    {product.category}
                  </span>
                  <h3
                    className="text-[22px] uppercase leading-tight text-cream mb-1"
                    style={{ fontFamily: "var(--font-bebas-neue)" }}
                  >
                    {product.name}
                  </h3>
                  <p
                    className="text-[13px] leading-relaxed flex-1"
                    style={{
                      fontFamily: "var(--font-inter-var)",
                      color: "rgba(240,244,255,0.50)",
                    }}
                  >
                    {product.description}
                  </p>

                  <span
                    className="mt-4 text-[13px] font-medium transition-all duration-200 group-hover:underline"
                    style={{ color: "#1B5FBB", fontFamily: "var(--font-dm-sans)" }}
                  >
                    Ver modelos →
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
