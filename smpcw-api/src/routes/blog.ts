import type { FastifyInstance } from "fastify";
import { BlogStatus } from "@prisma/client";
import { prisma } from "../db.js";
import { authHook } from "../middleware/auth.js";
import { notFound, serverError } from "../utils/errors.js";
import { slugify } from "../utils/slugify.js";
import type {
  ApiResponse,
  BlogPostAdmin,
  BlogPostDetail,
  BlogPostSummary,
} from "../types/api.js";

const MAX_LIMIT = 20;
const DEFAULT_LIMIT = 10;

const summarySelect = {
  id: true,
  slug: true,
  title: true,
  excerpt: true,
  coverImageUrl: true,
  publishedAt: true,
  author: { select: { name: true } },
  metaTitle: true,
  metaDescription: true,
} as const;

const fullSelect = {
  id: true,
  slug: true,
  title: true,
  excerpt: true,
  contentHtml: true,
  coverImageUrl: true,
  status: true,
  publishedAt: true,
  author: { select: { id: true, name: true } },
  metaTitle: true,
  metaDescription: true,
  ogImageUrl: true,
  createdAt: true,
  updatedAt: true,
} as const;

interface Pagination {
  page: number;
  limit: number;
}

function parsePagination(query: { page?: string; limit?: string }): Pagination {
  const page = Math.max(1, Number.parseInt(query.page ?? "1", 10) || 1);
  const limit = Math.min(
    MAX_LIMIT,
    Math.max(1, Number.parseInt(query.limit ?? String(DEFAULT_LIMIT), 10) || DEFAULT_LIMIT),
  );
  return { page, limit };
}

interface BlogPostBody {
  title?: string;
  slug?: string;
  excerpt?: string;
  contentHtml?: string;
  coverImageUrl?: string;
  status?: string;
  metaTitle?: string;
  metaDescription?: string;
  ogImageUrl?: string;
}

const URL_REGEX = /^https?:\/\/.+/i;
const VALID_STATUSES = Object.values(BlogStatus);

function validarCreate(body: BlogPostBody): Record<string, string> {
  const details: Record<string, string> = {};

  if (!body.title || body.title.trim().length < 5) {
    details.title = "El título debe tener al menos 5 caracteres";
  }
  if (!body.contentHtml || body.contentHtml.trim().length < 10) {
    details.contentHtml = "El contenido debe tener al menos 10 caracteres";
  }
  if (body.coverImageUrl && !URL_REGEX.test(body.coverImageUrl)) {
    details.coverImageUrl = "coverImageUrl debe ser una URL válida";
  }
  if (body.status && !VALID_STATUSES.includes(body.status as BlogStatus)) {
    details.status = `status debe ser uno de: ${VALID_STATUSES.join(", ")}`;
  }

  return details;
}

function validarUpdate(body: BlogPostBody): Record<string, string> {
  const details: Record<string, string> = {};

  if (body.title !== undefined && body.title.trim().length < 5) {
    details.title = "El título debe tener al menos 5 caracteres";
  }
  if (body.contentHtml !== undefined && body.contentHtml.trim().length < 10) {
    details.contentHtml = "El contenido debe tener al menos 10 caracteres";
  }
  if (body.coverImageUrl && !URL_REGEX.test(body.coverImageUrl)) {
    details.coverImageUrl = "coverImageUrl debe ser una URL válida";
  }
  if (body.status && !VALID_STATUSES.includes(body.status as BlogStatus)) {
    details.status = `status debe ser uno de: ${VALID_STATUSES.join(", ")}`;
  }

  return details;
}

export async function blogRoute(app: FastifyInstance) {
  app.get<{ Querystring: { page?: string; limit?: string } }>(
    "/",
    async (request, reply) => {
      try {
        const { page, limit } = parsePagination(request.query);

        const [posts, total] = await Promise.all([
          prisma.blogPost.findMany({
            where: { status: BlogStatus.PUBLISHED },
            select: summarySelect,
            orderBy: { publishedAt: "desc" },
            skip: (page - 1) * limit,
            take: limit,
          }),
          prisma.blogPost.count({ where: { status: BlogStatus.PUBLISHED } }),
        ]);

        const body: ApiResponse<BlogPostSummary[]> & {
          total: number;
          page: number;
          limit: number;
          totalPages: number;
        } = {
          data: posts,
          total,
          page,
          limit,
          totalPages: Math.max(1, Math.ceil(total / limit)),
        };
        return reply.send(body);
      } catch (err) {
        app.log.error(err);
        return serverError(reply, "Error al obtener los artículos");
      }
    },
  );

  app.get<{ Querystring: { page?: string; limit?: string } }>(
    "/admin/posts",
    { preHandler: authHook },
    async (request, reply) => {
      try {
        const { page, limit } = parsePagination(request.query);

        const [posts, total] = await Promise.all([
          prisma.blogPost.findMany({
            select: fullSelect,
            orderBy: { updatedAt: "desc" },
            skip: (page - 1) * limit,
            take: limit,
          }),
          prisma.blogPost.count(),
        ]);

        const body: ApiResponse<BlogPostAdmin[]> & {
          total: number;
          page: number;
          limit: number;
          totalPages: number;
        } = {
          data: posts,
          total,
          page,
          limit,
          totalPages: Math.max(1, Math.ceil(total / limit)),
        };
        return reply.send(body);
      } catch (err) {
        app.log.error(err);
        return serverError(reply, "Error al obtener los artículos");
      }
    },
  );

  app.get<{ Params: { slug: string } }>(
    "/admin/:slug",
    { preHandler: authHook },
    async (request, reply) => {
      try {
        const { slug } = request.params;

        const post = await prisma.blogPost.findUnique({
          where: { slug },
          select: fullSelect,
        });

        if (!post) {
          return notFound(reply, "Artículo no encontrado", { slug });
        }

        const body: ApiResponse<BlogPostDetail> = { data: post };
        return reply.send(body);
      } catch (err) {
        app.log.error(err);
        return serverError(reply, "Error al obtener el artículo");
      }
    },
  );

  app.get<{ Params: { slug: string } }>("/:slug", async (request, reply) => {
    try {
      const { slug } = request.params;

      const post = await prisma.blogPost.findUnique({
        where: { slug },
        select: fullSelect,
      });

      if (!post || post.status !== BlogStatus.PUBLISHED) {
        return notFound(reply, "Artículo no encontrado", { slug });
      }

      const body: ApiResponse<BlogPostDetail> = { data: post };
      return reply.send(body);
    } catch (err) {
      app.log.error(err);
      return serverError(reply, "Error al obtener el artículo");
    }
  });

  app.post<{ Body: BlogPostBody }>("/", { preHandler: authHook }, async (request, reply) => {
    try {
      const body = request.body ?? {};

      const details = validarCreate(body);
      if (Object.keys(details).length > 0) {
        return reply.status(400).send({ error: "Datos inválidos", details });
      }

      const slug = body.slug?.trim() ? slugify(body.slug) : slugify(body.title!);
      const status = (body.status as BlogStatus) ?? BlogStatus.DRAFT;

      const existing = await prisma.blogPost.findUnique({ where: { slug } });
      if (existing) {
        return reply.status(409).send({ error: "El slug ya existe", slug });
      }

      const post = await prisma.blogPost.create({
        data: {
          title: body.title!.trim(),
          slug,
          excerpt: body.excerpt?.trim() || null,
          contentHtml: body.contentHtml!,
          coverImageUrl: body.coverImageUrl?.trim() || null,
          status,
          publishedAt: status === BlogStatus.PUBLISHED ? new Date() : null,
          authorId: request.user!.id,
          metaTitle: body.metaTitle?.trim() || null,
          metaDescription: body.metaDescription?.trim() || null,
          ogImageUrl: body.ogImageUrl?.trim() || null,
        },
        select: fullSelect,
      });

      const responseBody: ApiResponse<BlogPostDetail> = { data: post };
      return reply.status(201).send(responseBody);
    } catch (err) {
      app.log.error(err);
      return serverError(reply, "Error al crear el artículo");
    }
  });

  app.patch<{ Params: { slug: string }; Body: BlogPostBody }>(
    "/:slug",
    { preHandler: authHook },
    async (request, reply) => {
      try {
        const { slug } = request.params;
        const body = request.body ?? {};

        const details = validarUpdate(body);
        if (Object.keys(details).length > 0) {
          return reply.status(400).send({ error: "Datos inválidos", details });
        }

        const existing = await prisma.blogPost.findUnique({ where: { slug } });
        if (!existing) {
          return notFound(reply, "Artículo no encontrado", { slug });
        }

        let publishedAt = existing.publishedAt;
        if (body.status === BlogStatus.PUBLISHED && !existing.publishedAt) {
          publishedAt = new Date();
        } else if (body.status === BlogStatus.DRAFT) {
          publishedAt = null;
        }

        const post = await prisma.blogPost.update({
          where: { slug },
          data: {
            ...(body.title !== undefined ? { title: body.title.trim() } : {}),
            ...(body.excerpt !== undefined ? { excerpt: body.excerpt.trim() || null } : {}),
            ...(body.contentHtml !== undefined ? { contentHtml: body.contentHtml } : {}),
            ...(body.coverImageUrl !== undefined
              ? { coverImageUrl: body.coverImageUrl.trim() || null }
              : {}),
            ...(body.status !== undefined ? { status: body.status as BlogStatus } : {}),
            publishedAt,
            ...(body.metaTitle !== undefined ? { metaTitle: body.metaTitle.trim() || null } : {}),
            ...(body.metaDescription !== undefined
              ? { metaDescription: body.metaDescription.trim() || null }
              : {}),
            ...(body.ogImageUrl !== undefined
              ? { ogImageUrl: body.ogImageUrl.trim() || null }
              : {}),
          },
          select: fullSelect,
        });

        const responseBody: ApiResponse<BlogPostDetail> = { data: post };
        return reply.send(responseBody);
      } catch (err) {
        app.log.error(err);
        return serverError(reply, "Error al actualizar el artículo");
      }
    },
  );

  app.delete<{ Params: { slug: string } }>(
    "/:slug",
    { preHandler: authHook },
    async (request, reply) => {
      try {
        if (request.user!.role !== "ADMIN") {
          return reply
            .status(403)
            .send({ error: "Se requiere rol ADMIN para eliminar artículos" });
        }

        const { slug } = request.params;

        const existing = await prisma.blogPost.findUnique({ where: { slug } });
        if (!existing) {
          return notFound(reply, "Artículo no encontrado", { slug });
        }

        await prisma.blogPost.delete({ where: { slug } });

        return reply.send({ success: true, message: "Artículo eliminado" });
      } catch (err) {
        app.log.error(err);
        return serverError(reply, "Error al eliminar el artículo");
      }
    },
  );
}
