import type { FastifyInstance } from "fastify";
import { AdminRole } from "@prisma/client";
import { prisma } from "../db.js";
import { authHook } from "../middleware/auth.js";
import { hashPassword } from "../utils/hash.js";
import { badRequest, serverError } from "../utils/errors.js";

const userListSelect = {
  id: true,
  email: true,
  name: true,
  role: true,
  createdAt: true,
} as const;

interface CreateAdminUserBody {
  email?: string;
  password?: string;
  name?: string;
  role?: string;
}

export async function adminUsersRoute(app: FastifyInstance) {
  app.addHook("preHandler", authHook);

  app.addHook("preHandler", async (request, reply) => {
    if (request.user!.role !== "ADMIN") {
      return reply.status(403).send({ error: "Se requiere rol ADMIN" });
    }
  });

  app.get("/", async (_request, reply) => {
    try {
      const users = await prisma.adminUser.findMany({
        select: userListSelect,
        orderBy: { createdAt: "asc" },
      });

      return reply.send({ data: users });
    } catch (err) {
      app.log.error(err);
      return serverError(reply, "Error al obtener los usuarios");
    }
  });

  app.post<{ Body: CreateAdminUserBody }>("/", async (request, reply) => {
    try {
      const body = request.body ?? {};

      if (!body.email || !body.password || !body.name) {
        return badRequest(reply, "email, password y name son requeridos");
      }
      if (body.role && !Object.values(AdminRole).includes(body.role as AdminRole)) {
        return badRequest(reply, `role debe ser uno de: ${Object.values(AdminRole).join(", ")}`);
      }

      const existing = await prisma.adminUser.findUnique({ where: { email: body.email } });
      if (existing) {
        return reply.status(409).send({ error: "El email ya existe" });
      }

      const passwordHash = await hashPassword(body.password);

      const user = await prisma.adminUser.create({
        data: {
          email: body.email.trim(),
          passwordHash,
          name: body.name.trim(),
          role: (body.role as AdminRole) ?? AdminRole.EDITOR,
        },
        select: userListSelect,
      });

      return reply.status(201).send({ data: user });
    } catch (err) {
      app.log.error(err);
      return serverError(reply, "Error al crear el usuario");
    }
  });
}
