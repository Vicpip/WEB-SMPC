import type { FastifyInstance } from "fastify";
import { prisma } from "../db.js";
import { authHook } from "../middleware/auth.js";
import { badRequest, notFound, serverError } from "../utils/errors.js";
import { slugify } from "../utils/slugify.js";
import type { ApiResponse, ProductDetail } from "../types/api.js";

const adminListSelect = {
  id: true,
  slug: true,
  nombre: true,
  imagenPrincipal: true,
  category: { select: { slug: true, nombre: true } },
  destacado: true,
  activo: true,
  order: true,
  _count: { select: { images: true, videos: true } },
} as const;

interface ProductUpdateBody {
  nombre?: string;
  tagline?: string | null;
  descripcion?: string | null;
  imagenPrincipal?: string | null;
  pdfPath?: string | null;
  pdfDisponible?: boolean;
  videoUrl?: string | null;
  destacado?: boolean;
  activo?: boolean;
  order?: number;
}

interface ProductCreateBody {
  slug: string;
  categoryId: string;
  nombre: string;
  tagline?: string;
  descripcion?: string;
  destacado?: boolean;
  activo?: boolean;
}

interface ProductImageBody {
  url?: string;
  alt?: string | null;
  isMain?: boolean;
}

interface ProductImageUpdateBody {
  order?: number;
  alt?: string | null;
  isMain?: boolean;
}

export async function productosAdminRoute(app: FastifyInstance) {
  app.addHook("preHandler", authHook);

  app.get("/", async (_request, reply) => {
    try {
      const productos = await prisma.product.findMany({
        select: adminListSelect,
        orderBy: [{ category: { order: "asc" } }, { order: "asc" }],
      });

      const body: ApiResponse<typeof productos> = { data: productos, total: productos.length };
      return reply.send(body);
    } catch (err) {
      app.log.error(err);
      return serverError(reply, "Error al obtener productos");
    }
  });

  app.post<{ Body: ProductCreateBody }>("/", async (request, reply) => {
    try {
      const body = request.body ?? ({} as ProductCreateBody);

      if (!body.slug || !body.slug.trim()) {
        return badRequest(reply, "slug es requerido");
      }
      if (!body.categoryId || !body.categoryId.trim()) {
        return badRequest(reply, "categoryId es requerido");
      }
      if (!body.nombre || !body.nombre.trim()) {
        return badRequest(reply, "nombre es requerido");
      }

      const slug = slugify(body.slug);

      const existing = await prisma.product.findUnique({ where: { slug } });
      if (existing) {
        return reply.status(409).send({ error: "El slug ya existe", slug });
      }

      const category = await prisma.category.findUnique({ where: { id: body.categoryId } });
      if (!category) {
        return badRequest(reply, "categoryId inválido");
      }

      const producto = await prisma.product.create({
        data: {
          slug,
          categoryId: body.categoryId,
          nombre: body.nombre.trim(),
          tagline: body.tagline?.trim() || null,
          descripcion: body.descripcion?.trim() || null,
          destacado: body.destacado ?? false,
          activo: body.activo ?? true,
        },
        include: {
          category: { select: { slug: true, nombre: true } },
          images: { orderBy: { order: "asc" } },
          videos: { orderBy: { order: "asc" } },
        },
      });

      const responseBody: ApiResponse<ProductDetail> = { data: producto };
      return reply.status(201).send(responseBody);
    } catch (err) {
      app.log.error(err);
      return serverError(reply, "Error al crear el producto");
    }
  });

  app.patch<{ Params: { slug: string }; Body: ProductUpdateBody }>(
    "/:slug",
    async (request, reply) => {
      try {
        const { slug } = request.params;
        const body = request.body ?? {};

        const existing = await prisma.product.findUnique({ where: { slug } });
        if (!existing) {
          return notFound(reply, "Producto no encontrado", { slug });
        }

        const producto = await prisma.product.update({
          where: { slug },
          data: {
            ...(body.nombre !== undefined ? { nombre: body.nombre.trim() } : {}),
            ...(body.tagline !== undefined ? { tagline: body.tagline?.trim() || null } : {}),
            ...(body.descripcion !== undefined
              ? { descripcion: body.descripcion?.trim() || null }
              : {}),
            ...(body.imagenPrincipal !== undefined
              ? { imagenPrincipal: body.imagenPrincipal?.trim() || null }
              : {}),
            ...(body.pdfPath !== undefined ? { pdfPath: body.pdfPath?.trim() || null } : {}),
            ...(body.pdfDisponible !== undefined ? { pdfDisponible: body.pdfDisponible } : {}),
            ...(body.videoUrl !== undefined ? { videoUrl: body.videoUrl?.trim() || null } : {}),
            ...(body.destacado !== undefined ? { destacado: body.destacado } : {}),
            ...(body.activo !== undefined ? { activo: body.activo } : {}),
            ...(body.order !== undefined ? { order: body.order } : {}),
          },
          include: {
            category: { select: { slug: true, nombre: true } },
            images: { orderBy: { order: "asc" } },
            videos: { orderBy: { order: "asc" } },
          },
        });

        const responseBody: ApiResponse<ProductDetail> = { data: producto };
        return reply.send(responseBody);
      } catch (err) {
        app.log.error(err);
        return serverError(reply, "Error al actualizar el producto");
      }
    },
  );

  app.post<{ Params: { slug: string }; Body: ProductImageBody }>(
    "/:slug/images",
    async (request, reply) => {
      try {
        const { slug } = request.params;
        const body = request.body ?? {};

        if (!body.url || !body.url.trim()) {
          return reply.status(400).send({ error: "Datos inválidos", details: { url: "url es requerida" } });
        }

        const producto = await prisma.product.findUnique({ where: { slug } });
        if (!producto) {
          return notFound(reply, "Producto no encontrado", { slug });
        }

        if (body.isMain) {
          await prisma.productImage.updateMany({
            where: { productId: producto.id },
            data: { isMain: false },
          });
        }

        const imagen = await prisma.productImage.create({
          data: {
            productId: producto.id,
            url: body.url.trim(),
            alt: body.alt?.trim() || null,
            isMain: body.isMain ?? false,
          },
        });

        const responseBody: ApiResponse<typeof imagen> = { data: imagen };
        return reply.status(201).send(responseBody);
      } catch (err) {
        app.log.error(err);
        return serverError(reply, "Error al agregar la imagen");
      }
    },
  );

  app.patch<{ Params: { slug: string; imageId: string }; Body: ProductImageUpdateBody }>(
    "/:slug/images/:imageId",
    async (request, reply) => {
      try {
        const { slug, imageId } = request.params;
        const body = request.body ?? {};

        const imagen = await prisma.productImage.findFirst({
          where: { id: imageId, product: { slug } },
        });
        if (!imagen) {
          return notFound(reply, "Imagen no encontrada", { imageId });
        }

        if (body.isMain) {
          await prisma.productImage.updateMany({
            where: { productId: imagen.productId, id: { not: imageId } },
            data: { isMain: false },
          });
        }

        const updated = await prisma.productImage.update({
          where: { id: imageId },
          data: {
            ...(body.order !== undefined ? { order: body.order } : {}),
            ...(body.alt !== undefined ? { alt: body.alt?.trim() || null } : {}),
            ...(body.isMain !== undefined ? { isMain: body.isMain } : {}),
          },
        });

        const responseBody: ApiResponse<typeof updated> = { data: updated };
        return reply.send(responseBody);
      } catch (err) {
        app.log.error(err);
        return serverError(reply, "Error al actualizar la imagen");
      }
    },
  );

  app.delete<{ Params: { slug: string; imageId: string } }>(
    "/:slug/images/:imageId",
    async (request, reply) => {
      try {
        if (request.user!.role !== "ADMIN") {
          return reply.status(403).send({ error: "Se requiere rol ADMIN para eliminar imágenes" });
        }

        const { slug, imageId } = request.params;

        const imagen = await prisma.productImage.findFirst({
          where: { id: imageId, product: { slug } },
        });
        if (!imagen) {
          return notFound(reply, "Imagen no encontrada", { imageId });
        }

        await prisma.productImage.delete({ where: { id: imageId } });

        return reply.send({ success: true });
      } catch (err) {
        app.log.error(err);
        return serverError(reply, "Error al eliminar la imagen");
      }
    },
  );
}
