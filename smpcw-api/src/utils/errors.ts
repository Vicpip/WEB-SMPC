import type { FastifyReply } from "fastify";
import type { ApiError } from "../types/api.js";

export function notFound(
  reply: FastifyReply,
  message: string,
  extra?: Record<string, unknown>,
) {
  const body: ApiError = { error: message, ...extra };
  return reply.status(404).send(body);
}

export function badRequest(reply: FastifyReply, message: string) {
  const body: ApiError = { error: message };
  return reply.status(400).send(body);
}

export function serverError(reply: FastifyReply, message: string) {
  const body: ApiError = { error: message };
  return reply.status(500).send(body);
}
