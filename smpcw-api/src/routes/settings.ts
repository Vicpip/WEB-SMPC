import type { FastifyInstance } from "fastify";
import { prisma } from "../db.js";
import { authHook } from "../middleware/auth.js";
import { badRequest, notFound, serverError } from "../utils/errors.js";
import type { ApiResponse } from "../types/api.js";

interface SettingValueLabel {
  value: string;
  label: string | null;
}

interface UpdateSettingBody {
  value?: string;
}

export async function settingsRoute(app: FastifyInstance) {
  app.get("/", async (_request, reply) => {
    try {
      const settings = await prisma.setting.findMany();

      const grouped: Record<string, Record<string, SettingValueLabel>> = {};
      for (const setting of settings) {
        const group = setting.group ?? "otros";
        grouped[group] ??= {};
        grouped[group][setting.key] = { value: setting.value, label: setting.label };
      }

      const body: ApiResponse<Record<string, Record<string, SettingValueLabel>>> = {
        data: grouped,
      };
      return reply.send(body);
    } catch (err) {
      app.log.error(err);
      return serverError(reply, "Error al obtener la configuración");
    }
  });

  app.patch<{ Params: { key: string }; Body: UpdateSettingBody }>(
    "/:key",
    { preHandler: authHook },
    async (request, reply) => {
      try {
        const { key } = request.params;
        const { value } = request.body ?? {};

        if (typeof value !== "string") {
          return badRequest(reply, "value es requerido");
        }

        const existing = await prisma.setting.findUnique({ where: { key } });
        if (!existing) {
          return notFound(reply, "Configuración no encontrada", { key });
        }

        const setting = await prisma.setting.update({
          where: { key },
          data: { value },
        });

        const body: ApiResponse<typeof setting> = { data: setting };
        return reply.send(body);
      } catch (err) {
        app.log.error(err);
        return serverError(reply, "Error al actualizar la configuración");
      }
    },
  );
}
