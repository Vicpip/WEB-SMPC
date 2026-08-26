import fs from "node:fs";
import path from "node:path";
import { randomUUID } from "node:crypto";
import type { FastifyInstance } from "fastify";
import { prisma } from "../db.js";
import { authHook } from "../middleware/auth.js";
import { badRequest, notFound, serverError } from "../utils/errors.js";
import type { ApiResponse } from "../types/api.js";

const ALLOWED_MIME_TO_EXT: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
};

const UPLOAD_DIR = path.join(process.cwd(), "uploads", "productos");

interface UploadedFile {
  url: string;
  originalName: string;
  size: number;
}

interface SkippedFile {
  originalName: string;
  reason: string;
}

interface SetMainBody {
  url?: string;
}

export async function uploadsRoute(app: FastifyInstance) {
  app.addHook("preHandler", authHook);

  fs.mkdirSync(UPLOAD_DIR, { recursive: true });

  app.post("/productos", async (request, reply) => {
    try {
      const uploaded: UploadedFile[] = [];
      const skipped: SkippedFile[] = [];
      let total = 0;

      const parts = request.files();

      for await (const part of parts) {
        total += 1;

        const ext = ALLOWED_MIME_TO_EXT[part.mimetype];
        if (!ext) {
          await part.toBuffer();
          skipped.push({ originalName: part.filename, reason: "Tipo no permitido" });
          continue;
        }

        const buffer = await part.toBuffer();
        const filename = `${randomUUID()}-${Date.now()}.${ext}`;
        const filePath = path.join(UPLOAD_DIR, filename);
        await fs.promises.writeFile(filePath, buffer);

        uploaded.push({
          url: `/uploads/productos/${filename}`,
          originalName: part.filename,
          size: buffer.length,
        });
      }

      return reply.send({
        uploaded,
        skipped,
        total,
        uploadedCount: uploaded.length,
        skippedCount: skipped.length,
      });
    } catch (err) {
      app.log.error(err);
      return serverError(reply, "Error al subir las imágenes");
    }
  });

  app.post<{ Params: { slug: string }; Body: SetMainBody }>(
    "/productos/:slug/set-main",
    async (request, reply) => {
      try {
        const { slug } = request.params;
        const url = request.body?.url;

        if (!url || !url.trim()) {
          return badRequest(reply, "url es requerida");
        }

        const producto = await prisma.product.findUnique({ where: { slug } });
        if (!producto) {
          return notFound(reply, "Producto no encontrado", { slug });
        }

        const updated = await prisma.product.update({
          where: { slug },
          data: { imagenPrincipal: url.trim() },
          select: { slug: true, imagenPrincipal: true },
        });

        const body: ApiResponse<typeof updated> = { data: updated };
        return reply.send(body);
      } catch (err) {
        app.log.error(err);
        return serverError(reply, "Error al actualizar la imagen principal");
      }
    },
  );
}
