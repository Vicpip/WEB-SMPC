import jwt from "@fastify/jwt";
import type { FastifyInstance } from "fastify";

export interface JwtPayload {
  id: string;
  email: string;
  role: string;
  name: string | null;
}

declare module "@fastify/jwt" {
  interface FastifyJWT {
    payload: JwtPayload;
    user: JwtPayload;
  }
}

export async function registerJwt(app: FastifyInstance) {
  await app.register(jwt, {
    secret: process.env.JWT_SECRET as string,
    sign: { expiresIn: "8h" },
  });
}
