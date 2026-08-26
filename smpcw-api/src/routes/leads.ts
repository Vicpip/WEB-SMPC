import type { FastifyInstance } from "fastify";
import { LeadStatus } from "@prisma/client";
import { prisma } from "../db.js";
import { authHook } from "../middleware/auth.js";
import { badRequest, notFound, serverError } from "../utils/errors.js";
import { sendLeadConfirmation, sendLeadNotification } from "../utils/mailer.js";

const PRODUCTOS_VALIDOS = ["impresoras", "rfid", "handhelds", "scanners", "servicio", "otro"] as const;
type ProductoValido = (typeof PRODUCTOS_VALIDOS)[number];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const RATE_LIMIT_MAX = 3;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;

const rateLimitByIp = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateLimitByIp.get(ip) ?? []).filter(
    (t) => now - t < RATE_LIMIT_WINDOW_MS,
  );

  if (timestamps.length >= RATE_LIMIT_MAX) {
    rateLimitByIp.set(ip, timestamps);
    return true;
  }

  timestamps.push(now);
  rateLimitByIp.set(ip, timestamps);
  return false;
}

interface LeadBody {
  nombre?: string;
  empresa?: string;
  telefono?: string;
  email?: string;
  producto?: string;
  mensaje?: string;
  honeypot?: string;
  source?: string;
}

function validarLead(body: LeadBody): Record<string, string> {
  const details: Record<string, string> = {};

  if (!body.nombre || body.nombre.trim().length < 2) {
    details.nombre = "El nombre debe tener al menos 2 caracteres";
  }
  if (!body.empresa || body.empresa.trim().length < 2) {
    details.empresa = "La empresa debe tener al menos 2 caracteres";
  }
  if (!body.telefono || body.telefono.trim().length < 8) {
    details.telefono = "El teléfono debe tener al menos 8 caracteres";
  }
  if (!body.email || !EMAIL_REGEX.test(body.email.trim())) {
    details.email = "El email no tiene un formato válido";
  }
  if (!body.producto || !PRODUCTOS_VALIDOS.includes(body.producto as ProductoValido)) {
    details.producto = `El producto debe ser uno de: ${PRODUCTOS_VALIDOS.join(", ")}`;
  }
  if (body.mensaje && body.mensaje.length > 1000) {
    details.mensaje = "El mensaje no puede superar los 1000 caracteres";
  }

  return details;
}

export async function leadsRoute(app: FastifyInstance) {
  app.get<{ Querystring: { status?: string } }>(
    "/",
    { preHandler: authHook },
    async (request, reply) => {
      try {
        const { status } = request.query;
        const validStatus =
          status && Object.values(LeadStatus).includes(status as LeadStatus)
            ? (status as LeadStatus)
            : undefined;

        const [leads, total] = await Promise.all([
          prisma.lead.findMany({
            where: validStatus ? { status: validStatus } : undefined,
            orderBy: { createdAt: "desc" },
          }),
          prisma.lead.count({ where: validStatus ? { status: validStatus } : undefined }),
        ]);

        return reply.send({ data: leads, total });
      } catch (err) {
        app.log.error(err);
        return serverError(reply, "Error al obtener los leads");
      }
    },
  );

  app.post<{ Body: LeadBody }>("/", async (request, reply) => {
    try {
      const body = request.body ?? {};

      if (body.honeypot) {
        return reply.send({ success: true });
      }

      if (isRateLimited(request.ip)) {
        return reply.status(429).send({ error: "Demasiadas solicitudes, intenta más tarde" });
      }

      const details = validarLead(body);
      if (Object.keys(details).length > 0) {
        return reply.status(400).send({ error: "Datos inválidos", details });
      }

      const lead = await prisma.lead.create({
        data: {
          nombre: body.nombre!.trim(),
          empresa: body.empresa!.trim(),
          telefono: body.telefono!.trim(),
          email: body.email!.trim(),
          producto: body.producto!,
          mensaje: body.mensaje?.trim() || null,
          source: body.source || "quote-form-home",
        },
      });

      // Enviar emails en paralelo, sin bloquear la respuesta
      Promise.all([sendLeadConfirmation(lead), sendLeadNotification(lead)]).catch((err) =>
        console.error("Email error:", err),
      );

      return reply.send({
        success: true,
        message: "Tu solicitud fue recibida. Te contactaremos pronto.",
      });
    } catch (err) {
      app.log.error(err);
      return serverError(reply, "Error al registrar la solicitud");
    }
  });

  app.patch<{ Params: { id: string }; Body: { status?: string } }>(
    "/:id/status",
    { preHandler: authHook },
    async (request, reply) => {
      try {
        const { id } = request.params;
        const { status } = request.body ?? {};

        if (!status || !Object.values(LeadStatus).includes(status as LeadStatus)) {
          return badRequest(
            reply,
            `status debe ser uno de: ${Object.values(LeadStatus).join(", ")}`,
          );
        }

        const existing = await prisma.lead.findUnique({ where: { id } });
        if (!existing) {
          return notFound(reply, "Lead no encontrado", { id });
        }

        const lead = await prisma.lead.update({
          where: { id },
          data: { status: status as LeadStatus },
        });

        return reply.send({ data: lead });
      } catch (err) {
        app.log.error(err);
        return serverError(reply, "Error al actualizar el estado del lead");
      }
    },
  );
}
