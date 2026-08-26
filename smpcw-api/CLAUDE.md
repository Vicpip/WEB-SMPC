## Historial de construcción

### P1 — Scaffold smpcw-api ✅
**Resultado:** Proyecto base creado y funcionando.
- Stack: Fastify 5, TypeScript 5.7, Prisma 6, @fastify/cors, 
  @fastify/multipart, dotenv, tsx
- DB smpcw creada en PostgreSQL 18 local (localhost:5432)
- 8 tablas generadas: Category, Product, ProductImage, 
  ProductVideo, BlogPost, Lead, Setting, AdminUser
- GET /health responde correctamente en puerto 3002
- Sin errores de TypeScript (tsc --noEmit limpio)
- Nota: psql no estaba en PATH — invocar desde 
  C:\Program Files\PostgreSQL\18\bin\ si se necesita
- Nota: 3 vulnerabilidades transitivas de npm ignoradas 
  intencionalmente

### P2 — Seed de 19 productos ✅
**Resultado:** `prisma/seed.ts` creado e idempotente (probado corriendo `npm run db:seed` dos veces seguidas sin duplicar nada).

**Conteos finales verificados en la DB:**
- Product: 19
- Category: 4 (impresoras, handhelds, rfid, scanners)
- Setting: 7
- ProductImage: 63
- ProductVideo: 4

**Campos del JSON que no calzaban limpiamente con el mapeo original** (los JSON reales en `smpcw-web/data/productos/` no coinciden 1:1 con los nombres de campo asumidos inicialmente):
- `descripcion` (columna) no existe como tal en ningún JSON — los 19 usan `descripcion_corta` + `descripcion_larga`. Se mapeó `descripcion` ← `json.descripcion_larga` por ser el equivalente más cercano al copy completo. `descripcion_corta` quedó en `atributosExtra`.
- `video_url` no existe en ningún JSON — usan `video` (string suelto, redundante con el array `videos`). Se mapeó `videoUrl` ← `json.video_url ?? json.video`.
- `contacto_smpc` se descartó por completo: es idéntico en los 19 JSONs y ya vive en `Setting` (`telefono_ventas`, `email_ventas`, `web_anterior`), guardarlo por producto habría sido pura redundancia.
- `atributosExtra` se construyó de forma **genérica** (todo campo del JSON que no tiene columna propia y no es `contacto_smpc`), en vez de una lista fija de claves. Esto capturó automáticamente campos no previstos en el mapeo original: `modelos`, `subcategoria`, `serie`, `descripcion_corta`, `caracteristicas_clave`, `nota_imagenes` (solo en `tc22r`), `funciones_estandar` (solo en `zq6`) y `software_compatible` (solo en `atr7000`) — además de los ya esperados (`opciones_accesorios`, `software_print_dna`, `mobility_dna`, `zebra_dna`, `datacapture_dna`, `iot_connector`, `capacidades_desarrollo`, `rfid_reader_management`, `modelos_descripcion`, `accesorios`, `sensores_interactivos`).
- `fx7500` tiene `imagen_producto: null` en su JSON de origen — se sembró tal cual (`imagenPrincipal: null`), no es un error del seed.

Ningún campo se perdió silenciosamente: cada key del JSON terminó en una columna dedicada, en `atributosExtra`, o fue descartada explícitamente por ser redundante (`id`, `categoria`, `contacto_smpc`).

### P3 — Endpoints GET de productos ✅
**Resultado:** Rutas de solo lectura para el catálogo creadas y verificadas contra el servidor real (`npm run dev`, puerto 3002).

**Archivos creados:**
- `src/types/api.ts` — `ProductSummary`, `ProductDetail`, `CategoryWithCount`, `ApiResponse<T>`, `ApiError`
- `src/utils/errors.ts` — `notFound`, `badRequest`, `serverError`
- `src/routes/productos.ts` — `GET /` (lista, filtros `?categoria=` y `?destacado=true`) y `GET /:slug` (detalle completo)
- `src/routes/categorias.ts` — `GET /` (con `_count.productos` de activos) y `GET /:slug/productos`
- `src/routes/settings.ts` — `GET /` (agrupado por `group`)
- Registradas en `src/index.ts` con prefijos `/api/productos`, `/api/categorias`, `/api/settings`

**Verificación manual (servidor real, 19 productos / 4 categorías sembrados):**
1. `GET /api/categorias` → 4 categorías con conteos correctos (impresoras: 6, handhelds: 3, rfid: 5, scanners: 5) ✅
2. `GET /api/productos` → 19 productos, campos resumidos ✅
3. `GET /api/productos?categoria=impresoras` → 6 productos ✅
4. `GET /api/productos/zt600` → producto completo con `images` (6) y `videos` (1) ✅
5. `GET /api/productos/no-existe` → 404 `{"error":"Producto no encontrado","slug":"no-existe"}` ✅
6. `GET /api/settings` → agrupado en `contacto` y `empresa` ✅
7. (bonus) `GET /api/categorias/impresoras/productos` → 6 productos; `GET /api/categorias/no-existe/productos` → 404 ✅
8. (bonus) `GET /api/productos?destacado=true` → 0 resultados (correcto: ningún producto sembrado tiene `destacado: true` en P2) ✅

**Decisiones de diseño:**
- El conteo de categorías (`_count.productos`) filtra solo productos `activo: true`, para que el número refleje lo que realmente se muestra en el catálogo público.
- El orden de listas de productos es siempre `category.order asc, product.order asc`, tanto en `/api/productos` como en `/api/categorias/:slug/productos`, para mantener consistencia entre ambos endpoints.
- `especificaciones`, `mercadosAplicaciones` y `atributosExtra` se devuelven tal cual (son JSONB en Postgres) sin tipado estricto en `ProductDetail` — el frontend decide cómo interpretarlos.
- `tsc --noEmit` sin errores.
- Nota: al arrancar `npm run dev` el puerto 3002 estaba ocupado por un proceso `tsx watch` obsoleto de una sesión anterior (PID distinto); se detuvo y se reinició limpio para probar el código nuevo.

### P4 — Autenticación JWT + endpoint de leads ✅
**Resultado:** Login de admin con JWT, ruta protegida `/me`, y endpoint público de captura de leads con honeypot y rate limiting en memoria. Verificado contra el servidor real (`npm run dev`, puerto 3002).

**Dependencias instaladas:** `@fastify/jwt`, `bcryptjs`, `@types/bcryptjs`.

**Archivos creados:**
- `src/plugins/jwt.ts` — registra `@fastify/jwt` (secret desde `JWT_SECRET`, `expiresIn: "8h"`) y declara el módulo `@fastify/jwt` con `JwtPayload { id, email, role, name }` para `FastifyJWT.payload`/`.user`
- `src/utils/hash.ts` — `hashPassword`/`comparePassword` con bcryptjs, `saltRounds: 12`
- `src/middleware/auth.ts` — `authHook`: llama `request.jwtVerify()` (que ya puebla `request.user` vía el tipo `FastifyJWT` declarado en `jwt.ts`); si falla, 401 `{ error: "No autorizado" }`. No se re-declaró `FastifyRequest.user` a mano para evitar choque de tipos con la declaración que ya inyecta `@fastify/jwt`
- `src/routes/auth.ts` — `POST /login` (verifica con bcrypt, firma JWT con `reply.jwtSign`) y `GET /me` (protegida con `authHook`, relee el usuario desde DB por `request.user.id`)
- `src/routes/leads.ts` — `POST /` pública: honeypot (devuelve 200 silencioso sin guardar), rate limit de 3 leads/IP/10min con `Map` en memoria, validación server-side manual, `source` default `"quote-form-home"`

**Registradas en `src/index.ts`:** `registerJwt(app)` antes de las rutas; `authRoute` en `/api/auth`; `leadsRoute` en `/api/leads`.

**Seed (`prisma/seed.ts`):** se agregó `upsert` de `admin@serviciosmainpc.com` / `Smpc2024!` (hasheada con `hashPassword` de `src/utils/hash.ts`) al final de `main()`. Corrido con `npm run db:seed` — idempotente, imprime advertencia de cambiar la contraseña.

**Verificación manual (servidor real, puerto 3002):**
1. `POST /api/leads` body válido → `{"success":true,"message":"Tu solicitud fue recibida..."}` ✅
2. `POST /api/leads` con `honeypot` con valor → `{"success":true}`, no se guardó en DB ✅
3. `POST /api/leads` con email mal formado → 400 `{"error":"Datos inválidos","details":{"email":"..."}}` ✅
4. `POST /api/auth/login` credenciales correctas → `{ token, user: { id, email, name, role } }` ✅
5. `POST /api/auth/login` password incorrecta → 401 `{"error":"Credenciales inválidas"}` ✅
6. `GET /api/auth/me` con token válido → `{"data":{ id, email, name, role }}` ✅
7. `GET /api/auth/me` sin token → 401 `{"error":"No autorizado"}` ✅
8. `SELECT COUNT(*) FROM "Lead"` → 1 (solo el lead válido del paso 1; el del honeypot no se guardó) ✅

**Decisiones de diseño:**
- El rate limit es un `Map<string, number[]>` en memoria por IP (sin Redis), suficiente para esta escala; se pierde al reiniciar el proceso, lo cual es aceptable como mitigación básica anti-spam del formulario público.
- `request.user` se puebla automáticamente por `@fastify/jwt` gracias a la declaración de tipos en `jwt.ts` — no hace falta asignarlo manualmente en `authHook`.
- `GET /me` relee el usuario desde la DB (no solo el payload del JWT) para reflejar cambios recientes (p.ej. si se revocara o cambiara el rol).
- `tsc --noEmit` sin errores.
- Nota: al arrancar `npm run dev` el puerto 3002 volvía a estar ocupado por un `tsx watch` obsoleto de una sesión anterior (mismo patrón que en P3); se detuvo el proceso y se reinició limpio.

### P5 — Endpoints de blog ✅
**Resultado:** CRUD completo de artículos de blog, con rutas públicas (solo `PUBLISHED`) y rutas protegidas con `authHook` para administración. Verificado contra el servidor real (`npm run dev`, puerto 3002).

**Archivos creados:**
- `src/utils/slugify.ts` — `slugify(text)`: lowercase, mapea acentos comunes (á/é/í/ó/ú/ñ/ü), espacios/guiones bajos → guion, elimina caracteres no `a-z0-9-`, colapsa guiones múltiples, recorta guiones en extremos
- `src/routes/blog.ts` — `GET /`, `GET /admin/posts`, `GET /:slug`, `POST /`, `PATCH /:slug`, `DELETE /:slug`

**Tipos agregados en `src/types/api.ts`:** `BlogPostSummary`, `BlogPostDetail`, `BlogPostAdmin` (alias de `BlogPostDetail`).

**Registrada en `src/index.ts`:** `blogRoute` en `/api/blog`.

**Decisiones de diseño:**
- `GET /admin/posts` se registra **antes** de `GET /:slug` en el código fuente (aunque find-my-way de Fastify ya prioriza rutas estáticas sobre parametrizadas independientemente del orden de registro, se siguió el orden pedido por claridad).
- El slug se genera desde `title` con `slugify()` si no viene en el body; si viene, también se le aplica `slugify()` para garantizar formato válido.
- `publishedAt` se gestiona automáticamente: se setea a `now()` al crear/actualizar a `PUBLISHED` (solo si no tenía valor previo en el PATCH) y se limpia a `null` al pasar a `DRAFT`.
- El borrado exige `role === "ADMIN"` vía `request.user.role` (poblado por el JWT); `EDITOR` puede crear/editar pero no eliminar (403).
- La paginación (`?page=`, `?limit=`, tope `limit` en 20) es idéntica en `GET /` y `GET /admin/posts`; ambas devuelven `{ data, total, page, limit, totalPages }`.
- Validación de body manual (mismo patrón que `leads.ts`), sin librería externa de esquemas.

**Verificación manual (servidor real, DB limpiada al finalizar):**
1. `POST /api/blog` (PUBLISHED, sin slug) → 201, slug autogenerado `mi-primer-articulo-de-prueba`, `publishedAt` con valor ✅
2. `POST /api/blog` (DRAFT) → 201, `publishedAt: null` ✅
3. `GET /api/blog` → solo el publicado, con paginación ✅
4. `GET /api/blog/mi-primer-articulo-de-prueba` → artículo completo ✅
5. `GET /api/blog/borrador-de-prueba` → 404 (es DRAFT) ✅
6. `GET /api/blog/admin/posts` (con token) → 2 artículos, incluye `status` ✅
7. `PATCH /api/blog/borrador-de-prueba` `{status: PUBLISHED}` → `publishedAt` ahora con valor ✅
8. `DELETE /api/blog/borrador-de-prueba` (token ADMIN) → `{success:true}` ✅
9. `GET /api/blog` → vuelve a 1 artículo ✅
10. `tsc --noEmit` limpio ✅
11. (bonus) slug duplicado → 409 `{"error":"El slug ya existe","slug":"..."}` ✅
12. (bonus) `GET /api/blog/admin/posts` sin token → 401 ✅

DB de `BlogPost` limpiada al terminar (0 registros, verificado vía `GET /api/blog/admin/posts`).

**Nota:** al probar con `curl` desde Git Bash, un body con tildes (`í`, `í`) pasado inline con `-d` produjo `FST_ERR_CTP_INVALID_CONTENT_LENGTH` por un mismatch de encoding del shell — no es un bug de la API. Se resolvió pasando el JSON desde un archivo (`--data-binary @archivo.json`).

### P6 (parcial) — GET /api/leads agregado durante el scaffold de smpcw-admin ✅
**Resultado:** el dashboard de `smpcw-admin` (puerto 3003) necesitaba listar leads (total, nuevos, últimos 5) y `smpcw-api` solo tenía `POST /api/leads` (captura pública). Se agregó `GET /api/leads` en `src/routes/leads.ts`.

- Protegida con `authHook` (no pública, a diferencia de `POST /`).
- Soporta `?status=NUEVO|CONTACTADO|CERRADO` opcional (valida contra el enum `LeadStatus`, se ignora si el valor no es válido).
- `orderBy: { createdAt: "desc" }`, sin paginación (volumen bajo esperado; se puede agregar paginación tipo `blog.ts` si crece).
- Respuesta: `{ data: Lead[], total: number }`, mismo patrón que `productos.ts`.
- `tsc --noEmit` limpio tras el cambio.
- Verificado manualmente vía `curl` con token de admin real: devuelve el/los lead(s) sembrados en pruebas previas de P4.

### P7 — Endpoints CRUD de productos para el admin ✅
**Resultado:** Rutas de administración de productos agregadas y verificadas contra el servidor real (`npm run dev`, puerto 3002), consumidas desde `smpcw-admin` (ver `smpcw-admin/CLAUDE.md` P7 para el historial de la UI).

**Archivos creados:**
- `src/routes/productos-admin.ts` — registrado en `src/index.ts` bajo `/api/admin/productos` (separado de `/api/productos`, que sigue siendo público/solo-lectura). Protegido con `app.addHook("preHandler", authHook)` a nivel de router en vez de `{ preHandler: authHook }` por ruta — todas las rutas de este archivo requieren sesión.

**Endpoints:**
- `GET /` — todos los productos (activos e inactivos), `select` con `_count.images`/`_count.videos`, orden `category.order asc, product.order asc`
- `PATCH /:slug` — actualiza campos de negocio (`nombre`, `tagline`, `descripcion`, `imagenPrincipal`, `pdfPath`, `pdfDisponible`, `videoUrl`, `destacado`, `activo`, `order`), todos opcionales; 404 si no existe
- `POST /:slug/images` — agrega imagen; si `isMain: true`, primero pone `isMain: false` en las demás imágenes del producto (`updateMany`)
- `PATCH /:slug/images/:imageId` — actualiza `order`/`alt`/`isMain` de una imagen; misma lógica de exclusividad de `isMain` que el POST
- `DELETE /:slug/images/:imageId` — solo `role === "ADMIN"` (403 si no), igual que el borrado de blog posts en `blog.ts`

**Decisiones de diseño:**
- No se creó `GET /:slug` en este router — el admin reutiliza el `GET /api/productos/:slug` público existente (no filtra por `activo`, así que sirve igual para productos inactivos) para cargar el formulario de edición.
- La validación de body es mínima (solo se exige `url` en el POST de imágenes) — no se replicó el patrón de `validarCreate`/`validarUpdate` de `blog.ts` porque todos los campos de producto son opcionales y de tipos simples; los `undefined` se filtran con spreads condicionales antes de pasar a `prisma.update`.
- `tsc --noEmit` limpio tras el cambio.

**Verificación manual (servidor real, `curl` con token de ADMIN real):**
1. `GET /api/admin/productos` → 19 productos con `_count` correcto ✅
2. `PATCH /api/admin/productos/zt600` `{tagline: "..."}` → cambia y persiste (confirmado con `GET /api/productos/zt600`) ✅ (revertido después de la prueba)
3. `PATCH /api/admin/productos/zt600` `{destacado: true}` → persiste, revertido después ✅
4. `POST /api/admin/productos/zt600/images` → 201, imagen creada ✅
5. `PATCH .../images/:id` `{isMain: true}` → la imagen queda `isMain: true` y las otras 6 imágenes de zt600 pasan a `isMain: false` (verificado con `GET /api/productos/zt600`) ✅
6. `DELETE .../images/:id` → `{success: true}` ✅
7. Nota: al probar con `curl` desde Git Bash, un body con tildes/em-dash pasado inline con `-d` volvió a producir el mismo problema de encoding ya documentado en P5 — se resolvió pasando el JSON desde un archivo (`--data-binary @archivo.json`).

---

### P8 — Endpoints faltantes para Blog/Leads/Settings admin + gestión de usuarios ✅
**Resultado:** Endpoints agregados para que `smpcw-admin` (puerto 3003) tenga CRUD completo de Blog, Leads y Settings, más gestión básica de usuarios admin. Verificado contra el servidor real (`npm run dev`, puerto 3002) vía `curl` con token de ADMIN real, y también end-to-end desde la UI del admin. Ver `smpcw-admin/CLAUDE.md` P8 para el historial completo de la UI.

**Endpoints agregados:**
- `PATCH /api/settings/:key` (`src/routes/settings.ts`) — protegido con `authHook`. Body `{ value: string }`. 404 si la key no existe. Además, `GET /api/settings` cambió de forma: cada entrada ahora es `{ value, label }` en vez de solo el `value` plano, porque la UI de Configuración necesita mostrar el label real (`Setting.label`) junto a cada campo. Este cambio de contrato era seguro porque `getSettings()` en `smpcw-admin/lib/api.ts` no tenía ningún consumidor todavía (la página de Configuración era un placeholder).
- `PATCH /api/leads/:id/status` (`src/routes/leads.ts`) — protegido con `authHook`. Body `{ status: "NUEVO" | "CONTACTADO" | "CERRADO" }`, validado contra el enum `LeadStatus`. 404 si el lead no existe.
- `GET /api/blog/admin/:slug` (`src/routes/blog.ts`) — protegido con `authHook`, nuevo endpoint no contemplado originalmente en el contrato. Se agregó porque el formulario de edición del admin necesita cargar artículos en `DRAFT` por slug, y el `GET /api/blog/:slug` público solo devuelve `PUBLISHED`. Se registra antes de `GET /:slug` (mismo patrón que `/admin/posts`); Fastify/find-my-way prioriza rutas estáticas sobre parametrizadas de todas formas.
- `src/routes/admin-users.ts` (nuevo router, registrado en `/api/admin/users`) — `GET /` y `POST /`, ambos protegidos con `authHook` **+** un segundo `preHandler` a nivel de router que exige `role === "ADMIN"` (403 si no). `GET /` lista `AdminUser` sin `passwordHash` (`select` explícito). `POST /` hashea la contraseña con `hashPassword()`, valida `role` contra el enum `AdminRole`, y devuelve 409 si el email ya existe.

**Decisiones de diseño:**
- El cambio de forma de `GET /api/settings` (de `Record<string,string>` a `Record<string,{value,label}>`) se hizo directo sobre el endpoint existente en vez de crear uno nuevo, porque no había consumidores reales todavía y duplicar el endpoint solo por el label hubiera sido redundante.
- `admin-users.ts` sigue el patrón de `productos-admin.ts` (hook de auth a nivel de router con `app.addHook("preHandler", ...)`) en vez de repetirlo por ruta, y agrega un segundo hook solo para la restricción de rol ADMIN.

**Verificación manual (servidor real, `curl` con token de ADMIN, y UI del admin vía Claude in Chrome):**
1. `PATCH /api/settings/telefono_ventas` → cambia el valor, `GET /api/settings` refleja `{value,label}` en cada key; key inexistente → 404 ✅
2. `PATCH /api/leads/:id/status` con status válido → actualiza; con status inválido → 400 con el mensaje de los valores permitidos ✅
3. `POST /api/blog` (DRAFT) → `GET /api/blog/admin/:slug` lo devuelve completo aunque sea DRAFT; `GET /api/blog/:slug` público → 404 (correcto, es DRAFT) ✅
4. `GET /api/admin/users` → lista solo al admin sembrado, sin `passwordHash` en la respuesta ✅
5. `POST /api/admin/users` (EDITOR) → 201; repetir con mismo email → 409 ✅; sin token → 401 ✅
6. UI end-to-end desde `smpcw-admin`: crear artículo DRAFT → aparece con badge amarillo → editar y Publicar → badge verde, `publishedAt` con valor → eliminar (vía API, ver nota) → desaparece de la lista; cambiar estado de un lead desde el dropdown inline → badge y contador de "nuevos" se actualizan sin recargar; cambiar teléfono de ventas en Configuración → "✓ Guardado" y persiste en DB; crear usuario EDITOR desde el modal → aparece en la tabla ✅ (todos los datos de prueba limpiados al terminar — ver `smpcw-admin/CLAUDE.md` P8)
7. `tsc --noEmit` limpio en `smpcw-api` tras todos los cambios ✅

**Nota:** el borrado del artículo de blog de prueba se hizo con `curl -X DELETE` en vez de clic en el botón "Eliminar" de la UI, porque ese botón dispara un `window.confirm()` nativo del navegador — un diálogo modal que bloquea la automatización del navegador (Claude in Chrome no puede interactuar con `confirm()`/`alert()`/`prompt()`). El flujo de DELETE ya estaba verificado por separado vía `curl`, así que el resultado es equivalente.

---

### P8.5 — Subida de imágenes múltiple ✅
**Resultado:** Endpoint de subida de archivos para imágenes de producto (multipart, múltiples archivos por request) agregado y verificado contra el servidor real (`npm run dev`, puerto 3002). Ver `smpcw-admin/CLAUDE.md` P8.5 para el historial de la UI (`ImageUploader.tsx`).

**Dependencias instaladas:** `uuid`, `@types/uuid` (no se usan en el código final — se optó por `crypto.randomUUID()` de Node, ya disponible sin dependencia extra; se dejaron instaladas por si se prefiere migrar luego, pero `uploads.ts` usa `randomUUID` de `node:crypto`), `@fastify/static`.

**Archivos creados:**
- `src/routes/uploads.ts` — registrado en `src/index.ts` bajo `/api/admin/uploads`, protegido con `app.addHook("preHandler", authHook)` a nivel de router (mismo patrón que `productos-admin.ts`)

**Endpoints:**
- `POST /productos` — recibe multipart con múltiples archivos (`request.files()`), itera con `for await`. Valida `mimetype` contra `image/jpeg|png|webp|gif`; los no válidos se descartan (`toBuffer()` para drenar el stream) y van a `skipped` con `reason: "Tipo no permitido"`. Los válidos se guardan como `{randomUUID()}-{Date.now()}.{ext}` en `uploads/productos/` (carpeta creada con `fs.mkdirSync(recursive: true)` al registrar el plugin) y se agregan a `uploaded` con la URL pública `/uploads/productos/{archivo}`.
- `POST /productos/:slug/set-main` — body `{ url }`, actualiza `Product.imagenPrincipal`; 400 si falta `url`, 404 si el slug no existe.

**Registrado en `src/index.ts`:**
- `@fastify/multipart` con `limits: { fileSize: 10MB, files: 20 }`, registrado antes de las rutas (a nivel global de la app, no solo en `uploads.ts`, porque Fastify requiere que el plugin esté registrado en el mismo scope/ascendiente de donde se usa `request.files()`).
- `@fastify/static` sirviendo `uploads/` bajo el prefijo `/uploads/`, **solo si `NODE_ENV === "development"`** (en producción, Nginx sirve esa carpeta directamente, como indica la spec).
- `uploadsRoute` en `/api/admin/uploads`.

**`.gitignore`:** ya tenía `uploads/` desde antes (no se modificó).

**Decisiones de diseño:**
- El endpoint de subida (`POST /productos`) **no crea registros `ProductImage` en la DB** — solo guarda el archivo en disco y devuelve la URL. La creación del registro (`POST /api/admin/productos/:slug/images`, ya existente desde P7) la hace el cliente (`smpcw-admin`) después de subir cada archivo, reutilizando el endpoint CRUD de imágenes en vez de duplicar esa lógica aquí. Esto mantiene `uploads.ts` enfocado solo en "guardar archivos", no en lógica de negocio de productos.
- `set-main` es un endpoint nuevo y separado de `PATCH /api/admin/productos/:slug` (que también puede setear `imagenPrincipal`) porque semánticamente es una acción específica del flujo de subida ("esta imagen que acabo de subir es la principal"), no una edición general del formulario — y porque la spec lo pedía como endpoint dedicado bajo `/uploads/`.
- `tsc --noEmit` limpio tras el cambio.

**Verificación manual (servidor real, `curl` con token de ADMIN real, y navegador vía Claude in Chrome):**
1. `POST /api/admin/uploads/productos` con 2 PNG + 1 PDF → `uploaded` con los 2 PNG (URLs `/uploads/productos/{uuid}-{timestamp}.png`), `skipped` con el PDF (`"Tipo no permitido"`), `total: 3, uploadedCount: 2, skippedCount: 1` ✅
2. Archivos verificados en disco en `smpcw-api/uploads/productos/` ✅
3. `GET http://localhost:3002/uploads/productos/{archivo}` → 200, imagen servida correctamente por el handler estático de desarrollo ✅
4. `POST /api/admin/uploads/productos/zt600/set-main` con una de las URLs subidas → `{data:{slug,imagenPrincipal}}`, verificado con `GET /api/productos/zt600` que persistió ✅ (revertido después de la prueba)
5. `POST .../set-main` con slug inexistente → 404 `{"error":"Producto no encontrado","slug":"no-existe"}` ✅
6. UI end-to-end desde `smpcw-admin` (`ImageUploader.tsx`, ver su CLAUDE.md): drag-and-drop simulado vía subida directa al `<input type="file">`, previews antes de subir, "Subir 2 imagenes", badge "Principal" tras click en "Hacer principal", eliminación de imagen vía `curl` (ver nota sobre `confirm()` más abajo) ✅
7. `tsc --noEmit` limpio en `smpcw-api` tras todos los cambios ✅

**Nota:** al probar el botón de eliminar imagen desde la UI del admin (`ImageUploader.tsx`), el mismo problema ya documentado en P8 volvió a ocurrir — `confirm("¿Eliminar esta imagen?")` es un diálogo nativo del navegador que bloquea la automatización de Claude in Chrome (el tab quedó sin responder hasta cerrarlo). El `DELETE /api/admin/productos/:slug/images/:imageId` (endpoint ya existente desde P7, sin cambios) se verificó por separado vía `curl` con el mismo resultado. Todos los datos de prueba (imágenes subidas, registros `ProductImage`, `imagenPrincipal` de `zt600`) se limpiaron y `zt600` quedó revertido a su estado original (`imagenPrincipal: "/IMG/03_Printers/ZT610/ZT610-1.png"`, 0 imágenes adicionales).

---

### P9 — Email de confirmación de leads ✅
**Resultado:** Emails automáticos de leads (confirmación al cliente + notificación interna a ventas) agregados con `nodemailer`. Verificado con `tsc --noEmit` y arrancando el servidor con `SMTP_USER` vacío (no intenta conectar, no crashea).

**Dependencias instaladas:** `nodemailer`, `@types/nodemailer` (dev).

**Archivo creado:**
- `src/utils/mailer.ts` — crea un `transporter` de nodemailer solo si `SMTP_USER` tiene valor (`transporter = smtpUser ? nodemailer.createTransport(...) : null`); si es `null`, ambas funciones retornan de inmediato. Exporta:
  - `sendLeadConfirmation(lead)` — al cliente (`lead.email`), asunto "Hemos recibido tu solicitud — Servicios Main PC", con los datos del lead, contacto de SMPC y footer.
  - `sendLeadNotification(lead)` — a `EMAIL_VENTAS`, asunto `Nuevo lead: {nombre} — {empresa}`, tabla con todos los campos del lead y link a `https://admin.serviciosmainpc.com/leads`.
  - Ambos HTML comparten un layout (`emailLayout`) con el logo de SMPC en el header vía URL absoluta remota (`https://serviciosmainpc.com/IMG/LOGO/logo_smp.png` — necesario porque los clientes de correo bloquean imágenes locales/base64) y acento `#1B5FBB`.
  - Cualquier error de envío se captura con try/catch y solo se loguea (`console.error("Error enviando email:", error)`) — nunca rompe el flujo del lead, que ya está guardado en DB.

**Modificado `src/routes/leads.ts`:** tras crear el lead con `prisma.lead.create`, se dispara `Promise.all([sendLeadConfirmation(lead), sendLeadNotification(lead)]).catch(...)` sin `await` — la respuesta de éxito al cliente no espera a que los emails se envíen.

**Variables de entorno agregadas** (`.env` con valores reales de producción, `.env.example` con las keys vacías): `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`, `EMAIL_VENTAS`.

**Nota importante para deploy:** `SMTP_PASS` está vacío en el `.env` local — las credenciales SMTP reales van en el `.env` de producción en la VPS, no se prueban localmente.

**Verificación:**
1. `tsc --noEmit` limpio ✅
2. Servidor arrancado con `SMTP_USER=''` (env vacío) → arranca sin errores, no intenta conectar al SMTP ✅
3. No se probó el envío real de correos (sin credenciales SMTP locales), como se pidió explícitamente.

---

## Estado actual del proyecto
- smpcw-api: ✅ funcionando en puerto 3002 — catálogo (GET), auth JWT (login/me), leads (POST público + GET admin + PATCH status), CRUD de blog (incluye `GET /admin/:slug`), CRUD de productos admin (P7), settings (GET con labels + PATCH), gestión de usuarios admin (P8), subida múltiple de imágenes de producto (P8.5), email de confirmación/notificación de leads (P9, credenciales SMTP pendientes de configurar en producción)
- smpcw-admin: ✅ funcionando en puerto 3003 — login, auth guard, dashboard, Productos (P7) con `ImageUploader` de subida múltiple (P8.5), Blog/Leads/Configuración con CRUD completo (P8) — ver `smpcw-admin/CLAUDE.md` para el historial completo. **Panel 100% funcional.**
- smpcw-web: ⏳ pendiente (sigue como static export en desarrollo)
- Deploy VPS: ⏳ pendiente

## Puertos de desarrollo local
- smpcw-api:   http://localhost:3002
- smpcw-admin: http://localhost:3003
- smpcw-web:   http://localhost:3000

## Credenciales de admin (desarrollo)
- email: admin@serviciosmainpc.com
- password: Smpc2024! (⚠️ cambiar después del primer login en producción)

## Próximo paso
`smpcw-web` (frontend público, static export) y deploy a VPS.
