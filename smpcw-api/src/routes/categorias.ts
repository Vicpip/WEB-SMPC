import type { FastifyInstance } from "fastify";
import { prisma } from "../db.js";
import { notFound, serverError } from "../utils/errors.js";
import type { ApiResponse, CategoryWithCount, ProductSummary } from "../types/api.js";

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

export async function categoriasRoute(app: FastifyInstance) {
  app.get("/", async (_request, reply) => {
    try {
      const categorias = await prisma.category.findMany({
        orderBy: { order: "asc" },
        include: {
          _count: {
            select: { productos: { where: { activo: true } } },
          },
        },
      });

      const body: ApiResponse<CategoryWithCount[]> = { data: categorias };
      return reply.send(body);
    } catch (err) {
      app.log.error(err);
      return serverError(reply, "Error al obtener categorías");
    }
  });

  app.get<{ Params: { slug: string } }>(
    "/:slug/productos",
    async (request, reply) => {
      try {
        const { slug } = request.params;

        const categoria = await prisma.category.findUnique({
          where: { slug },
        });

        if (!categoria) {
          return notFound(reply, "Categoría no encontrada", { slug });
        }

        const productos = await prisma.product.findMany({
          where: { activo: true, categoryId: categoria.id },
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
        return serverError(reply, "Error al obtener productos de la categoría");
      }
    },
  );
}
