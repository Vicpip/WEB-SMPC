import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import FooterServer from "@/components/FooterServer";
import CategoryHero from "@/components/catalog/CategoryHero";
import CategoryGrid from "@/components/catalog/CategoryGrid";
import { getCategorias, getCategoryBySlug, getProductos } from "@/lib/api/catalog";
import { resolveProductImage } from "@/lib/utils/images";

const categoryConfig: Record<
  string,
  {
    imagen: string;
    casoDeUso: { titulo: string; descripcion: string };
  }
> = {
  impresoras: {
    imagen: "/IMG/03_Printers/manufacturing-photography-website-ZT610-harsh-environment-3x2-3600.jpg",
    casoDeUso: {
      titulo: "Manufactura y logística",
      descripcion:
        "Etiquetado de producto en línea de producción, trazabilidad de embarques y cumplimiento normativo en plantas industriales y centros de distribución.",
    },
  },
  handhelds: {
    imagen:
      "/IMG/02_Handhelds/brand-photography-lifestyle-employee-scanning-box-handheld-mobile-computer-tablet-16x9-3600x2025.png",
    casoDeUso: {
      titulo: "Operaciones en campo y almacén",
      descripcion:
        "Recepción de mercancía, picking, inventarios y entrega de última milla con captura de datos en tiempo real desde cualquier punto de la operación.",
    },
  },
  rfid: {
    imagen:
      "/IMG/01_RFID/automotive-manufacturing-photography-web-returnable-container-tracking-scene-03-16x9.png",
    casoDeUso: {
      titulo: "Rastreo de activos y contenedores",
      descripcion:
        "Control de contenedores retornables, trazabilidad de WIP en manufactura y localización de activos en tiempo real en almacenes y plantas de producción.",
    },
  },
  scanners: {
    imagen: "/IMG/05_Scanners/ds3600-app-manufacturing-ultra-rugged-scanner-5x4-3600.jpg",
    casoDeUso: {
      titulo: "Retail y manufactura",
      descripcion:
        "Lectura de códigos en cajas de alta velocidad, inventario en tienda, control de calidad en línea de producción y recepción en muelle de carga.",
    },
  },
};

export async function generateStaticParams() {
  const categorias = await getCategorias();
  return categorias.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const categoria = await getCategoryBySlug(category);
  if (!categoria) return {};

  return {
    title: `${categoria.nombre} Zebra | Servicios Main PC`,
    description: `Catálogo de ${categoria.nombre.toLowerCase()} Zebra Technologies con Servicios Main PC, partner autorizado en México. ${categoria.descripcion ?? ""}`,
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const categoria = await getCategoryBySlug(category);
  if (!categoria) notFound();

  const productos = await getProductos(category);
  const config = categoryConfig[category];

  const cardData = productos.map((p) => ({
    id: p.slug,
    nombre: p.nombre,
    modelos: [],
    tagline: p.tagline ?? "",
    caracteristicasClave: [],
    imageSrc: resolveProductImage(p.imagenPrincipal),
    pdfDisponible: false,
  }));

  return (
    <>
      <Navbar />
      <main className="pt-32 pb-24" style={{ background: "#08090A" }}>
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <CategoryHero
            breadcrumbItems={[
              { label: "Inicio", href: "/" },
              { label: "Catálogo", href: "/productos" },
              { label: categoria.nombre },
            ]}
            titulo={categoria.nombre}
            descripcion={categoria.descripcion ?? ""}
            imagen={config?.imagen ?? "/IMG/03_Printers/manufacturing-photography-website-ZT610-harsh-environment-3x2-3600.jpg"}
            casoDeUso={
              config?.casoDeUso ?? {
                titulo: categoria.nombre,
                descripcion: categoria.descripcion ?? "",
              }
            }
            seriesCount={productos.length}
          />

          <CategoryGrid category={category} series={cardData} />
        </div>
      </main>
      <FooterServer />
    </>
  );
}
