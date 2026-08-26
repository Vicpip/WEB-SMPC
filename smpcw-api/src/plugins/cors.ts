import cors from "@fastify/cors";
import type { FastifyInstance } from "fastify";

export async function registerCors(app: FastifyInstance) {
  const configuredOrigin = process.env.CORS_ORIGIN ?? "http://localhost:3000";

  const allowedOrigins =
    process.env.NODE_ENV === "production"
      ? [configuredOrigin]
      : Array.from(
          new Set([
            configuredOrigin,
            "http://localhost:3000",
            "http://localhost:3003",
          ]),
        );

  await app.register(cors, {
    origin: allowedOrigins,
  });
}
