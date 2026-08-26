# smpcw-api

API REST para el sitio web de Servicios Main PC.

## Stack

Fastify 5 · TypeScript · Prisma 6 · PostgreSQL 18
JWT · bcryptjs · nodemailer · @fastify/multipart

## Variables de entorno requeridas

Ver `.env.example`

## Scripts

- `npm run dev` → desarrollo con hot-reload
- `npm run build` → compilar TypeScript
- `npm run start` → producción
- `npm run db:migrate` → correr migraciones
- `npm run db:seed` → poblar DB inicial
- `npm run db:studio` → Prisma Studio (UI de DB)

## Endpoints principales

- GET  /health
- GET  /api/categorias
- GET  /api/productos
- GET  /api/productos/:slug
- GET  /api/settings
- POST /api/leads
- POST /api/auth/login
- GET  /api/auth/me
- GET  /api/blog
- GET  /api/blog/:slug
- GET/POST/PATCH/DELETE /api/admin/*
