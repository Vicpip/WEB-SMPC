# Reporte de Investigación: Migración smpc-web → Arquitectura VPS (SSR + API + Admin)

**Fecha:** 2026-08-24
**Alcance:** Solo investigación. No se modificó ningún archivo del proyecto.
**Objetivo:** Servir de base para ejecutar la migración de `smpc-web` (Next.js static export en Cloudflare Pages) hacia una arquitectura de tres proyectos en VPS propia: `smpc-web` (SSR), `smpc-api` (Fastify + Prisma + Postgres) y `smpc-admin` (panel admin).

---

## 0. Hallazgo previo importante: el CLAUDE.md del proyecto está desactualizado

`CLAUDE.md` describe el stack como **Next.js 14**. La instalación real es:

| Paquete | package.json | node_modules (instalado) |
|---|---|---|
| `next` | `16.2.9` | `16.2.9` |
| `react` / `react-dom` | `19.2.4` | — |
| `lucide-react` | `^1.21.0` | `1.21.0` |

Es decir, el proyecto ya corre sobre **Next.js 16** (App Router), no Next 14. Esto no bloquea la migración, pero:
- Vale la pena actualizar `CLAUDE.md` para que no desinforme a futuras sesiones.
- Al planear el paso a SSR, hay que validar el comportamiento de `fetch`/caching de Next 16 específicamente (el default de cacheo de `fetch` en Server Components ha cambiado entre versiones mayores de Next; no asumir el comportamiento de Next 14).

---

## 1. Estructura del proyecto

```
app/
  layout.tsx                                  # Root layout, fonts (Bebas Neue, Inter, DM Sans), metadata global
  page.tsx                                     # Home — orquesta 10 secciones/componentes
  nosotros/page.tsx
  poliza-de-servicio/page.tsx                  # (nuevo, sin commitear)
  productos/page.tsx                           # Catálogo (hub de 4 categorías)
  productos/[category]/page.tsx                # Listado por categoría (generateStaticParams)
  productos/[category]/[series]/page.tsx       # Ficha de producto (generateStaticParams)
  soluciones/layout.tsx                        # Navbar+Footer compartidos
  soluciones/manufactura/page.tsx
  soluciones/almacen/page.tsx
  soluciones/retail/page.tsx

components/                                    # 27 componentes, uno por sección/feature
  Navbar.tsx, Footer.tsx, Hero.tsx, CredibilityBar.tsx, IndustrySolutions.tsx,
  ProductPortfolio.tsx, AboutUs.tsx, WhyUs.tsx, PrinterServices.tsx,
  ClientPortal.tsx (nuevo), Consumables.tsx, QuoteForm.tsx, LogoMarquee.tsx,
  NosotrosContent.tsx, PolizaContent.tsx (nuevo), SolucionPage.tsx, LazyVideo.tsx (nuevo)
  catalog/
    CatalogHub.tsx, CategoryGrid.tsx, CategoryHero.tsx, Breadcrumb.tsx,
    ModelBadge.tsx, ProductCard.tsx, ProductGallery.tsx, SpecsTable.tsx

data/
  soluciones.ts                                 # Contenido hardcodeado de las 3 páginas de industria
  productos/
    impresoras/  zt600.json zt400.json zt200.json zd621.json zd421.json zq6.json   (6)
    rfid/        tc22r.json rfd40.json fxr90.json fx7500.json atr7000.json         (5)
    handhelds/   tc701.json tc501.json mc3300x.json                                (3)
    scanners/    ds3600-sr.json ds3600-dp.json ds4600.json sp72.json ds9900.json   (5)
                                                                     Total: 19 series

lib/
  types/catalog.ts                              # Fuente de verdad del tipo ProductSeries
  data/catalog/{index,impresoras,handhelds,rfid,scanners}.ts   # Carga JSONs como imports estáticos
  utils/images.ts                                # resolveProductImage() — depende de `fs`, solo server/build

public/
  IMG/            # gitignored (~pesado) — NO está en el repo git
  pdf_zebra/      # gitignored — NO está en el repo git
  _headers        # Headers de seguridad para Cloudflare Pages (X-Frame-Options, etc.)
```

**Total de páginas de ruta:** 10 (incluyendo 2 rutas dinámicas con `generateStaticParams`).
**Total de componentes:** 27 archivos `.tsx` en `components/`.
**Cero uso de `fetch`, `axios`, `useSWR` o `process.env`** en todo el código — el sitio es 100% datos estáticos importados en build time.

### Archivos nuevos sin commitear (relevantes para la migración)
`components/ClientPortal.tsx`, `components/LazyVideo.tsx`, `components/PolizaContent.tsx`, `app/poliza-de-servicio/` — es una sección nueva ("Pólizas de Servicio") con su propio hero, planes, cobertura, portal digital y condiciones. Es contenido 100% hardcodeado en el componente (no en `data/`), candidato a moverse a CMS/API si se quiere que el admin lo edite, pero no es indispensable para el MVP de la migración.

También hay dos archivos sueltos en `public/` que no deberían commitearse: `public/pdf_zebra.zip` y `public/09_Industries - Acceso directo.lnk` (un acceso directo de Windows). No los toqué — solo los señalo.

---

## 2. Análisis del static export actual

### 2.1 Configuración actual
```ts
// next.config.ts
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
};
```
Sin middleware, sin route handlers (`app/api/*`), sin `revalidate`, sin `dynamic = "force-dynamic"` en ninguna página. El proyecto es un caso de static export "de libro".

### 2.2 Uso de APIs del navegador — **todo correctamente guardado**
Búsqueda exhaustiva de `window.`, `document.`, `localStorage`, `navigator.` en `components/` y `app/`:

| Archivo | Uso | ¿Guardado con "use client"? |
|---|---|---|
| `Footer.tsx:20-22,229` | `window.scrollY`, `window.addEventListener`, `window.scrollTo` | ✅ |
| `Navbar.tsx:197-199,205,234` | `window.scrollY`, `document.getElementById`, `document.querySelector`, `IntersectionObserver` | ✅ |
| `Hero.tsx:163,185` | `document.querySelector(...).scrollIntoView` | ✅ |
| `PrinterServices.tsx:53` | `document.querySelector(...).scrollIntoView` | ✅ |

No hay ningún caso de API de navegador usada sin guardia — **no hay riesgo de hydration error por esto**. Esto simplifica la migración: no hace falta salir a cazar bugs de `window is not defined`.

### 2.3 Componentes cliente vs. servidor
19 archivos tienen `"use client"`, pero solo 9 usan hooks reales (`useState`/`useEffect`/`useRef`):

- **Con hooks/estado real:** `Footer`, `Navbar`, `Hero`, `QuoteForm`, `Consumables` (filtro), `WhyUs` (count-up), `SolucionPage` (galería/lightbox/video activo), `catalog/ProductGallery` (carrusel), `LazyVideo` (play toggle).
- **"use client" solo por Framer Motion** (sin hooks, son presentacionales puros — podrían renderizarse en servidor si no usaran `motion.*`): `AboutUs`, `ClientPortal`, `IndustrySolutions`, `ProductPortfolio`, `PolizaContent`, `catalog/CategoryGrid`, `catalog/CategoryHero`.
- **Ya son Server Components hoy** (sin "use client"): `CredibilityBar`, `LogoMarquee`, `NosotrosContent`, `catalog/Breadcrumb`, `catalog/ModelBadge`, `catalog/SpecsTable`, `catalog/CatalogHub`, `catalog/ProductCard`.

Ninguno de estos componentes necesita cambios de código para funcionar bajo SSR — Framer Motion y los hooks de React funcionan igual en App Router SSR que en export estático. **El árbol de componentes no es un obstáculo para la migración.**

### 2.4 `next/image` y `unoptimized: true`
Todas las instancias de `<Image>` (más de 15 en el código) usan `unoptimized` explícito o heredado de la config global. Al pasar a SSR en la VPS:
- Se puede **quitar `unoptimized: true`** y dejar que Next optimice imágenes en servidor (usa `sharp`; Node 22 en la VPS lo soporta sin problema). Esto reduce peso de imágenes servidas — recomendado como mejora de performance post-migración, no es bloqueante.
- Si las imágenes de producto pasan a vivir en la API (subidas desde el admin) en vez de `public/IMG/`, hay que configurar `images.remotePatterns` para el dominio `api.serviciosmainpc.com` (o servir las imágenes optimizadas por Next desde `public/` igual, si se decide mantenerlas como archivos estáticos en el propio VPS de `smpc-web`).

### 2.5 El obstáculo real no es de código — es `lib/utils/images.ts`
```ts
// lib/utils/images.ts
export function resolveProductImage(relPath?: string | null): string | null {
  if (!relPath || isTiff(relPath)) return null;
  const normalized = relPath.replace(/^\/?IMG\//, "");
  const abs = path.join(IMG_ROOT, normalized);   // usa fs.existsSync sobre public/IMG
  return fs.existsSync(abs) ? `/IMG/${normalized}` : null;
}
```
Esta función usa `fs` para **verificar en disco, en build/server time, que la imagen referenciada en el JSON realmente existe**, y rechaza `.tif`/`.tiff`. Es la única pieza de "lógica de negocio" no trivial del data layer actual. Cuando los productos se muevan a la API/BD:
- Esta validación (existencia de archivo + rechazo de formatos no soportados) debe moverse al **flujo de subida de imágenes en smpc-admin/smpc-api**, no al render de la página — en la nueva arquitectura una imagen que ya está en la BD se asume válida.
- Es una función pura y sin dependencias de Next — no bloquea la migración, solo hay que decidir dónde vive la responsabilidad de validar en el nuevo flujo.

### 2.6 Hallazgo crítico: el formulario de cotización no envía nada a ningún lado
```tsx
// components/QuoteForm.tsx:106-122
const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault();
  setTouched({...});
  if (hasErrors) return;
  if (honeyRef.current?.value) { setSubmitted(true); return; }  // honeypot: falso "success" para bots
  setSubmitted(true);   // ← no hay fetch/POST. Solo cambia estado local.
};
```
Hoy, **ningún lead se guarda ni se envía a ningún sitio** — el formulario solo simula éxito en el cliente. Esto no es una regresión de la migración, es el estado actual. Implica que:
- La captura de leads (`smpc-api` → tabla `Lead`) es **funcionalidad nueva**, no un "lift and shift". Hay que diseñarla desde cero: endpoint, validación server-side (el honeypot actual es 100% client-side y trivialmente evadible), rate limiting, y notificación (email o webhook) al equipo de ventas.
- La validación client-side existente (`validate()` en `QuoteForm.tsx:48-61`) es reutilizable tal cual como validación de UX; pero se necesita validación equivalente en el servidor.

### 2.7 Enlaces externos ya presentes (fuera de alcance de la migración)
`components/ClientPortal.tsx`, `components/Navbar.tsx` y `components/PolizaContent.tsx` enlazan a `https://clientes.mainservicepc.com/` — un portal de clientes ya existente en otro dominio/proyecto (aparentemente la empresa hermana `mgtecnoimpresiones.mx` o un sistema legado). No es parte de este proyecto ni de esta migración; solo mapeo la referencia para que no se confunda con el futuro `smpc-admin`.

### 2.8 `public/_headers` no aplica en Nginx
```
/*
  X-Frame-Options: DENY
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()
```
Este archivo es específico de Cloudflare Pages. Al mudarse a Nginx + Node en la VPS, estos headers deben migrarse a la config de Nginx (o a `headers()` en `next.config.ts`, que sí funciona en modo SSR — no funcionaba en `export`). Recomiendo además añadir `Strict-Transport-Security` y una `Content-Security-Policy` básica, que hoy no existen.

---

## 3. Análisis de los datos actuales

### 3.1 `lib/types/catalog.ts` — la fuente de verdad del modelo de datos

Campos de `ProductSeries` (ver `lib/types/catalog.ts:30-67`):

| Campo | Tipo | Notas |
|---|---|---|
| `id` | `string` | slug único, usado en la URL (`/productos/[category]/[series]`) |
| `nombre` | `string` | |
| `modelos` | `string[]` | ej. `["ZT610","ZT620"]` — una "serie" agrupa 1-4 modelos comerciales |
| `categoria` | `"impresoras"｜"handhelds"｜"rfid"｜"scanners"` | enum fijo hoy |
| `subcategoria` | `string` | ej. `"industrial"`, `"retail-pos"`, `"handheld-rfid"` — texto libre |
| `serie` | `string?` | opcional, ej. `"MC3x"`, `"SP72"` |
| `tagline`, `descripcion_corta`, `descripcion_larga` | `string` | |
| `caracteristicas_clave` | `string[]` | |
| `especificaciones` | `Record<string, string｜string[]｜objeto anidado>` | **ver 3.2 — el campo más complejo** |
| `mercados_aplicaciones` | `Record<string, string[]>` | ej. `{"manufactura": ["Etiquetado...", ...]}` |
| `imagen_producto` | `string?` | ruta relativa a `public/IMG` |
| `imagenes_adicionales` | `string[]?` | |
| `video` | `string?` | campo suelto, no usado por la UI actualmente (redundante con `videos[]`) |
| `video_url` | `string?` | **`@deprecated`** — se conserva solo por compatibilidad, normalizado por `getProductVideos()` |
| `videos` | `{url, titulo?}[]?` | formato actual/preferido |
| `nota_imagenes` | `string?` | nota editorial libre (ej. "convertir .tif a .webp") |
| `pdf_disponible` | `boolean` | |
| `pdf_path` | `string?` | |
| `contacto_smpc` | `{telefono, email, web}` | **idéntico en los 19 JSONs** (ver 7.1 — recomendación) |
| Bloques opcionales solo en algunos productos | `opciones_accesorios`, `software_print_dna`, `funciones_estandar`, `mobility_dna`, `zebra_dna`, `datacapture_dna`, `iot_connector`, `capacidades_desarrollo`, `rfid_reader_management`, `modelos_descripcion`, `accesorios`, `sensores_interactivos` | Ninguno se renderiza en el catálogo actual (comentario explícito en el tipo, línea 54) |

### 3.2 `especificaciones` es intencionalmente heterogéneo — decisión clave de schema

Ejemplos reales tomados de los JSONs leídos:

```json
// zt600.json — la MISMA clave contiene sub-objetos por modelo
"velocidad_maxima": { "ZT610": "14 ips / 356 mm por segundo", "ZT620": "12 ips / 305 mm por segundo" }

// tc22r.json — anidación de 3 niveles
"wifi": { "velocidades": { "6GHz_802_11ax": "Hasta 2402 Mbps", "5GHz": "...", "24GHz": "..." } }

// sp72.json — valores simples y arrays mezclados en el mismo nivel
"garantia": "3 años estándar",
"simbologias": { "1D": "...", "2D": "...", "digimarc": "..." }
```
`components/catalog/SpecsTable.tsx:14-27` ya implementa un **flattener recursivo** (`flattenSpecs`/`flattenValue`) que aplana esta estructura arbitraria a filas `label/value` para la tabla — es la prueba en código de que la forma es deliberadamente libre, no un descuido.

**Implicación de diseño:** intentar normalizar `especificaciones` en columnas relacionales de Postgres sería una sobre-ingeniería costosa y frágil (cada categoría/serie tiene claves distintas, y hasta la profundidad de anidación varía). La recomendación (ver sección 6) es guardar `especificaciones` como **`Json` (JSONB)** en Prisma/Postgres, igual que hoy vive como JSON en disco — y reutilizar/portar el mismo `flattenSpecs()` al lado de la API o del frontend para renderizarlo.

### 3.3 `data/soluciones.ts` — contenido de las 3 páginas de industria
Objeto TypeScript `const soluciones = { manufactura, almacen, retail }`, cada uno con: `meta` (SEO), `hero`, `intro`, `retos[]` (con `icono` como **nombre de string** mapeado a un componente Lucide vía `iconMap` en `SolucionPage.tsx:36-55`), `soluciones[]` (con `productos: string[]` que son **rutas hardcodeadas** tipo `/productos/impresoras/zt400`), `resultados[]` (métricas tipo `"↓40%"`, parseadas con regex en `SolucionPage.tsx:59-63` para animar el conteo), `cta`, y `mediaGallery.{videos,imagenes}`.

Es contenido editorial que cambia con poca frecuencia (3 páginas fijas). **Recomendación:** no es prioritario moverlo a BD para el MVP — se puede dejar en código, o migrarlo a un modelo simple `IndustriaSolucion` en una segunda fase si el cliente pide auto-edición. No lo incluyo como bloqueante en el schema de la sección 6, pero sí lo listo como modelo opcional.

### 3.4 `lib/utils/images.ts`
Ya cubierto en 2.5. Sin lógica de negocio adicional relevante.

### 3.5 `lib/data/catalog/index.ts` — funciones que la API deberá replicar
```ts
getAllSeries(), getSeriesByCategory(categoria), getSeriesById(id), getProductVideos(producto)
```
Estas 4 funciones son literalmente el contrato que `smpc-api` debe exponer como endpoints (`GET /products`, `GET /products?category=`, `GET /products/:id`), y `getProductVideos()` (que normaliza `videos[]` vs. el `video_url` deprecado) es lógica de normalización que conviene resolver **en el momento del seed/migración de datos**, no dejarla como deuda técnica corriendo en cada request.

---

## 4. Análisis de componentes críticos

### 4.1 ¿Quién hace fetch de datos hoy?
**Nadie.** Confirmado por búsqueda exhaustiva (`fetch(`, `axios`, `useSWR`, `process.env`) en todo `app/`, `components/`, `lib/`: cero resultados. Todo el árbol de componentes recibe datos vía props desde Server Components que a su vez importan JSONs/TS estáticos en build time (`lib/data/catalog/*.ts`, `data/soluciones.ts`).

Esto significa que la migración a SSR + API tiene un punto de inserción muy limpio: **solo hace falta reemplazar las funciones de `lib/data/catalog/index.ts`** (y el import de `data/soluciones.ts` si se decide migrarlo) por llamadas `fetch` a `smpc-api`, sin tocar ningún componente de presentación.

### 4.2 Componentes puramente de presentación (sin fetch, sin hooks)
`CredibilityBar`, `LogoMarquee`, `NosotrosContent`, `AboutUs`, `IndustrySolutions`, `ProductPortfolio`, `PrinterServices`, `ClientPortal`, `PolizaContent`, `catalog/Breadcrumb`, `catalog/ModelBadge`, `catalog/SpecsTable`, `catalog/CatalogHub`, `catalog/ProductCard`, `catalog/CategoryGrid`, `catalog/CategoryHero`. No requieren ningún cambio para SSR.

### 4.3 Componentes con hooks de navegador/estado (revisados individualmente)
| Componente | Hook/API | Riesgo en SSR |
|---|---|---|
| `Navbar.tsx` | scroll listener, `IntersectionObserver`, `usePathname()` | Ninguno — patrón estándar de App Router, ya compatible |
| `Footer.tsx` | scroll listener, `window.scrollTo` | Ninguno |
| `Hero.tsx` | Embla carousel autoplay (`setInterval`), `useReducedMotion` | Ninguno |
| `QuoteForm.tsx` | estado de formulario, refs, honeypot | Necesita el `handleSubmit` real (ver 2.6) |
| `WhyUs.tsx` / `SolucionPage.tsx` | `useInView` + `animate` (Framer Motion count-up) | Ninguno |
| `Consumables.tsx` | filtro por estado local | Ninguno — datos hardcodeados en el propio componente, no vienen de `data/productos` |
| `catalog/ProductGallery.tsx` | estado de imagen activa + manejo de `onError` para imágenes rotas | Ninguno |
| `LazyVideo.tsx` | toggle play/pause | Ninguno |

**Conclusión de la sección 4:** no hay ningún componente que "necesite cambios para SSR" en el sentido de reescritura — el único cambio estructural real es en la capa de datos (`lib/data/catalog`), no en los componentes de UI.

---

## 5. Riesgos y orden de migración recomendado

### 5.1 Riesgos principales

1. **Assets pesados no están en git.** `public/IMG/` y `public/pdf_zebra/` están en `.gitignore` (líneas finales del archivo). No hay forma de "clonar y desplegar" en la VPS sin un paso explícito de transferencia (rsync/scp o migrarlos a un bucket/CDN). Esto es un riesgo operativo de despliegue, no de código — debe resolverse **antes** del corte de tráfico, y probablemente antes de conectar `smpc-admin` a subida de imágenes reales.
2. **La captura de leads es funcionalidad nueva, no una migración.** Como se documentó en 2.6, hoy no existe ningún backend de leads. Hay que tratarlo como una feature nueva con su propio diseño de seguridad (validación server-side, rate limiting/captcha, notificación).
3. **`especificaciones` heterogéneo complica el editor del admin**, no la base de datos. Guardarlo como JSONB es sencillo; construir un editor visual amigable para una estructura de forma libre (a veces string, a veces array, a veces objeto anidado por modelo) es el verdadero trabajo de UX en `smpc-admin`. Hay que decidir pronto si el admin edita specs como JSON crudo (rápido de construir, pero no "visual") o como un editor de árbol clave-valor genérico (más trabajo, mejor UX).
4. **Cambio de modelo de caching.** Static export = cacheable al 100% por CDN, cero cómputo por request. SSR en un solo proceso Node en VPS introduce cómputo por request y un solo punto de fallo (a menos que se use PM2 en modo cluster). Hay que definir una estrategia de revalidación (ver 7.3) para no perder el rendimiento actual del catálogo, que hoy es prácticamente estático.
5. **Nueva superficie operativa.** Nginx reverse proxy, proceso Node persistente (pm2/systemd), logs, healthchecks, gestión de certificados TLS — nada de esto existe hoy porque Cloudflare Pages lo resuelve solo. Hay que planear esto explícitamente, no es "solo cambiar next.config.ts".
6. **CLAUDE.md desactualizado** (sección 0) — riesgo bajo pero real de que futuras sesiones/agentes tomen decisiones basadas en Next 14 cuando el proyecto corre Next 16.
7. **Archivos sueltos sin commitear en el árbol de trabajo** (`public/pdf_zebra.zip`, el `.lnk`) — no bloquean nada, pero conviene limpiarlos antes de que alguien los commitee por accidente.

### 5.2 ¿Conviene mantener static export mientras se construye la API?

**Sí, recomendado.** Construir `smpc-api` y `smpc-admin` no depende de tocar `smpc-web` en absoluto — son proyectos nuevos. Mientras se construyen:
- El sitio actual sigue en Cloudflare Pages sin riesgo, sin downtime, sin tocar producción.
- Se puede poblar Postgres corriendo un **script de seed único** que importe los 19 JSONs de `data/productos/**` y `data/soluciones.ts` tal cual, replicando 1:1 la estructura actual (usando el propio `lib/types/catalog.ts` como contrato).
- Solo cuando `smpc-api` esté estable y probado (y opcionalmente `smpc-admin` ya permita editar), se ejecuta el corte real en `smpc-web`: quitar `output: "export"`, reemplazar `lib/data/catalog/index.ts` por llamadas a la API, y desplegar en la VPS.

Esto evita el escenario riesgoso de "SSR a medio construir sirviendo producción".

### 5.3 Orden recomendado de ejecución

**Fase 0 — Preparación (no bloqueante, en paralelo con todo lo demás)**
- Decidir y documentar la estrategia de transferencia de `public/IMG/` y `public/pdf_zebra/` a la VPS.
- Actualizar `CLAUDE.md` con la versión real de Next.js.
- Limpiar los archivos sueltos del árbol de trabajo.

**Fase 1 — `smpc-api` (bloqueante para todo lo que sigue, pero aislado de `smpc-web`)**
1. Scaffold Fastify + TypeScript + Prisma, conectar a Postgres 18 ya instalado en la VPS.
2. Implementar el schema de Prisma (sección 6).
3. Script de seed que lea `data/productos/**/*.json` y `data/soluciones.ts` del repo actual y los inserte tal cual (preservando `id`/slug para no romper URLs).
4. Endpoints CRUD de catálogo, endpoints de leads, auth JWT para admin, subida de imágenes.
5. Desplegar en la VPS en `api.serviciosmainpc.com`, sin que nada en producción dependa de esto todavía.

**Fase 2 — `smpc-admin` (en paralelo con el final de la Fase 1, depende solo de la API)**
- Login, gestión visual de productos/fotos, editor de blog, vista de leads.

**Fase 3 — Corte de `smpc-web` a SSR (bloqueante: requiere Fase 1 completa y estable)**
1. Reemplazar internamente `lib/data/catalog/index.ts` para hacer `fetch` a `smpc-api` en vez de importar JSONs (mismo contrato de funciones, sección 3.5).
2. Quitar `output: "export"` de `next.config.ts`; decidir sobre `images.unoptimized`.
3. Migrar `public/_headers` a `headers()` en `next.config.ts` o a config de Nginx.
4. Implementar el submit real de `QuoteForm.tsx` contra `POST /leads` de la API.
5. Añadir la sección `/blog` (nueva, no existe hoy en ninguna forma — planear desde cero: listado, detalle por slug, SEO).
6. Provisionar Nginx + proceso Node persistente en la VPS, puerto 3000.
7. Probar en un subdominio/staging antes de mover DNS.
8. Corte de DNS de `serviciosmainpc.com` al VPS.

### 5.4 Qué es paralelizable vs. bloqueante — resumen

| Paralelizable | Bloqueante/secuencial |
|---|---|
| Diseño y build de `smpc-api` completo | `smpc-web` no puede quitar `output:"export"` hasta que `smpc-api` esté sirviendo el catálogo de forma estable |
| Diseño y build de `smpc-admin` (contra API ya lista) | El corte de DNS es el último paso, después de validar SSR en staging |
| Provisión de Nginx/pm2 en la VPS | La migración del formulario de cotización requiere que exista `POST /leads` en la API primero |
| Transferencia de `public/IMG`/`pdf_zebra` a la VPS | El diseño de `/blog` puede avanzar en paralelo, pero su implementación en `smpc-web` cae dentro de la Fase 3 |
| Diseño de la sección `/blog` (contenido, SEO, UX) | |

---

## 6. Schema de Prisma propuesto

Basado en `lib/types/catalog.ts` (fuente de verdad ya validada contra los JSONs reales) y en los requisitos del admin (CRUD de productos/categorías/imágenes, blog con SEO, leads, auth).

```prisma
// schema.prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

// ─── Catálogo ────────────────────────────────────────────────────────────

model Category {
  id          String    @id @default(cuid())
  slug        String    @unique          // "impresoras" | "handhelds" | "rfid" | "scanners" hoy; abierto a futuro
  label       String                     // "Impresoras"
  description String?                    // "Industriales, de escritorio y móviles"
  products    Product[]
  createdAt   DateTime  @default(now())
  updatedAt   DateTime  @updatedAt
}

model Product {
  id                    String    @id @default(cuid())
  slug                  String    @unique          // ej. "zt600" — preserva las URLs actuales /productos/[category]/[series]
  nombre                String
  modelos               String[]                    // ej. ["ZT610", "ZT620"]
  categoryId            String
  category              Category  @relation(fields: [categoryId], references: [id])
  subcategoria          String?
  serie                 String?
  tagline               String
  descripcionCorta      String    @db.Text
  descripcionLarga      String    @db.Text
  caracteristicasClave  String[]                    // lista simple de bullets

  // Heterogéneo por diseño (ver sección 3.2) — se guarda tal cual como JSON.
  especificaciones      Json                         // Record<string, string | string[] | objeto anidado>
  mercadosAplicaciones  Json                         // Record<string, string[]>

  // Bloques opcionales presentes solo en algunos productos — no vale la pena
  // una tabla por bloque; se agrupan en un solo JSON abierto.
  atributosExtra        Json?                        // opciones_accesorios, software_print_dna, mobility_dna,
                                                       // zebra_dna, datacapture_dna, iot_connector,
                                                       // capacidades_desarrollo, rfid_reader_management,
                                                       // modelos_descripcion, accesorios, sensores_interactivos, etc.

  notaImagenes          String?                      // nota editorial libre (ej. conversión pendiente de formato)

  pdfDisponible         Boolean   @default(false)
  pdfUrl                String?

  images                ProductImage[]
  videos                ProductVideo[]

  createdAt             DateTime  @default(now())
  updatedAt             DateTime  @updatedAt

  @@index([categoryId])
}

model ProductImage {
  id        String   @id @default(cuid())
  productId String
  product   Product  @relation(fields: [productId], references: [id], onDelete: Cascade)
  url       String
  alt       String?                       // hoy se genera en código a partir del nombre; en admin será editable
  isPrimary Boolean  @default(false)       // reemplaza imagen_producto vs. imagenes_adicionales
  order     Int      @default(0)
  createdAt DateTime @default(now())

  @@index([productId])
}

model ProductVideo {
  id        String   @id @default(cuid())
  productId String
  product   Product  @relation(fields: [productId], references: [id], onDelete: Cascade)
  url       String
  titulo    String?
  order     Int      @default(0)

  @@index([productId])
}

// ─── Blog ────────────────────────────────────────────────────────────────

enum BlogStatus {
  DRAFT
  PUBLISHED
}

model BlogPost {
  id              String     @id @default(cuid())
  slug            String     @unique
  title           String
  excerpt         String?    @db.Text
  contentHtml     String     @db.Text          // o Markdown, según decida el editor del admin
  coverImageUrl   String?
  status          BlogStatus @default(DRAFT)
  publishedAt     DateTime?
  authorId        String?
  author          AdminUser? @relation(fields: [authorId], references: [id])

  // SEO
  metaTitle       String?
  metaDescription String?
  ogImageUrl      String?

  createdAt       DateTime   @default(now())
  updatedAt       DateTime   @updatedAt

  @@index([status, publishedAt])
}

// ─── Leads / cotizaciones ──────────────────────────────────────────────

enum LeadStatus {
  NUEVO
  CONTACTADO
  CERRADO
}

model Lead {
  id        String     @id @default(cuid())
  nombre    String
  empresa   String
  telefono  String
  email     String
  producto  String                          // categoría de interés (impresoras|rfid|handhelds|scanners|servicio|otro)
  mensaje   String?    @db.Text
  status    LeadStatus @default(NUEVO)
  source    String?                          // ej. "quote-form-home", futuros orígenes
  createdAt DateTime   @default(now())

  @@index([status, createdAt])
}

// ─── Admin / auth ────────────────────────────────────────────────────────

enum AdminRole {
  ADMIN
  EDITOR
}

model AdminUser {
  id           String     @id @default(cuid())
  email        String     @unique
  passwordHash String
  name         String?
  role         AdminRole  @default(EDITOR)
  posts        BlogPost[]
  createdAt    DateTime   @default(now())
  updatedAt    DateTime   @updatedAt
}
```

### Notas de diseño del schema

- **`especificaciones` y `mercadosAplicaciones` como `Json`, no relacional.** Justificado en la sección 3.2: la forma de estos campos varía por producto (a veces por modelo dentro del mismo producto). Normalizar esto en tablas sería trabajo desperdiciado y frágil ante el próximo producto que no encaje en el patrón.
- **`ProductImage` sí es tabla relacional** (no JSON), a diferencia de specs, porque el admin necesita poder **reordenar, marcar portada y editar `alt` por imagen** — eso requiere identidad de fila, no solo una lista de strings.
- **`atributosExtra` agrupa todos los bloques opcionales "no renderizados hoy"** (`opciones_accesorios`, `software_print_dna`, `mobility_dna`, `zebra_dna`, `datacapture_dna`, `iot_connector`, `capacidades_desarrollo`, `rfid_reader_management`, `modelos_descripcion`, `accesorios`, `sensores_interactivos`) en un único JSON — el propio `lib/types/catalog.ts` (línea 54) documenta que ninguno se usa en la UI actual; darles una tabla dedicada a cada uno sería sobre-ingeniería para datos que hoy son "guardados por si acaso".
- **No incluí un modelo `Solucion`/`IndustrySolution`** para las 3 páginas de industria (sección 3.3) — es contenido editorial de baja frecuencia de cambio; recomiendo dejarlo en código en `smpc-web` inicialmente y solo moverlo a BD si el cliente pide auto-edición desde el admin. Si se decide incluirlo, es una extensión sencilla del mismo patrón (`Json` para `retos[]`/`soluciones[]`/`resultados[]`, tabla para `mediaGallery`).
- **`Product.slug`** debe poblarse en el seed con el mismo `id` que hoy usan los JSONs (`"zt600"`, `"tc22r"`, etc.) para que las URLs `/productos/[category]/[series]` no cambien.
- **`Category` como tabla** (no enum) para que el admin pueda, a futuro, agregar una quinta categoría sin tocar código — hoy son 4 fijas (`impresoras`, `handhelds`, `rfid`, `scanners`), definidas en `lib/data/catalog/index.ts:16-21`.

---

## 7. Recomendaciones adicionales

### 7.1 `contacto_smpc` está duplicado idéntico en los 19 JSONs
```json
"contacto_smpc": { "telefono": "5517834605", "email": "ventas@mainservicepc.com", "web": "https://mainservicepc.com" }
```
Es exactamente el mismo valor en `zt600.json`, `tc22r.json`, `mc3300x.json`, `sp72.json` (los 4 que inspeccioné a fondo) y presumiblemente en los 15 restantes. No lo incluí como campo de `Product` en el schema — es información de la empresa, no del producto. Recomiendo un valor de configuración global (tabla `Settings` de una fila, o simplemente variable de entorno/config en `smpc-api`) en vez de repetirlo 19 veces en la base de datos.

### 7.2 El formulario de cotización necesita seguridad real, no solo backend
El honeypot actual (`QuoteForm.tsx:117-120`) es 100% client-side — un bot que no ejecute JS y haga POST directo lo evade sin esfuerzo. Al construir `POST /leads` en `smpc-api`, recomiendo:
- Repetir la validación server-side (nunca confiar solo en la del cliente).
- Repetir la verificación del honeypot en el servidor.
- Agregar rate limiting por IP.
- Evaluar un captcha invisible (Turnstile de Cloudflare, gratuito) dado que el sitio ya usa Cloudflare.

### 7.3 Estrategia de revalidación para no perder el rendimiento actual
El catálogo de productos cambia con poca frecuencia. En vez de `fetch` sin caché en cada request (que añadiría latencia a cada carga de página de producto), recomiendo:
- `fetch` con `next: { revalidate: 300–900 }` (ISR-style) en las páginas de catálogo.
- **Revalidación on-demand** disparada desde `smpc-admin` al guardar un producto (`revalidatePath`/`revalidateTag`), para que los cambios se reflejen de inmediato sin esperar el timer.
- Para el formulario de leads y cualquier dato realmente dinámico, sin caché (`cache: "no-store"`).

### 7.4 Reactivar la optimización real de imágenes
Quitar `images.unoptimized: true` una vez en SSR (sección 2.4) — hoy se está sirviendo cada imagen a tamaño completo sin `srcset` real. Es una mejora de performance de bajo esfuerzo una vez exista el servidor Node.

### 7.5 El patrón `LazyVideo` es bueno — reutilizarlo, no rehacerlo
`components/LazyVideo.tsx` difiere la carga del `<video>` hasta que el usuario da play, mostrando un poster mientras tanto. Es exactamente el patrón correcto para páginas con múltiples videos pesados (como `SolucionPage.tsx` y las futuras fichas de producto). Vale la pena mantenerlo como el estándar del proyecto, incluida la sección `/blog` si se embeben videos ahí.

### 7.6 Actualizar `CLAUDE.md`
Corregir la referencia a "Next.js 14" (sección 0) y, una vez definida la arquitectura VPS, documentar en `CLAUDE.md` la nueva topología de los 3 proyectos, los puertos, y el dominio de cada uno — hoy el archivo solo describe `smpc-web` como sitio estático aislado.

### 7.7 Nada que refactorizar por deuda técnica bloqueante
Fuera de los puntos ya mencionados (duplicación de `contacto_smpc`, el formulario sin backend, `resolveProductImage` atado a `fs`), el código está limpio, tipado, y consistente en convenciones (nombres de componentes en PascalCase, keys únicas en `.map()`, `prefers-reduced-motion` respetado en animaciones críticas). No encontré anti-patrones de React (fetch en cliente que debiera ser server, estado global mal usado, memory leaks en `useEffect`) que ameriten refactor previo a la migración.
