import type { Metadata } from "next";
import SolucionPage from "@/components/SolucionPage";
import { soluciones } from "@/data/soluciones";

const data = soluciones.almacen;

export const metadata: Metadata = {
  title: data.meta.title,
  description: data.meta.description,
};

export default function AlmacenPage() {
  return <SolucionPage data={data} />;
}
