"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import Breadcrumb, { type BreadcrumbItem } from "./Breadcrumb";

export interface CategoryHeroProps {
  breadcrumbItems: BreadcrumbItem[];
  titulo: string;
  descripcion: string;
  imagen: string;
  casoDeUso: { titulo: string; descripcion: string };
  seriesCount: number;
}

export default function CategoryHero({
  breadcrumbItems,
  titulo,
  descripcion,
  imagen,
  casoDeUso,
  seriesCount,
}: CategoryHeroProps) {
  const prefersReducedMotion = useReducedMotion();

  const textMotion = {
    initial: prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
  };
  const imageMotion = {
    initial: prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: 20 },
    animate: { opacity: 1, x: 0 },
  };

  return (
    <div
      className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center rounded-2xl p-8 lg:p-12 mb-14"
      style={{
        background: "linear-gradient(135deg, var(--color-navy) 0%, var(--color-bg) 100%)",
        border: "1px solid var(--color-border)",
      }}
    >
      <motion.div
        className="order-2 lg:order-1"
        initial={textMotion.initial}
        animate={textMotion.animate}
        transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
      >
        <Breadcrumb items={breadcrumbItems} />

        <h1
          className="text-5xl uppercase leading-none text-cream mb-4"
          style={{ fontFamily: "var(--font-bebas-neue)" }}
        >
          {titulo}
        </h1>

        <p
          className="text-xs uppercase tracking-widest mb-4"
          style={{ color: "var(--color-accent)", fontFamily: "var(--font-dm-sans)" }}
        >
          {seriesCount} {seriesCount === 1 ? "SERIE DISPONIBLE" : "SERIES DISPONIBLES"}
        </p>

        <p
          className="text-lg mb-6"
          style={{ color: "rgba(240,244,255,0.80)", fontFamily: "var(--font-inter-var)" }}
        >
          {descripcion}
        </p>

        <div
          className="py-4 pr-4 pl-4"
          style={{
            borderLeft: "3px solid var(--color-accent)",
            background: "rgba(255,255,255,0.05)",
          }}
        >
          <p
            className="text-sm uppercase tracking-wide mb-2"
            style={{ color: "var(--color-accent)", fontFamily: "var(--font-dm-sans)" }}
          >
            {casoDeUso.titulo}
          </p>
          <p
            className="text-sm leading-relaxed"
            style={{ color: "rgba(240,244,255,0.70)", fontFamily: "var(--font-inter-var)" }}
          >
            {casoDeUso.descripcion}
          </p>
        </div>
      </motion.div>

      <motion.div
        className="order-1 lg:order-2 relative aspect-video w-full overflow-hidden rounded-xl"
        initial={imageMotion.initial}
        animate={imageMotion.animate}
        transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
      >
        <Image
          src={imagen}
          alt={titulo}
          fill
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 50vw"
          unoptimized
        />
      </motion.div>
    </div>
  );
}
