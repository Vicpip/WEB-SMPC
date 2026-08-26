import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import ModelBadge from "./ModelBadge";

export interface ProductCardProps {
  category: string;
  id: string;
  nombre: string;
  modelos: string[];
  tagline: string;
  caracteristicasClave: string[];
  imageSrc: string | null;
  pdfDisponible: boolean;
}

export default function ProductCard({
  category,
  id,
  nombre,
  modelos,
  tagline,
  caracteristicasClave,
  imageSrc,
  pdfDisponible,
}: ProductCardProps) {
  return (
    <div
      className="glass-card p-5 flex flex-col h-full"
      style={{ borderRadius: "20px" }}
    >
      {/* Image or placeholder */}
      <div className="relative aspect-[16/10] w-full mb-4 overflow-hidden rounded-xl">
        {imageSrc ? (
          <Image
            src={imageSrc}
            alt={nombre}
            fill
            className="object-contain product-glow"
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            unoptimized
          />
        ) : (
          <div
            className="flex h-full w-full items-center justify-center px-4 text-center"
            style={{ background: "linear-gradient(135deg, #1a3060 0%, #08090A 100%)" }}
          >
            <p
              className="text-[13px] opacity-70"
              style={{ color: "var(--color-cream)", fontFamily: "var(--font-inter-var)" }}
            >
              {nombre}
            </p>
          </div>
        )}
        {pdfDisponible && (
          <span
            className="absolute top-3 right-3 rounded-full px-3 py-1 text-[10px] uppercase tracking-widest"
            style={{
              fontFamily: "var(--font-dm-sans)",
              background: "rgba(0,167,225,0.90)",
              color: "#08090A",
              fontWeight: 700,
            }}
          >
            PDF disponible
          </span>
        )}
      </div>

      {/* Model badges */}
      <div className="flex flex-wrap gap-2 mb-3">
        {modelos.map((m) => (
          <ModelBadge key={m} model={m} />
        ))}
      </div>

      <h3
        className="text-[26px] uppercase leading-tight text-cream mb-2"
        style={{ fontFamily: "var(--font-bebas-neue)" }}
      >
        {nombre}
      </h3>

      <p
        className="text-[13px] italic mb-4"
        style={{ color: "#00A7E1", fontFamily: "var(--font-inter-var)" }}
      >
        {tagline}
      </p>

      <ul className="flex flex-col gap-2 mb-6 flex-1">
        {caracteristicasClave.slice(0, 3).map((c) => (
          <li
            key={c}
            className="flex items-start gap-2 text-[13px] leading-relaxed"
            style={{ color: "rgba(240,244,255,0.60)", fontFamily: "var(--font-inter-var)" }}
          >
            <Check
              size={15}
              className="mt-0.5 flex-shrink-0"
              style={{ color: "#1B5FBB" }}
              aria-hidden="true"
            />
            {c}
          </li>
        ))}
      </ul>

      <Link
        href={`/productos/${category}/${id}`}
        className="cursor-pointer text-[13px] font-medium transition-all duration-200 hover:underline"
        style={{ color: "#1B5FBB", fontFamily: "var(--font-dm-sans)" }}
      >
        Ver especificaciones →
      </Link>
    </div>
  );
}
