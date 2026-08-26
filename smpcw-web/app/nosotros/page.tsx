import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import FooterServer from "@/components/FooterServer";
import NosotrosContent from "@/components/NosotrosContent";

export const metadata: Metadata = {
  title: "Quiénes Somos | Servicios Main PC",
  description:
    "Conoce a Servicios Main PC, partner autorizado Zebra Technologies en México con más de 10 años de experiencia en soluciones de impresión industrial, RFID y captura de datos.",
};

export default function NosotrosPage() {
  return (
    <>
      <Navbar />
      <main>
        <NosotrosContent />
      </main>
      <FooterServer />
    </>
  );
}
