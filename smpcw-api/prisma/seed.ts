import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { PrismaClient, Prisma } from "@prisma/client";
import { hashPassword } from "../src/utils/hash.js";

const prisma = new PrismaClient();

const __dirname = dirname(fileURLToPath(import.meta.url));
const PRODUCTOS_DIR = join(__dirname, "..", "..", "smpcw-web", "data", "productos");

// Campos del JSON de origen que ya tienen columna propia en Product,
// o que son puramente redundantes (contacto_smpc vive en Setting).
// Todo lo demás cae en atributosExtra.
const CAMPOS_CON_COLUMNA_O_REDUNDANTES = new Set([
  "id",
  "categoria",
  "nombre",
  "tagline",
  "descripcion_larga",
  "especificaciones",
  "mercados_aplicaciones",
  "imagen_producto",
  "imagenes_adicionales",
  "video",
  "video_url",
  "videos",
  "pdf_path",
  "pdf_disponible",
  "contacto_smpc",
]);

interface CategoriaConfig {
  slug: string;
  nombre: string;
  order: number;
  carpeta: string;
  productos: string[];
}

const CATEGORIAS: CategoriaConfig[] = [
  {
    slug: "impresoras",
    nombre: "Impresoras",
    order: 1,
    carpeta: "impresoras",
    productos: ["zt600", "zt400", "zt200", "zd621", "zd421", "zq6"],
  },
  {
    slug: "handhelds",
    nombre: "Handhelds & Móviles",
    order: 2,
    carpeta: "handhelds",
    productos: ["tc701", "tc501", "mc3300x"],
  },
  {
    slug: "rfid",
    nombre: "RFID",
    order: 3,
    carpeta: "rfid",
    productos: ["tc22r", "rfd40", "fxr90", "fx7500", "atr7000"],
  },
  {
    slug: "scanners",
    nombre: "Scanners",
    order: 4,
    carpeta: "scanners",
    productos: ["ds3600-sr", "ds3600-dp", "ds4600", "sp72", "ds9900"],
  },
];

const SETTINGS: Array<{ key: string; value: string; label: string; group: string }> = [
  { key: "telefono_ventas", value: "5517834605", label: "Teléfono de ventas", group: "contacto" },
  { key: "whatsapp", value: "5517834605", label: "Número de WhatsApp", group: "contacto" },
  { key: "email_ventas", value: "ventas@mainservicepc.com", label: "Email de ventas", group: "contacto" },
  {
    key: "direccion",
    value: "Carrillo Puerto 51, Tultitlán, Estado de México",
    label: "Dirección",
    group: "empresa",
  },
  { key: "rfc", value: "SMP2308173E5", label: "RFC", group: "empresa" },
  { key: "nombre_empresa", value: "Servicios Main PC", label: "Nombre de empresa", group: "empresa" },
  { key: "web_anterior", value: "https://mainservicepc.com", label: "Web anterior", group: "empresa" },
];

interface ProductoVideo {
  url: string;
  titulo?: string;
}

interface ProductoJson {
  [key: string]: unknown;
  nombre: string;
  tagline?: string;
  descripcion_larga?: string;
  imagen_producto?: string | null;
  pdf_path?: string | null;
  pdf_disponible?: boolean;
  video?: string;
  video_url?: string | null;
  especificaciones?: Record<string, unknown>;
  mercados_aplicaciones?: Record<string, unknown>;
  imagenes_adicionales?: string[];
  videos?: ProductoVideo[];
}

function leerProducto(carpeta: string, slug: string): ProductoJson {
  const ruta = join(PRODUCTOS_DIR, carpeta, `${slug}.json`);
  return JSON.parse(readFileSync(ruta, "utf-8"));
}

function construirAtributosExtra(json: ProductoJson): Record<string, unknown> {
  const extra: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(json)) {
    if (CAMPOS_CON_COLUMNA_O_REDUNDANTES.has(key)) continue;
    if (value === undefined || value === null) continue;
    extra[key] = value;
  }
  return extra;
}

async function main() {
  console.log("Creando categorías...");
  const categoriaIds = new Map<string, string>();
  for (const cat of CATEGORIAS) {
    const categoria = await prisma.category.upsert({
      where: { slug: cat.slug },
      update: { nombre: cat.nombre, order: cat.order },
      create: { slug: cat.slug, nombre: cat.nombre, order: cat.order },
    });
    categoriaIds.set(cat.slug, categoria.id);
  }
  console.log(`Categorías listas: ${CATEGORIAS.map((c) => c.slug).join(", ")}`);

  console.log("Sembrando productos...");
  let totalProductos = 0;
  for (const cat of CATEGORIAS) {
    const categoryId = categoriaIds.get(cat.slug)!;
    for (let i = 0; i < cat.productos.length; i++) {
      const slug = cat.productos[i];
      const json = leerProducto(cat.carpeta, slug);

      const videoUrl = json.video_url ?? json.video ?? null;
      const atributosExtra = construirAtributosExtra(json);

      const producto = await prisma.product.upsert({
        where: { slug },
        update: {
          categoryId,
          nombre: json.nombre,
          tagline: json.tagline ?? null,
          descripcion: json.descripcion_larga ?? null,
          imagenPrincipal: json.imagen_producto ?? null,
          pdfPath: json.pdf_path ?? null,
          pdfDisponible: json.pdf_disponible ?? false,
          videoUrl,
          especificaciones: (json.especificaciones ?? undefined) as Prisma.InputJsonValue,
          mercadosAplicaciones: (json.mercados_aplicaciones ?? undefined) as Prisma.InputJsonValue,
          atributosExtra:
            Object.keys(atributosExtra).length > 0
              ? (atributosExtra as Prisma.InputJsonValue)
              : Prisma.JsonNull,
          order: i,
        },
        create: {
          slug,
          categoryId,
          nombre: json.nombre,
          tagline: json.tagline ?? null,
          descripcion: json.descripcion_larga ?? null,
          imagenPrincipal: json.imagen_producto ?? null,
          pdfPath: json.pdf_path ?? null,
          pdfDisponible: json.pdf_disponible ?? false,
          videoUrl,
          especificaciones: (json.especificaciones ?? undefined) as Prisma.InputJsonValue,
          mercadosAplicaciones: (json.mercados_aplicaciones ?? undefined) as Prisma.InputJsonValue,
          atributosExtra:
            Object.keys(atributosExtra).length > 0
              ? (atributosExtra as Prisma.InputJsonValue)
              : Prisma.JsonNull,
          destacado: false,
          activo: true,
          order: i,
        },
      });

      await prisma.productImage.deleteMany({ where: { productId: producto.id } });
      const imagenes = json.imagenes_adicionales ?? [];
      if (imagenes.length > 0) {
        await prisma.productImage.createMany({
          data: imagenes.map((url, idx) => ({
            productId: producto.id,
            url,
            alt: `${json.nombre} - imagen ${idx}`,
            isMain: false,
            order: idx,
          })),
        });
      }

      await prisma.productVideo.deleteMany({ where: { productId: producto.id } });
      const videos = json.videos ?? [];
      if (videos.length > 0) {
        await prisma.productVideo.createMany({
          data: videos.map((video, idx) => ({
            productId: producto.id,
            url: video.url,
            titulo: video.titulo ?? null,
            order: idx,
          })),
        });
      }

      console.log(`  ✓ ${slug} (${cat.slug})`);
      totalProductos++;
    }
  }

  console.log("Sembrando settings globales...");
  for (const setting of SETTINGS) {
    await prisma.setting.upsert({
      where: { key: setting.key },
      update: { value: setting.value, label: setting.label, group: setting.group },
      create: setting,
    });
  }
  console.log("Settings globales listos");

  console.log(
    `Seed completo: ${totalProductos} productos, ${CATEGORIAS.length} categorías, ${SETTINGS.length} settings`
  );

  console.log("Creando admin inicial...");
  const adminPasswordHash = await hashPassword("Smpc2024!");
  await prisma.adminUser.upsert({
    where: { email: "admin@serviciosmainpc.com" },
    update: { passwordHash: adminPasswordHash, name: "Administrador", role: "ADMIN" },
    create: {
      email: "admin@serviciosmainpc.com",
      passwordHash: adminPasswordHash,
      name: "Administrador",
      role: "ADMIN",
    },
  });
  console.log("Admin creado: admin@serviciosmainpc.com / Smpc2024!");
  console.log("⚠️  Cambia la contraseña después del primer login");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
