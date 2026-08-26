"use client";

import { useEffect, useCallback, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";

const slides = [
  {
    category: "Impresoras Térmicas",
    name: "ZT610",
    description: "Impresora industrial de alto rendimiento",
    src: "/IMG/03_Printers/ZT610/ZT610.png",
    alt: "Impresora Zebra ZT610 render frontal",
    width: 800,
    height: 800,
  },
  {
    category: "Lectores RFID",
    name: "TC22R",
    description: "Terminal RFID portátil integrada",
    src: "/IMG/01_RFID/TC22R.png",
    alt: "Solución RFID Zebra en cuatro zonas de almacén",
    width: 1200,
    height: 900,
  },
  {
    category: "Soluciones RFID",
    name: "Soluciones RFID",
    description: "Soluciones completas en almacén y logística",
    src: "/IMG/01_RFID/RFID.png",
    alt: "Solución RFID Zebra",
    width: 3600,
    height: 2700,
  },
  {
    category: "Terminales Móviles",
    name: "TC701",
    description: "Handheld para operación en campo",
    src: "/IMG/02_Handhelds/tc701-photography-product-render-beauty-camera-ports.png",
    alt: "Terminal móvil Zebra TC701 render beauty",
    width: 800,
    height: 800,
  },
  {
    category: "Scanners",
    name: "DS3600XR",
    description: "Lector 1D/2D móvil para retail",
    src: "/IMG/05_Scanners/DS3600XR/DS36.png",
    alt: "Scanner Zebra DS3600XR para la industria",
    width: 3600,
    height: 2880,
  },
];

const stats = [
  "+10 AÑOS DE EXPERIENCIA",
  "+50 CLIENTES",
  "SOPORTE CERTIFICADO",
  "PARTNER OFICIAL ZEBRA",
];

export default function Hero() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [selectedIndex, setSelectedIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on("select", onSelect);

    const autoplay = setInterval(() => {
      emblaApi.scrollNext();
    }, 3500);

    return () => {
      clearInterval(autoplay);
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, onSelect]);

  const scrollTo = useCallback(
    (index: number) => {
      if (emblaApi) emblaApi.scrollTo(index);
    },
    [emblaApi]
  );

  return (
    <section
      className="relative min-h-screen flex items-center pt-16"
      style={{ background: "#08090A" }}
      id="inicio"
    >
      {/* Background gradient overlay */}
      <div className="absolute inset-0 hero-gradient pointer-events-none" />

      <div className="relative mx-auto max-w-[1440px] px-6 lg:px-12 py-16 lg:py-24 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-[55fr_45fr] gap-12 lg:gap-16 items-center">

          {/* ── Left Column ─────────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col gap-6"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
              className="inline-flex items-center self-start rounded-full px-4 py-1.5 text-[11px] uppercase tracking-widest"
              style={{
                border: "1px solid #1B5FBB",
                background: "rgba(27,95,187,0.12)",
                color: "#00A7E1",
                fontFamily: "var(--font-dm-sans)",
              }}
            >
              ✦ PARTNER AUTORIZADO ZEBRA TECHNOLOGIES
            </motion.div>

            {/* Heading */}
            <h1
              className="uppercase leading-none text-cream"
              style={{
                fontFamily: "var(--font-bebas-neue)",
                fontSize: "clamp(38px, 7vw, 88px)",
                letterSpacing: "0.02em",
              }}
            >
              TECNOLOGÍA ZEBRA
              <br />
              PARA LA INDUSTRIA
              <br />
              MEXICANA
            </h1>

            {/* Subheadline */}
            <p
              className="text-[18px] leading-relaxed max-w-[480px]"
              style={{
                fontFamily: "var(--font-inter-var)",
                color: "rgba(240,244,255,0.70)",
              }}
            >
              Impresoras industriales, RFID, terminales móviles y scanners con
              soporte técnico certificado.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4">
              <a
                href="#contacto"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector("#contacto")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex cursor-pointer items-center rounded-full px-8 py-3 text-base font-semibold text-white transition-all duration-200 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-primary"
                style={{
                  background: "#1B5FBB",
                  fontFamily: "var(--font-dm-sans)",
                  boxShadow: "none",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.boxShadow =
                    "0 0 24px rgba(27,95,187,0.6)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.boxShadow = "none";
                }}
              >
                Solicitar Cotización
              </a>
              <a
                href="#productos"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector("#productos")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="glass-card inline-flex cursor-pointer items-center rounded-full px-8 py-3 text-base font-semibold text-cream transition-all duration-200 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-primary"
                style={{
                  border: "1px solid rgba(255,255,255,0.2)",
                  fontFamily: "var(--font-dm-sans)",
                  borderRadius: "9999px",
                }}
              >
                Ver Productos
              </a>
            </div>

            {/* Stats row */}
            <div
              className="flex flex-nowrap overflow-x-auto items-center gap-x-4 text-[11px] uppercase border-t border-white/5 pt-4 mt-6"
              style={{
                fontFamily: "var(--font-inter-var)",
                color: "rgba(240,244,255,0.40)",
                letterSpacing: "0.08em",
              }}
            >
              {stats.map((stat, i) => (
                <span key={stat} className="flex items-center gap-4 shrink-0">
                  {stat}
                  {i < stats.length - 1 && (
                    <span className="opacity-40">·</span>
                  )}
                </span>
              ))}
            </div>
          </motion.div>

          {/* ── Right Column — Carousel ──────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="flex flex-col items-center gap-4"
          >
            <div className="overflow-hidden w-full rounded-2xl" ref={emblaRef}>
              <div className="flex">
                {slides.map((slide, slideIndex) => (
                  <div
                    key={slide.name}
                    className="glass-card flex-[0_0_100%] flex flex-col items-center p-6 min-h-[420px] justify-between"
                    style={{ borderRadius: "20px" }}
                  >
                    <div className="flex-1 flex items-center justify-center w-full py-4 relative">
                      {/* Pulse glow behind image */}
                      <motion.div
                        className="absolute inset-0 pointer-events-none rounded-xl"
                        style={{
                          background:
                            "radial-gradient(ellipse at center, rgba(27,95,187,0.15) 0%, transparent 70%)",
                        }}
                        initial={{ opacity: 0.3 }}
                        animate={
                          prefersReducedMotion
                            ? { opacity: 0.3 }
                            : { opacity: [0.3, 0.6, 0.3] }
                        }
                        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                      />
                      <Image
                        src={slide.src}
                        alt={slide.alt}
                        width={slide.width}
                        height={slide.height}
                        className="product-glow max-h-[300px] w-auto object-contain relative"
                        priority={slideIndex === 0}
                      />
                    </div>
                    <div className="text-center mt-4">
                      <p
                        className="text-[12px] uppercase tracking-widest mb-1"
                        style={{
                          fontFamily: "var(--font-dm-sans)",
                          color: "rgba(240,244,255,0.50)",
                        }}
                      >
                        {slide.category}
                      </p>
                      <h2
                        className="text-[28px] uppercase leading-none text-cream"
                        style={{ fontFamily: "var(--font-bebas-neue)" }}
                      >
                        {slide.name}
                      </h2>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Dot indicators */}
            <div className="flex items-center gap-2">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => scrollTo(index)}
                  className="cursor-pointer rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary"
                  style={{
                    width: selectedIndex === index ? "24px" : "8px",
                    height: "8px",
                    background:
                      selectedIndex === index
                        ? "#1B5FBB"
                        : "rgba(255,255,255,0.2)",
                  }}
                  aria-label={`Ir a diapositiva ${index + 1}`}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
