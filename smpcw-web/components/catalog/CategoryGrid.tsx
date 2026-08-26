"use client";

import { motion } from "framer-motion";
import ProductCard, { type ProductCardProps } from "./ProductCard";

type SeriesCardData = Omit<ProductCardProps, "category">;

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.05 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

export default function CategoryGrid({
  category,
  series,
}: {
  category: string;
  series: SeriesCardData[];
}) {
  return (
    <motion.div
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
    >
      {series.map((s) => (
        <motion.div key={s.id} variants={cardVariants}>
          <ProductCard category={category} {...s} />
        </motion.div>
      ))}
    </motion.div>
  );
}
