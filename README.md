# SMPC Web — Monorepo

Sitio web B2B de Servicios Main PC, reseller autorizado de Zebra Technologies en México.

## Proyectos

| Proyecto | Descripción | Puerto local |
|----------|-------------|--------------|
| smpcw-api | API REST (Fastify + Prisma + PostgreSQL) | 3002 |
| smpcw-admin | Panel de administración (Next.js) | 3003 |
| smpcw-web | Sitio público (Next.js SSR) | 3000 |

## Dominios de producción

| Proyecto | Dominio |
|----------|---------|
| smpcw-web | serviciosmainpc.com |
| smpcw-api | api.serviciosmainpc.com |
| smpcw-admin | admin.serviciosmainpc.com |

## Requisitos

- Node.js 22+
- PostgreSQL 18+
- npm 10+

## Desarrollo local

### 1. Clonar el repo

```
git clone https://github.com/vicpip/smpc-web.git
cd smpc-web
```

### 2. Instalar dependencias en cada proyecto

```
cd smpcw-api && npm install
cd ../smpcw-admin && npm install
cd ../smpcw-web && npm install
```

### 3. Variables de entorno

Copia los .env.example de cada proyecto:

```
cp smpcw-api/.env.example smpcw-api/.env
cp smpcw-admin/.env.example smpcw-admin/.env.local
cp smpcw-web/.env.example smpcw-web/.env.local
```

Completa los valores en cada .env.

### 4. Base de datos

```
cd smpcw-api
npx prisma migrate dev
npm run db:seed
```

### 5. Levantar los 3 servidores

```
Terminal 1: cd smpcw-api   && npm run dev
Terminal 2: cd smpcw-admin && npm run dev
Terminal 3: cd smpcw-web   && npm run dev
```

## Stack

- **smpcw-api**: Fastify 5, TypeScript, Prisma 6, PostgreSQL 18, JWT, bcryptjs, nodemailer
- **smpcw-admin**: Next.js 16, TypeScript, Tailwind CSS, Tiptap
- **smpcw-web**: Next.js 16, TypeScript, Tailwind CSS v4, Framer Motion

## Producción

VPS Ubuntu 24.04 — Nginx + PM2 + Certbot (Let's Encrypt)
