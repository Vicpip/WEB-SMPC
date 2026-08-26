import type { FastifyInstance } from "fastify";
import { prisma } from "../db.js";
import { comparePassword } from "../utils/hash.js";
import { authHook } from "../middleware/auth.js";
import { badRequest, serverError } from "../utils/errors.js";

interface LoginBody {
  email: string;
  password: string;
}

export async function authRoute(app: FastifyInstance) {
  app.post<{ Body: LoginBody }>("/login", async (request, reply) => {
    try {
      const { email, password } = request.body ?? {};

      if (!email || !password) {
        return badRequest(reply, "Email y contraseña son requeridos");
      }

      const admin = await prisma.adminUser.findUnique({ where: { email } });
      if (!admin) {
        return reply.status(401).send({ error: "Credenciales inválidas" });
      }

      const valido = await comparePassword(password, admin.passwordHash);
      if (!valido) {
        return reply.status(401).send({ error: "Credenciales inválidas" });
      }

      const token = await reply.jwtSign({
        id: admin.id,
        email: admin.email,
        role: admin.role,
        name: admin.name,
      });

      return reply.send({
        token,
        user: { id: admin.id, email: admin.email, name: admin.name, role: admin.role },
      });
    } catch (err) {
      app.log.error(err);
      return serverError(reply, "Error al iniciar sesión");
    }
  });

  app.get("/me", { preHandler: authHook }, async (request, reply) => {
    try {
      const admin = await prisma.adminUser.findUnique({
        where: { id: request.user!.id },
      });

      if (!admin) {
        return reply.status(401).send({ error: "No autorizado" });
      }

      return reply.send({
        data: { id: admin.id, email: admin.email, name: admin.name, role: admin.role },
      });
    } catch (err) {
      app.log.error(err);
      return serverError(reply, "Error al obtener el usuario");
    }
  });
}
