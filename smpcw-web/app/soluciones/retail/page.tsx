import type { Metadata } from "next";
import SolucionPage from "@/components/SolucionPage";
import { soluciones } from "@/data/soluciones";

const data = soluciones.retail;

export const metadata: Metadata = {
  title: data.meta.title,
  description: data.meta.description,
};

export default function RetailPage() {
  return <SolucionPage data={data} />;
}
