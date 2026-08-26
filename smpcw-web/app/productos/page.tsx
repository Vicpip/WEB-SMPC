import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Printer, Smartphone, Wifi, ScanLine } from "lucide-react";
import Navbar from "@/components/Navbar";
import FooterServer from "@/components/FooterServer";
import CatalogHub from "@/components/catalog/CatalogHub";
import { getCategorias } from "@/lib/api/catalog";

export const metadata: Metadata = {
  title: "Catálogo de Productos Zebra | Servicios Main PC",
  description:
    "Catálogo completo de soluciones Zebra Technologies: impresoras industriales, handhelds, RFID y scanners. Partner autorizado en México.",
};

const CATEGORY_ICONS: Record<string, ReactNode> = {
  impresoras: <Printer size={36} style={{ color: "#00A7E1" }} aria-hidden="true" />,
  handhelds: <Smartphone size={36} style={{ color: "#00A7E1" }} aria-hidden="true" />,
  rfid: <Wifi size={36} style={{ color: "#00A7E1" }} aria-hidden="true" />,
  scanners: <ScanLine size={36} style={{ color: "#00A7E1" }} aria-hidden="true" />,
};

export default async function ProductosPage() {
  const categorias = await getCategorias();

  const categories = categorias.map((c) => ({
    slug: c.slug,
    label: c.nombre,
    description: c.descripcion ?? "",
    count: c._count?.productos ?? 0,
    icon: CATEGORY_ICONS[c.slug] ?? (
      <Printer size={36} style={{ color: "#00A7E1" }} aria-hidden="true" />
    ),
  }));

  return (
    <>
      <Navbar />
      <main>
        <CatalogHub categories={categories} />
      </main>
      <FooterServer />
    </>
  );
}
