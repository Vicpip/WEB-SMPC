"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  ExternalLink,
  ChevronDown,
  Factory,
  Package,
  ShoppingBag,
  type LucideIcon,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

type MegaListItem = {
  label: string;
  href: string;
  external?: boolean;
  description?: string;
};

type MegaColumn =
  | { kind: "list"; title: string; items: MegaListItem[] }
  | { kind: "card"; icon: LucideIcon; title: string; description: string; href: string };

type MegaMenu = {
  key: string;
  columns: MegaColumn[];
  footer?: { label: string; href: string };
};

type NavItem = {
  label: string;
  href?: string;
  routeHref?: string;
  megaMenu?: MegaMenu;
};

const productosColumns: MegaColumn[] = [
  {
    kind: "list",
    title: "IMPRESORAS",
    items: [
      { label: "Ver todas", href: "/productos/impresoras" },
      { label: "ZD421", href: "/productos/impresoras/zd421" },
      { label: "ZD621", href: "/productos/impresoras/zd621" },
      { label: "ZT400", href: "/productos/impresoras/zt400" },
      { label: "ZT600", href: "/productos/impresoras/zt600" },
      { label: "ZQ6", href: "/productos/impresoras/zq6" },
    ],
  },
  {
    kind: "list",
    title: "TERMINALES MÓVILES",
    items: [
      { label: "Ver todas", href: "/productos/handhelds" },
      { label: "TC701", href: "/productos/handhelds/tc701" },
      { label: "TC501", href: "/productos/handhelds/tc501" },
      { label: "TC22R (RFID)", href: "/productos/rfid/tc22r" },
      { label: "MC3300x", href: "/productos/handhelds/mc3300x" },
    ],
  },
  {
    kind: "list",
    title: "SCANNERS",
    items: [
      { label: "Ver todas", href: "/productos/scanners" },
      { label: "DS3600 SR", href: "/productos/scanners/ds3600-sr" },
      { label: "DS3600 DP", href: "/productos/scanners/ds3600-dp" },
      { label: "DS4600", href: "/productos/scanners/ds4600" },
      { label: "DS9900", href: "/productos/scanners/ds9900" },
      { label: "SP72", href: "/productos/scanners/sp72" },
    ],
  },
  {
    kind: "list",
    title: "RFID",
    items: [
      { label: "Ver todas", href: "/productos/rfid" },
      { label: "ATR7000", href: "/productos/rfid/atr7000" },
      { label: "FX7500", href: "/productos/rfid/fx7500" },
      { label: "FXR90", href: "/productos/rfid/fxr90" },
      { label: "RFD40", href: "/productos/rfid/rfd40" },
    ],
  },
];

const serviciosColumns: MegaColumn[] = [
  {
    kind: "list",
    title: "MANTENIMIENTO",
    items: [
      {
        label: "Póliza de Servicio",
        href: "/poliza-de-servicio",
        description: "Preventivo y correctivo para impresoras Zebra, Honeywell e Intermec",
      },
      {
        label: "Portal de Clientes",
        href: "https://clientes.mainservicepc.com/",
        external: true,
        description: "Consulta el historial y reportes de tus equipos",
      },
    ],
  },
  {
    kind: "list",
    title: "SOPORTE TÉCNICO",
    items: [
      {
        label: "Visitas correctivas",
        href: "/poliza-de-servicio",
        description: "Atención en sitio en 24–48 hrs hábiles",
      },
      {
        label: "Soporte remoto",
        href: "/poliza-de-servicio",
        description: "Diagnóstico telefónico L-V 9:00–18:00 h",
      },
      {
        label: "Servicio foráneo",
        href: "/poliza-de-servicio",
        description: "Cobertura fuera de ZMVM bajo cotización",
      },
    ],
  },
];

const solucionesColumns: MegaColumn[] = [
  {
    kind: "card",
    icon: Factory,
    title: "MANUFACTURA E INSPECCIÓN",
    description: "Trazabilidad, etiquetado en línea e inspección automatizada",
    href: "/soluciones/manufactura",
  },
  {
    kind: "card",
    icon: Package,
    title: "ALMACÉN Y LOGÍSTICA",
    description: "Control de inventario, picking optimizado y trazabilidad RFID",
    href: "/soluciones/almacen",
  },
  {
    kind: "card",
    icon: ShoppingBag,
    title: "RETAIL Y PUNTO DE VENTA",
    description: "Checkout ágil, inventario preciso y mejor experiencia de cliente",
    href: "/soluciones/retail",
  },
];

const navLinks: NavItem[] = [
  {
    label: "Productos",
    megaMenu: {
      key: "productos",
      columns: productosColumns,
      footer: { label: "Ver catálogo completo →", href: "/productos" },
    },
  },
  {
    label: "Servicios",
    megaMenu: { key: "servicios", columns: serviciosColumns },
  },
  { label: "Consumibles", href: "#consumibles" },
  {
    label: "Soluciones",
    megaMenu: { key: "soluciones", columns: solucionesColumns },
  },
  { label: "Blog", routeHref: "/blog" },
  { label: "Nosotros", href: "#nosotros", routeHref: "/nosotros" },
  { label: "Contacto", href: "#contacto" },
];

const sectionIds = ["consumibles", "nosotros", "contacto"];

const itemLabelClass =
  "block text-[14px] text-[rgba(240,244,255,0.75)] transition-all duration-150 ease-out group-hover:translate-x-1 group-hover:text-[#F0F4FF]";
const itemDescriptionClass =
  "mt-1 block text-[12px] text-[rgba(240,244,255,0.45)]";

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const closeTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id);
        },
        { rootMargin: "-20% 0px -60% 0px", threshold: 0 }
      );
      observer.observe(el);
      observers.push(observer);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  useEffect(() => {
    return () => {
      if (closeTimeout.current) clearTimeout(closeTimeout.current);
    };
  }, []);

  const resolveHref = (href: string) => (isHome ? href : `/${href}`);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    setMenuOpen(false);
    if (!isHome) return;
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const openMegaMenu = (key: string) => {
    if (closeTimeout.current) {
      clearTimeout(closeTimeout.current);
      closeTimeout.current = null;
    }
    setOpenMenu(key);
  };

  const scheduleCloseMegaMenu = () => {
    closeTimeout.current = setTimeout(() => setOpenMenu(null), 100);
  };

  const activeMegaMenu =
    navLinks.find((link) => link.megaMenu?.key === openMenu)?.megaMenu ?? null;

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled
          ? "rgba(8,9,10,0.98)"
          : "rgba(8,9,10,0.85)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderBottom: scrolled
          ? "1px solid rgba(255,255,255,0.10)"
          : "1px solid transparent",
      }}
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0 cursor-pointer">
            <Image
              src="/IMG/LOGO/logo_smp.png"
              alt="Servicios Main PC"
              width={140}
              height={42}
              style={{ objectFit: "contain" }}
              priority
            />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              if (link.megaMenu) {
                const menuKey = link.megaMenu.key;
                const isOpen = openMenu === menuKey;
                return (
                  <div
                    key={menuKey}
                    onMouseEnter={() => openMegaMenu(menuKey)}
                    onMouseLeave={scheduleCloseMegaMenu}
                  >
                    <button
                      type="button"
                      className="flex cursor-pointer items-center gap-1 text-[13px] uppercase tracking-widest transition-colors duration-200 pb-1 focus:outline-none"
                      style={{
                        fontFamily: "var(--font-dm-sans)",
                        color: isOpen ? "#F0F4FF" : "rgba(240,244,255,0.60)",
                      }}
                      aria-haspopup="true"
                      aria-expanded={isOpen}
                    >
                      {link.label}
                      <ChevronDown
                        size={14}
                        aria-hidden="true"
                        className="transition-transform duration-200"
                        style={{ transform: isOpen ? "rotate(180deg)" : "rotate(0deg)" }}
                      />
                    </button>
                  </div>
                );
              }

              const sectionId = link.href ? link.href.replace("#", "") : "";
              const isActive = isHome && !!link.href && activeSection === sectionId;

              if (link.routeHref && (!isHome || !link.href)) {
                return (
                  <Link
                    key={link.routeHref}
                    href={link.routeHref}
                    className="relative cursor-pointer text-[13px] uppercase tracking-widest transition-colors duration-200 pb-1"
                    style={{
                      fontFamily: "var(--font-dm-sans)",
                      color: "rgba(240,244,255,0.60)",
                    }}
                  >
                    {link.label}
                  </Link>
                );
              }

              return (
                <a
                  key={link.href}
                  href={resolveHref(link.href!)}
                  onClick={(e) => handleNavClick(e, link.href!)}
                  className="relative cursor-pointer text-[13px] uppercase tracking-widest transition-colors duration-200 pb-1"
                  style={{
                    fontFamily: "var(--font-dm-sans)",
                    color: isActive ? "#00A7E1" : "rgba(240,244,255,0.60)",
                  }}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="activeNav"
                      className="absolute bottom-0 left-0 right-0 bg-[#00A7E1]"
                      style={{ height: "2px" }}
                      transition={{ duration: 0.2 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* CTA + mobile hamburger */}
          <div className="flex items-center gap-4">
            <a
              href="https://clientes.mainservicepc.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex cursor-pointer items-center gap-1.5 text-[13px] transition-colors duration-200"
              style={{
                fontFamily: "var(--font-dm-sans)",
                color: "rgba(240,244,255,0.70)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.color = "rgba(240,244,255,1)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.color = "rgba(240,244,255,0.70)";
              }}
            >
              Portal Clientes
              <ExternalLink size={13} aria-hidden="true" />
            </a>
            <div
              className="hidden sm:block"
              style={{ width: "1px", height: "20px", background: "rgba(255,255,255,0.15)" }}
              aria-hidden="true"
            />
            <a
              href={resolveHref("#contacto")}
              onClick={(e) => handleNavClick(e, "#contacto")}
              className="hidden sm:inline-flex cursor-pointer items-center rounded-full px-5 py-2 text-sm font-semibold text-white transition-all duration-200 hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-primary"
              style={{
                background: "#1B5FBB",
                fontFamily: "var(--font-dm-sans)",
              }}
            >
              Solicitar Cotización
            </a>
            <button
              className="md:hidden cursor-pointer rounded-md p-1 text-cream/70 hover:text-cream focus:outline-none focus:ring-2 focus:ring-primary"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden border-t border-white/10 py-4">
            <nav className="flex flex-col gap-1">
              {navLinks.map((link) => {
                if (link.megaMenu) {
                  const menuKey = link.megaMenu.key;
                  const isExpanded = mobileExpanded === menuKey;
                  return (
                    <div key={menuKey} className="border-b border-white/5">
                      <button
                        type="button"
                        onClick={() => setMobileExpanded(isExpanded ? null : menuKey)}
                        className="flex w-full cursor-pointer items-center justify-between py-2 text-sm uppercase tracking-widest text-cream/70 transition-colors hover:text-cream"
                        style={{ fontFamily: "var(--font-dm-sans)" }}
                        aria-expanded={isExpanded}
                      >
                        {link.label}
                        <ChevronDown
                          size={16}
                          aria-hidden="true"
                          className="transition-transform duration-200"
                          style={{ transform: isExpanded ? "rotate(180deg)" : "rotate(0deg)" }}
                        />
                      </button>
                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.18, ease: "easeOut" }}
                            className="overflow-hidden"
                          >
                            <div className="flex flex-col gap-3 pb-3 pl-4">
                              {link.megaMenu.columns.map((column, idx) => (
                                <div
                                  key={idx}
                                  className="border-t border-white/5 pt-3 first:border-t-0 first:pt-0"
                                >
                                  {column.kind === "list" ? (
                                    <>
                                      <p
                                        className="mb-2 text-[11px] uppercase tracking-widest"
                                        style={{ fontFamily: "var(--font-dm-sans)", color: "#00A7E1" }}
                                      >
                                        {column.title}
                                      </p>
                                      <div className="flex flex-col gap-2">
                                        {column.items.map((item) =>
                                          item.external ? (
                                            <a
                                              key={item.label}
                                              href={item.href}
                                              target="_blank"
                                              rel="noopener noreferrer"
                                              onClick={() => setMenuOpen(false)}
                                              className="cursor-pointer text-sm text-cream/70 transition-colors hover:text-cream"
                                              style={{ fontFamily: "var(--font-dm-sans)" }}
                                            >
                                              {item.label}
                                            </a>
                                          ) : (
                                            <Link
                                              key={item.label}
                                              href={item.href}
                                              prefetch={false}
                                              onClick={() => setMenuOpen(false)}
                                              className="cursor-pointer text-sm text-cream/70 transition-colors hover:text-cream"
                                              style={{ fontFamily: "var(--font-dm-sans)" }}
                                            >
                                              {item.label}
                                            </Link>
                                          )
                                        )}
                                      </div>
                                    </>
                                  ) : (
                                    <Link
                                      href={column.href}
                                      prefetch={false}
                                      onClick={() => setMenuOpen(false)}
                                      className="block cursor-pointer"
                                    >
                                      <p
                                        className="text-[11px] uppercase tracking-widest"
                                        style={{ fontFamily: "var(--font-dm-sans)", color: "#00A7E1" }}
                                      >
                                        {column.title}
                                      </p>
                                      <p
                                        className="mt-1 text-[12px] text-cream/45"
                                        style={{ fontFamily: "var(--font-inter-var)" }}
                                      >
                                        {column.description}
                                      </p>
                                    </Link>
                                  )}
                                </div>
                              ))}
                              {link.megaMenu.footer && (
                                <Link
                                  href={link.megaMenu.footer.href}
                                  prefetch={false}
                                  onClick={() => setMenuOpen(false)}
                                  className="cursor-pointer text-sm font-semibold"
                                  style={{ fontFamily: "var(--font-dm-sans)", color: "#00A7E1" }}
                                >
                                  {link.megaMenu.footer.label}
                                </Link>
                              )}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                return link.routeHref && (!isHome || !link.href) ? (
                  <Link
                    key={link.routeHref}
                    href={link.routeHref}
                    onClick={() => setMenuOpen(false)}
                    className="cursor-pointer text-sm uppercase tracking-widest text-cream/70 transition-colors hover:text-cream py-2"
                    style={{ fontFamily: "var(--font-dm-sans)" }}
                  >
                    {link.label}
                  </Link>
                ) : (
                  <a
                    key={link.href}
                    href={resolveHref(link.href!)}
                    onClick={(e) => handleNavClick(e, link.href!)}
                    className="cursor-pointer text-sm uppercase tracking-widest text-cream/70 transition-colors hover:text-cream py-2"
                    style={{ fontFamily: "var(--font-dm-sans)" }}
                  >
                    {link.label}
                  </a>
                );
              })}
              <a
                href="https://clientes.mainservicepc.com/"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="cursor-pointer inline-flex items-center gap-1.5 text-[13px] transition-colors duration-200 mt-3"
                style={{
                  fontFamily: "var(--font-dm-sans)",
                  color: "rgba(240,244,255,0.70)",
                }}
              >
                Portal Clientes
                <ExternalLink size={13} aria-hidden="true" />
              </a>
              <a
                href={resolveHref("#contacto")}
                onClick={(e) => handleNavClick(e, "#contacto")}
                className="inline-flex w-full justify-center cursor-pointer items-center rounded-full px-5 py-2 text-sm font-semibold text-white mt-2 focus:outline-none focus:ring-2 focus:ring-primary"
                style={{
                  background: "#1B5FBB",
                  fontFamily: "var(--font-dm-sans)",
                }}
              >
                Solicitar Cotización
              </a>
            </nav>
          </div>
        )}
      </div>

      {/* Mega menu panel (desktop) */}
      <AnimatePresence>
        {activeMegaMenu && (
          <motion.div
            key={activeMegaMenu.key}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            onMouseEnter={() => openMegaMenu(activeMegaMenu.key)}
            onMouseLeave={scheduleCloseMegaMenu}
            className="hidden md:block absolute left-0 top-full w-screen"
            style={{
              background: "rgba(8,9,10,0.97)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
              borderBottom: "1px solid rgba(255,255,255,0.08)",
              boxShadow: "0 24px 48px rgba(0,0,0,0.4)",
            }}
          >
            <div className="mx-auto max-w-[1440px]" style={{ padding: "32px 48px" }}>
              <div
                className="grid gap-8"
                style={{
                  gridTemplateColumns: `repeat(${activeMegaMenu.columns.length}, minmax(0, 1fr))`,
                }}
              >
                {activeMegaMenu.columns.map((column, index) => {
                  const isLast = index === activeMegaMenu.columns.length - 1;
                  return (
                    <div
                      key={index}
                      style={{
                        paddingRight: isLast ? 0 : "24px",
                        borderRight: isLast ? "none" : "1px solid rgba(255,255,255,0.06)",
                      }}
                    >
                      {column.kind === "list" ? (
                        <>
                          <p
                            className="mb-3 text-[11px] uppercase tracking-widest"
                            style={{ fontFamily: "var(--font-dm-sans)", color: "#00A7E1" }}
                          >
                            {column.title}
                          </p>
                          <ul className="flex flex-col gap-2.5">
                            {column.items.map((item) => (
                              <li key={item.label}>
                                {item.external ? (
                                  <a
                                    href={item.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={() => setOpenMenu(null)}
                                    className="group block cursor-pointer"
                                  >
                                    <span className={itemLabelClass} style={{ fontFamily: "var(--font-dm-sans)" }}>
                                      {item.label}
                                    </span>
                                    {item.description && (
                                      <span className={itemDescriptionClass} style={{ fontFamily: "var(--font-inter-var)" }}>
                                        {item.description}
                                      </span>
                                    )}
                                  </a>
                                ) : (
                                  <Link
                                    href={item.href}
                                    prefetch={false}
                                    onClick={() => setOpenMenu(null)}
                                    className="group block cursor-pointer"
                                  >
                                    <span className={itemLabelClass} style={{ fontFamily: "var(--font-dm-sans)" }}>
                                      {item.label}
                                    </span>
                                    {item.description && (
                                      <span className={itemDescriptionClass} style={{ fontFamily: "var(--font-inter-var)" }}>
                                        {item.description}
                                      </span>
                                    )}
                                  </Link>
                                )}
                              </li>
                            ))}
                          </ul>
                        </>
                      ) : (
                        <Link
                          href={column.href}
                          prefetch={false}
                          onClick={() => setOpenMenu(null)}
                          className="group block cursor-pointer"
                        >
                          <column.icon size={20} style={{ color: "#00A7E1" }} aria-hidden="true" />
                          <p
                            className="mt-3 text-[11px] uppercase tracking-widest transition-all duration-150 ease-out group-hover:translate-x-1"
                            style={{ fontFamily: "var(--font-dm-sans)", color: "#00A7E1" }}
                          >
                            {column.title}
                          </p>
                          <p
                            className="mt-1 text-[12px] text-[rgba(240,244,255,0.45)] transition-all duration-150 ease-out group-hover:translate-x-1"
                            style={{ fontFamily: "var(--font-inter-var)" }}
                          >
                            {column.description}
                          </p>
                        </Link>
                      )}
                    </div>
                  );
                })}
              </div>

              {activeMegaMenu.footer && (
                <div
                  className="text-center"
                  style={{
                    background: "rgba(27,95,187,0.20)",
                    borderTop: "1px solid rgba(255,255,255,0.08)",
                    margin: "24px -48px -32px",
                    padding: "16px 48px",
                  }}
                >
                  <Link
                    href={activeMegaMenu.footer.href}
                    prefetch={false}
                    onClick={() => setOpenMenu(null)}
                    className="cursor-pointer text-sm font-semibold"
                    style={{ fontFamily: "var(--font-dm-sans)", color: "#F0F4FF" }}
                  >
                    {activeMegaMenu.footer.label}
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
