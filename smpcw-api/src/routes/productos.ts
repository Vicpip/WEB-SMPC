import type { FastifyInstance } from "fastify";
import { prisma } from "../db.js";
import { notFound, serverError } from "../utils/errors.js";
import type { ApiResponse, ProductDetail, ProductSummary } from "../types/api.js";

const productSummarySelect = {
  id: true,
  slug: true,
  nombre: true,
  tagline: true,
  imagenPrincipal: true,
  categoryId: true,
  category: { select: { slug: true, nombre: true } },
  destacado: true,
  order: true,
} as const;

export async function productosRoute(app: FastifyInstance) {
  app.get<{ Querystring: { categoria?: string; destacado?: string } }>(
    "/",
    async (request, reply) => {
      try {
        const { categoria, destacado } = request.query;

        const productos = await prisma.product.findMany({
          where: {
            activo: true,
            ...(categoria ? { category: { slug: categoria } } : {}),
            ...(destacado === "true" ? { destacado: true } : {}),
          },
          select: productSummarySelect,
          orderBy: [{ category: { order: "asc" } }, { order: "asc" }],
        });

        const body: ApiResponse<ProductSummary[]> = {
          data: productos,
          total: productos.length,
        };
        return reply.send(body);
      } catch (err) {
        app.log.error(err);
        return serverError(reply, "Error al obtener productos");
      }
    },
  );

  app.get<{ Params: { slug: string } }>("/:slug", async (request, reply) => {
    try {
      const { slug } = request.params;

      const producto = await prisma.product.findUnique({
        where: { slug },
        include: {
          category: { select: { slug: true, nombre: true } },
          images: { orderBy: { order: "asc" } },
          videos: { orderBy: { order: "asc" } },
        },
      });

      if (!producto) {
        return notFound(reply, "Producto no encontrado", { slug });
      }

      const body: ApiResponse<ProductDetail> = { data: producto };
      return reply.send(body);
    } catch (err) {
      app.log.error(err);
      return serverError(reply, "Error al obtener el producto");
    }
  });
}
