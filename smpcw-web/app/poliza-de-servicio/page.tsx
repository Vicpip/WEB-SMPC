import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import FooterServer from "@/components/FooterServer";
import PolizaContent from "@/components/PolizaContent";

export const metadata: Metadata = {
  title: "Póliza de Mantenimiento para Impresoras | Servicios Main PC",
  description:
    "Mantenimiento preventivo y correctivo para impresoras Zebra, Honeywell e Intermec en CDMX y Zona Metropolitana. Técnicos certificados, visitas programadas y soporte remoto. Cotiza tu póliza anual.",
  keywords:
    "mantenimiento impresoras Zebra, póliza de servicio impresoras, mantenimiento preventivo impresoras código de barras, servicio técnico Zebra CDMX, mantenimiento Honeywell Intermec, reparación impresoras etiquetas México",
  openGraph: {
    title: "Póliza de Mantenimiento para Impresoras | Servicios Main PC",
    description:
      "Mantenimiento preventivo y correctivo certificado para impresoras Zebra, Honeywell e Intermec en CDMX y foráneo.",
    type: "website",
  },
};

export default function PolizaDeServicioPage() {
  return (
    <>
      <Navbar />
      <main>
        <PolizaContent />
      </main>
      <FooterServer />
    </>
  );
}
