import "dotenv/config";
import path from "node:path";
import Fastify from "fastify";
import multipart from "@fastify/multipart";
import fastifyStatic from "@fastify/static";
import { registerCors } from "./plugins/cors.js";
import { registerJwt } from "./plugins/jwt.js";
import { healthRoute } from "./routes/health.js";
import { productosRoute } from "./routes/productos.js";
import { productosAdminRoute } from "./routes/productos-admin.js";
import { categoriasRoute } from "./routes/categorias.js";
import { settingsRoute } from "./routes/settings.js";
import { authRoute } from "./routes/auth.js";
import { leadsRoute } from "./routes/leads.js";
import { blogRoute } from "./routes/blog.js";
import { adminUsersRoute } from "./routes/admin-users.js";
import { uploadsRoute } from "./routes/uploads.js";

const app = Fastify({
  logger: process.env.NODE_ENV === "development",
});

await registerCors(app);
await registerJwt(app);
await app.register(multipart, {
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB por archivo
    files: 20, // máximo 20 archivos por request
  },
});

if (process.env.NODE_ENV === "development") {
  await app.register(fastifyStatic, {
    root: path.join(process.cwd(), "uploads"),
    prefix: "/uploads/",
  });
}

await app.register(healthRoute);
await app.register(productosRoute, { prefix: "/api/productos" });
await app.register(productosAdminRoute, { prefix: "/api/admin/productos" });
await app.register(categoriasRoute, { prefix: "/api/categorias" });
await app.register(settingsRoute, { prefix: "/api/settings" });
await app.register(authRoute, { prefix: "/api/auth" });
await app.register(leadsRoute, { prefix: "/api/leads" });
await app.register(blogRoute, { prefix: "/api/blog" });
await app.register(adminUsersRoute, { prefix: "/api/admin/users" });
await app.register(uploadsRoute, { prefix: "/api/admin/uploads" });

const port = Number(process.env.PORT ?? 3002);

try {
  await app.listen({ port, host: "0.0.0.0" });
  console.log(`smpcw-api corriendo en http://localhost:${port}`);
} catch (err) {
  app.log.error(err);
  process.exit(1);
}
