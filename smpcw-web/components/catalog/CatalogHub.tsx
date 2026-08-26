"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

export interface CategoryCardData {
  slug: string;
  label: string;
  description: string;
  count: number;
  icon: ReactNode;
}

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

export default function CatalogHub({ categories }: { categories: CategoryCardData[] }) {
  return (
    <>
      {/* Hero */}
      <section
        className="pt-40 pb-20 hero-gradient"
        style={{ background: "linear-gradient(180deg, var(--color-navy) 0%, #08090A 70%)" }}
      >
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <p
              className="text-[12px] uppercase tracking-widest mb-3"
              style={{ fontFamily: "var(--font-dm-sans)", color: "#00A7E1" }}
            >
              CATÁLOGO
            </p>
            <h1
              className="text-[clamp(40px,6vw,72px)] uppercase leading-none text-cream mb-4"
              style={{ fontFamily: "var(--font-bebas-neue)" }}
            >
              CATÁLOGO DE PRODUCTOS
            </h1>
            <p
              className="text-[16px] max-w-2xl"
              style={{ color: "rgba(240,244,255,0.60)", fontFamily: "var(--font-inter-var)" }}
            >
              Soluciones Zebra Technologies para empresas en México
            </p>
          </motion.div>
        </div>
      </section>

      {/* Categories grid */}
      <section className="py-20" style={{ background: "#08090A" }}>
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {categories.map((cat) => (
              <motion.div key={cat.slug} variants={cardVariants}>
                <Link
                  href={`/productos/${cat.slug}`}
                  className="glass-card p-8 flex flex-col h-full cursor-pointer group"
                  style={{ borderRadius: "20px" }}
                >
                  <div className="mb-5">{cat.icon}</div>
                  <h2
                    className="text-[32px] uppercase leading-tight text-cream mb-2"
                    style={{ fontFamily: "var(--font-bebas-neue)" }}
                  >
                    {cat.label}
                  </h2>
                  <p
                    className="text-[14px] mb-6 flex-1"
                    style={{ color: "rgba(240,244,255,0.60)", fontFamily: "var(--font-inter-var)" }}
                  >
                    {cat.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span
                      className="text-[12px] uppercase tracking-widest"
                      style={{ color: "rgba(240,244,255,0.40)", fontFamily: "var(--font-dm-sans)" }}
                    >
                      {cat.count} {cat.count === 1 ? "serie disponible" : "series disponibles"}
                    </span>
                    <span
                      className="text-[16px] font-medium transition-transform duration-200 group-hover:translate-x-1"
                      style={{ color: "#1B5FBB" }}
                      aria-hidden="true"
                    >
                      →
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
}
