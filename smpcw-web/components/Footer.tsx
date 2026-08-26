"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Phone, Mail, MapPin, Share2, ArrowUp } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Productos", href: "#productos" },
  { label: "Soluciones", href: "#soluciones" },
  { label: "Industrias", href: "#industrias" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Contacto", href: "#contacto" },
];

export interface FooterProps {
  telefono?: string;
  email?: string;
  direccion?: string;
}

export default function Footer({
  telefono,
  email = "contacto@serviciosmainpc.com",
  direccion = "Ciudad de México, México",
}: FooterProps) {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowBackToTop(window.scrollY > 400);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <footer
        className="py-16"
        style={{ background: "#050608" }}
        aria-label="Pie de página"
      >
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          {/* Top row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            {/* Logo + tagline */}
            <div className="flex flex-col gap-4">
              <Image
                src="/IMG/LOGO/logo_smp.png"
                alt="Servicios Main PC"
                width={140}
                height={40}
                className="h-10 w-auto object-contain"
              />
              <p
                className="text-[13px] leading-relaxed"
                style={{
                  fontFamily: "var(--font-inter-var)",
                  color: "rgba(240,244,255,0.40)",
                }}
              >
                Partner Autorizado Zebra Technologies en México
              </p>
            </div>

            {/* Nav links */}
            <div className="flex flex-col gap-3">
              <p
                className="text-[11px] uppercase tracking-widest mb-2"
                style={{
                  fontFamily: "var(--font-dm-sans)",
                  color: "rgba(240,244,255,0.30)",
                }}
              >
                Navegación
              </p>
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="cursor-pointer text-[14px] transition-colors duration-200 hover:text-cream"
                  style={{
                    fontFamily: "var(--font-dm-sans)",
                    color: "rgba(240,244,255,0.50)",
                  }}
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* Zebra badge */}
            <div className="flex flex-col items-start gap-4">
              <p
                className="text-[11px] uppercase tracking-widest mb-2"
                style={{
                  fontFamily: "var(--font-dm-sans)",
                  color: "rgba(240,244,255,0.30)",
                }}
              >
                Certificación
              </p>
              <Image
                src="/IMG/LOGO/register_reseller.png"
                alt="Zebra Registered Reseller"
                width={160}
                height={80}
                style={{ objectFit: "contain" }}
              />
            </div>
          </div>

          {/* Contact info */}
          <div
            className="flex flex-wrap gap-6 mb-12 pt-8"
            style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}
          >
            <a
              href={telefono ? `tel:+52${telefono.replace(/\D/g, "")}` : "#"}
              className="cursor-pointer flex items-center gap-2 transition-colors duration-200 hover:text-cream"
              style={{
                fontFamily: "var(--font-dm-sans)",
                color: "rgba(240,244,255,0.60)",
                fontSize: "14px",
              }}
            >
              <Phone size={16} style={{ color: "#1B5FBB" }} aria-hidden="true" />
              {telefono ?? "Por definir"}
            </a>
            <a
              href={`mailto:${email}`}
              target="_blank"
              rel="noopener noreferrer"
              className="cursor-pointer flex items-center gap-2 transition-colors duration-200 hover:text-cream"
              style={{
                fontFamily: "var(--font-dm-sans)",
                color: "rgba(240,244,255,0.60)",
                fontSize: "14px",
              }}
            >
              <Mail size={16} style={{ color: "#1B5FBB" }} aria-hidden="true" />
              {email}
            </a>
            <div
              className="flex items-center gap-2"
              style={{
                fontFamily: "var(--font-dm-sans)",
                color: "rgba(240,244,255,0.60)",
                fontSize: "14px",
              }}
            >
              <MapPin size={16} style={{ color: "#1B5FBB" }} aria-hidden="true" />
              {direccion}
            </div>
          </div>

          {/* Divider */}
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }} />

          {/* Bottom row */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mt-8">
            <p
              className="text-[12px]"
              style={{
                fontFamily: "var(--font-inter-var)",
                color: "rgba(240,244,255,0.20)",
              }}
            >
              RFC: SMP2308173E5 · © 2026 Servicios Main PC S.A. de C.V. · Todos
              los derechos reservados
            </p>

            {/* Social icons */}
            <div className="flex items-center gap-4">
              <a
                href="https://www.linkedin.com/company/servicios-main-pc"
                target="_blank"
                rel="noopener noreferrer"
                className="cursor-pointer transition-colors duration-200 hover:text-[#1B5FBB] focus:outline-none focus:ring-2 focus:ring-primary"
                style={{ color: "rgba(240,244,255,0.30)" }}
                aria-label="LinkedIn de Servicios Main PC"
              >
                <Share2 size={18} />
              </a>
              <a
                href={`mailto:${email}`}
                target="_blank"
                rel="noopener noreferrer"
                className="cursor-pointer transition-colors duration-200 hover:text-[#1B5FBB] focus:outline-none focus:ring-2 focus:ring-primary"
                style={{ color: "rgba(240,244,255,0.30)" }}
                aria-label="Enviar correo a Servicios Main PC"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Back to top button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.2 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed right-6 z-40 flex items-center justify-center rounded-full cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary"
            style={{
              bottom: 92,
              width: 44,
              height: 44,
              background: "rgba(27,95,187,0.80)",
              backdropFilter: "blur(8px)",
              WebkitBackdropFilter: "blur(8px)",
            }}
            aria-label="Volver al inicio"
          >
            <ArrowUp size={20} style={{ color: "white" }} />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
