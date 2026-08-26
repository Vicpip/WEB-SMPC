## Historial de construcción

### P6 — Scaffold smpcw-admin (Next.js 16 + TypeScript + panel admin) ✅
**Resultado:** Panel de administración funcionando en puerto 3003, consumiendo `smpcw-api` (puerto 3002). Verificado contra ambos servidores reales corriendo en local.

**Stack:** Next.js 16.3.2 (App Router, Turbopack), TypeScript 5, Tailwind CSS v4, React 19.2, `lucide-react`, `js-cookie`. Sin librerías de componentes (shadcn/radix) — UI propia.

**Archivos creados:**
- `app/layout.tsx` — fuente Inter (`next/font/google`), metadata "SMPC Admin"
- `app/page.tsx` — redirect a `/login`
- `app/login/page.tsx` — formulario de login, guarda sesión y redirige a `/dashboard`
- `app/(admin)/layout.tsx` — envuelve todo en `AuthGuard`, sidebar fijo (240px) + header + `children`
- `app/(admin)/dashboard/page.tsx` — 4 cards de stats + tabla de últimos 5 leads
- `app/(admin)/{productos,blog,leads,settings}/page.tsx` — placeholders "Próximamente"
- `components/{Sidebar,Header,AuthGuard}.tsx`
- `lib/{api,auth,types}.ts`

**Diseño:** paleta definida como CSS custom properties + `@theme inline` en `app/globals.css` (Tailwind v4, sin `tailwind.config.ts`) — `--color-bg`, `--color-sidebar`, `--color-sidebar-active`, `--color-surface`, `--color-border`, `--color-text`, `--color-text-secondary`, `--color-accent`, `--color-success`, `--color-error`, `--color-warning`. No usa `prefers-color-scheme` — el admin tiene una única paleta clara fija, a diferencia de `smpcw-web`.

**Puerto:** `package.json` → `"dev": "next dev -p 3003"`. `.env.local` con `NEXT_PUBLIC_API_URL`, `NEXT_PUBLIC_ADMIN_TITLE`, `PORT`.

**Decisiones de diseño y desviaciones del contrato original:**
- **`GET /api/leads` no existía en `smpcw-api`** — el dashboard lo necesita para "leads nuevos" / "total leads" / tabla de últimos leads. Se agregó el endpoint a `smpcw-api/src/routes/leads.ts` (protegido con `authHook`, soporta `?status=`, ordena por `createdAt desc`) como parte de este mismo trabajo — ver historial actualizado en `smpcw-api/CLAUDE.md`.
- **`getSettings()` no devuelve `Setting[]`** — el endpoint real `GET /api/settings` agrupa por `group` y devuelve `Record<string, Record<string, string>>` (ver `smpcw-api/src/routes/settings.ts`), no una lista plana de objetos `Setting`. `lib/api.ts` tipa la función según la forma real de la respuesta en vez de forzar el tipo `Setting[]` originalmente propuesto.
- **`updateSetting(key, value)` apunta a `PATCH /api/settings/:key`, endpoint que aún no existe en `smpcw-api`.** Se dejó implementado en `lib/api.ts` (firma lista para cuando se construya el backend) pero no se invoca desde ninguna UI todavía — la página de Configuración sigue siendo un placeholder. Pendiente para un P futuro (CRUD de settings), junto con el CRUD de productos y blog admin UI.
- `getProductos()` (listado) tipa contra `Product` incluyendo `activo: boolean`, pero el `select` de `GET /api/productos` en la API no devuelve ese campo (siempre filtra `activo: true` internamente) — se mapea `activo: true` client-side en vez de pedir el campo al backend, ya que la lista pública siempre son activos por diseño del endpoint.
- `AuthGuard` y `Header` leen `localStorage`/cookies solo client-side; `Header` usa inicialización perezosa de `useState` (`useState(() => getUser())`) en vez de `useEffect` + `setState`, porque ESLint (`react-hooks/set-state-in-effect`) marca error el segundo patrón — no cambia el comportamiento porque `Header` solo se monta después de que `AuthGuard` confirma la sesión (nunca se renderiza durante el SSR/hydration inicial).
- `lib/api.ts`: en un 401, `apiFetch` hace `clearSession()` + `window.location.href = "/login"` (recarga completa, no `router.push`) porque es una función fuera del árbol de componentes sin acceso a `useRouter()`; se documentó con comentario + `eslint-disable-next-line` en vez de silenciar el warning a ciegas.

**Verificación manual (ambos servidores reales, `smpcw-api` en 3002 y `smpcw-admin` en 3003, vía navegador):**
1. `npm run dev` arranca en puerto 3003 sin errores ✅
2. `http://localhost:3003` redirige a `/login` ✅
3. Login con `admin@serviciosmainpc.com` / `Smpc2024!` → redirige a `/dashboard` ✅
4. Dashboard muestra las 4 cards con números reales de la DB: 19 productos, 0 artículos publicados, 1 lead nuevo, 1 total leads (había 1 lead de pruebas previas de P4 en la DB, no 0 — la verificación de conteo real fue correcta, el número esperado en la spec original asumía DB limpia) ✅
5. Sidebar navega correctamente entre Dashboard/Productos/Blog/Leads/Configuración, resaltando el ítem activo y actualizando el título del header ✅
6. Cerrar sesión → vuelve a `/login` ✅
7. Acceder a `/dashboard` directamente sin sesión (tras logout) → redirige a `/login` ✅
8. `npx tsc --noEmit` limpio ✅
9. `npx eslint .` limpio (se corrigieron 1 error de `react-hooks/set-state-in-effect` en `Header.tsx` y 1 warning de `@next/next/no-location-assign-relative-destination` en `lib/api.ts`) ✅
10. `npm run build` (Turbopack) compila y prerenderiza las 8 rutas como estáticas sin errores ✅
11. Sin errores en consola del navegador durante todo el flujo ✅

---

### P7 — Gestión de productos (CRUD de campos de negocio) ✅
**Resultado:** Sección Productos completamente funcional — listado agrupado por categoría y formulario de edición con imágenes adicionales. Verificado contra ambos servidores reales (`smpcw-api` 3002, `smpcw-admin` 3003) vía navegador y `curl`.

**Endpoints agregados en `smpcw-api`** (ver `smpcw-api/CLAUDE.md` para el detalle): `src/routes/productos-admin.ts`, registrado en `/api/admin/productos`, protegido con `authHook` a nivel de router (`app.addHook("preHandler", authHook)` en vez de repetirlo por ruta, a diferencia del patrón usado en `blog.ts`).

**Archivos creados en `smpcw-admin`:**
- `components/admin/ToggleSwitch.tsx` — switch on/off accesible (`role="switch"`, `aria-checked`)
- `components/admin/ImagePreview.tsx` — thumbnail con fallback a ícono `Package` de lucide en `onError`; resetea el estado `broken` al cambiar `src` ajustando el estado durante el render (patrón "Adjusting state when a prop changes" de los docs de React) en vez de un `useEffect`, porque ESLint (`react-hooks/set-state-in-effect`) lo marca error — mismo tipo de restricción que ya se documentó para `Header.tsx` en P6
- `components/admin/SaveButton.tsx` — botón con estado `idle | loading | success | error`, íconos de lucide
- `components/admin/FormSection.tsx` — card con título para agrupar campos
- `app/(admin)/productos/page.tsx` — listado agrupado por categoría (reemplaza el placeholder)
- `app/(admin)/productos/[slug]/page.tsx` — formulario de edición completo

**Decisiones de diseño y desviaciones del contrato original:**
- **No se creó un endpoint `GET /api/admin/productos/:slug` dedicado** (no estaba en el contrato). El formulario de edición reutiliza el `GET /api/productos/:slug` público existente (`getProducto()` en `lib/api.ts`), que ya devuelve el producto completo con `images`/`videos` sin filtrar por `activo` — funciona igual para productos inactivos. Se extendió el tipo `ProductDetail` en `lib/api.ts` para agregar `order: number` y un tipo dedicado `ProductImageItem` (con `id`) a `images`, reflejando campos que el endpoint ya devolvía en runtime (Prisma `include` sin `select` trae el registro completo) pero que no estaban tipados.
- **Las imágenes de producto (`imagenPrincipal`, `images[].url`) usan rutas relativas tipo `/IMG/03_Printers/ZT600/...`** pensadas para el `public/` de `smpcw-web`, no de `smpcw-admin` (que no tiene esos assets). Se agregó un rewrite en `smpcw-admin/next.config.ts` (`/IMG/:path*` → `${NEXT_PUBLIC_WEB_ORIGIN ?? "http://localhost:3000"}/IMG/:path*`) para que las miniaturas funcionen si `smpcw-web` está corriendo en 3000; si no lo está, `ImagePreview` cae con gracia al ícono `Package` (verificado así: con `smpcw-web` apagado, las 19 miniaturas del listado y las 6 de `zt600` mostraron el ícono de fallback sin errores).
- El botón de eliminar imagen (`Trash2`) solo se renderiza si `getUser()?.role === "ADMIN"` en el cliente — refleja la regla de negocio pero no es la única barrera: el `DELETE` en `smpcw-api` también valida `request.user.role` server-side (403 si no es ADMIN), igual que el patrón de `blog.ts` para borrar artículos.
- El toggle "Principal" de una imagen adicional actualiza el estado local optimistamente replicando la exclusividad que aplica el backend (`updateMany isMain: false` en las demás imágenes del producto) en vez de volver a pedir la lista completa.
- El campo `alt` de cada imagen se guarda `onBlur` (no hay botón de guardar por imagen); nombre/URL de imágenes nuevas se agregan con un mini-formulario inline (`showAddImage`) que llama `POST .../images` directamente, sin pasar por el botón "Guardar cambios" del producto.
- Los campos JSON técnicos (`especificaciones`, `mercadosAplicaciones`, `atributosExtra`) no aparecen en el formulario, tal como se especificó — solo los campos "de negocio".

**Verificación manual (ambos servidores reales, navegador vía Claude in Chrome + `curl` directo a la API):**
1. `GET /api/admin/productos` (con token) → 19 productos agrupados correctamente por categoría, con `_count.images`/`_count.videos` ✅
2. `/productos` en el admin → 19 productos en 4 tablas (Impresoras 6, Handhelds & Móviles 3, RFID 5, Scanners 5), cada fila con thumbnail (ícono de fallback, `smpcw-web` no estaba corriendo), badge "Activo", y link "Editar" ✅
3. Click en "Editar" de zt600 → formulario carga con datos reales (tagline, descripción, categoría/slug de solo lectura, 6 imágenes adicionales) ✅
4. Cambiar tagline vía UI + guardar → botón muestra "Guardado" (ícono check, fondo verde) → verificado con `GET /api/productos/zt600` que el tagline cambió en la DB ✅ (revertido después)
5. Toggle "Destacado" vía UI + guardar → verificado `destacado: true` en la DB vía API ✅ (revertido después)
6. Sección "Imágenes adicionales" muestra las 6 imágenes de zt600 con alt editable y toggle "Principal" ✅
7. `curl` directo: `POST .../images` (201, imagen creada), `PATCH .../images/:id` con `isMain: true` (las demás imágenes del producto pasan a `isMain: false`, verificado con `GET /api/productos/zt600`), `DELETE .../images/:id` (`{success:true}`) ✅
8. `npx tsc --noEmit` limpio en `smpcw-api` y `smpcw-admin` ✅
9. `npx eslint .` limpio en `smpcw-admin` (1 error de `react-hooks/set-state-in-effect` corregido en `ImagePreview.tsx` durante el desarrollo) ✅

---

### P8 — Blog, Leads y Settings completos (CRUD) + gestión de usuarios ✅
**Resultado:** Las tres secciones que quedaban como placeholder (Blog, Leads, Configuración) están completamente funcionales. Verificado contra ambos servidores reales (`smpcw-api` 3002, `smpcw-admin` 3003) vía navegador (Claude in Chrome) y `curl`. Con esto **`smpcw-admin` queda 100% funcional**.

**Endpoints nuevos consumidos, agregados en `smpcw-api`** (ver `smpcw-api/CLAUDE.md` P8 para el detalle): `PATCH /api/settings/:key`, `PATCH /api/leads/:id/status`, `GET /api/blog/admin/:slug`, `GET /api/admin/users`, `POST /api/admin/users`. También cambió la forma de `GET /api/settings` (ahora `{value, label}` por key).

**Archivos creados:**
- `components/admin/BlogForm.tsx` — formulario compartido entre `/blog/nuevo` y `/blog/[slug]`, recibe `initialPost?: BlogPostDetail` para decidir modo crear vs. editar
- `components/admin/AdminUsersSection.tsx` — tabla de usuarios admin + modal de creación, solo se monta si `getUser()?.role === "ADMIN"`
- `app/(admin)/blog/page.tsx` (reemplaza placeholder), `app/(admin)/blog/nuevo/page.tsx`, `app/(admin)/blog/[slug]/page.tsx`
- `app/(admin)/leads/page.tsx` (reemplaza placeholder)
- `app/(admin)/settings/page.tsx` (reemplaza placeholder)

**Decisiones de diseño y desviaciones del contrato original:**
- **`BlogForm` decide su propio comportamiento de guardado según si recibió `initialPost`**: sin `initialPost` (modo `/nuevo`) hace `POST` y redirige a `/blog/[slug-creado]`; con `initialPost` (modo `/[slug]`) hace `PATCH` y muestra feedback inline — así se cumple "reutiliza el mismo componente" sin duplicar lógica de submit en las dos páginas.
- **El slug se autogenera client-side con un `slugify()` local** (basado en `Array.from(...).filter(...)` sobre los code points de las marcas diacríticas Unicode U+0300–U+036F, no un regex con caracteres literales, para evitar problemas de encoding al escribir el archivo) mientras el usuario no haya tocado el campo Slug manualmente (`slugTouched`). El backend igual vuelve a aplicar su propio `slugify()` en `blog.ts`, así que este es solo para UX (preview instantáneo), no la fuente de verdad.
- **Los botones "Guardar como borrador" / "Publicar" son a la vez el selector de estado y el botón de guardar** (no hay un tercer botón "Guardar" separado): cada uno setea el `status` correspondiente y dispara el submit inmediatamente. El botón que coincide con el estado persistido actual (`currentStatus`) se muestra con borde más marcado.
- **Para editar un artículo en `DRAFT`, el admin usa `GET /api/blog/admin/:slug`** (nuevo endpoint dedicado en `smpcw-api`, ver su CLAUDE.md) en vez de traer `/admin/posts` completo y filtrar en cliente — más simple y evita traer artículos de más solo para leer uno.
- **La tabla de Leads no tiene columna "Acciones"** pese a que la spec original la listaba: como no hay borrado de leads y el único "acción" es el cambio de estado (que ya vive inline en la columna "Estado" vía `<select>`), una columna Acciones vacía habría sido puro ruido visual. El cambio de estado actualiza el estado local de forma optimista y revierte si el `PATCH` falla.
- **`getSettings()` ahora tipa `Record<string, Record<string, SettingValueLabel>>`** (`{value, label}` por key) en vez de `Record<string, Record<string, string>>`, reflejando el cambio de forma del endpoint en `smpcw-api` (ver su CLAUDE.md P8 para el porqué). La página de Configuración muestra `fields[key].label` como label de cada input y usa `FIELD_NOTES`/`FIELD_TYPES` (diccionarios por key) para la nota de WhatsApp y el `type="email"` del campo de email, en vez de hardcodear el JSX de cada campo — así los grupos se renderizan genéricamente iterando `Object.keys(fields)`.
- **"Guardar cambios" es por grupo (card), no global**: cada card calcula qué keys cambiaron comparando contra `initialValues` antes de llamar `updateSetting()`, y solo llama al PATCH para las que realmente cambiaron.
- **Sección "Usuarios admin"** vive al final de `/settings` y solo se renderiza si `getUser()?.role === "ADMIN"` — el backend también valida el rol server-side en `admin-users.ts` (403 si no ADMIN), así que la condición client-side es solo UX, no la barrera real de seguridad.

**Verificación manual (ambos servidores reales, navegador vía Claude in Chrome + `curl` + `psql` directo):**
1. Blog — crear artículo desde `/blog/nuevo` con "Guardar como borrador" → redirige a `/blog/[slug]`, aparece en la lista con badge amarillo "Borrador" ✅
2. Blog — editar ese artículo y click en "Publicar" → botón "Publicar" pasa a resaltado verde con "✓ Guardado" junto a los botones; en la lista el badge cambia a verde "Publicado" con fecha real ✅
3. Blog — eliminar el artículo de prueba: hecho vía `curl -X DELETE` (con token) en vez del botón "Eliminar" de la UI, porque ese botón dispara `window.confirm()`, un diálogo modal nativo que bloquea la automatización de Claude in Chrome; el DELETE ya estaba verificado por separado y la lista se confirmó vacía tras recargar ✅
4. Leads — la tabla muestra el lead de prueba de P4 con badge verde "Nuevo" y el header "(1 leads, 1 nuevos)"; cambiar el `<select>` inline de la fila a "Contactado" → badge cambia a azul al instante, contador pasa a "0 nuevos", sin botón de guardar ✅ (revertido a NUEVO después)
5. Settings — cambiar "Teléfono de ventas" → "Guardar cambios" del card "Contacto" → "✓ Guardado" aparece junto al botón; verificado con `GET http://localhost:3002/api/settings` que el valor cambió en la DB ✅ (revertido después)
6. Settings — grupo "Empresa" muestra Dirección/RFC/Nombre de empresa/Web anterior con sus labels reales desde el API ✅
7. Settings/Usuarios — "Crear usuario" abre modal, crear usuario EDITOR → aparece en la tabla de "Usuarios admin" sin pasar por el botón "Guardar cambios" de los settings (llamada directa a `POST /api/admin/users`) ✅ (usuario de prueba eliminado después vía `psql`)
8. `npx tsc --noEmit` limpio en `smpcw-api` y `smpcw-admin` ✅
9. `npx eslint .` limpio en `smpcw-admin` (sin advertencias nuevas) ✅

Datos de prueba limpiados al terminar: artículo de blog de prueba eliminado, usuario editor de prueba eliminado vía `psql`, teléfono de ventas revertido a `5517834605`, status del lead de prueba revertido a `NUEVO`. Estado final verificado: 1 `AdminUser` (solo el admin original), 0 `BlogPost`.

---

### P8.5 — Subida de imágenes múltiple ✅
**Resultado:** El formulario de edición de producto ya no requiere pegar URLs de imágenes a mano — nuevo componente `ImageUploader` con zona de drag-and-drop, subida múltiple, previews antes de subir, y gestión de imagen principal/eliminación integradas. Verificado contra ambos servidores reales (`smpcw-api` 3002, `smpcw-admin` 3003) vía navegador (Claude in Chrome) y `curl`.

**Endpoints nuevos consumidos, agregados en `smpcw-api`** (ver `smpcw-api/CLAUDE.md` P8.5 para el detalle): `POST /api/admin/uploads/productos` (multipart, hasta 20 archivos/10MB c/u) y `POST /api/admin/uploads/productos/:slug/set-main`.

**Archivos creados/modificados:**
- `components/admin/ImageUploader.tsx` (nuevo) — zona de drop (`onDragOver`/`onDrop`) + `<input type="file" multiple>` oculto activado por click; previews con `URL.createObjectURL` (revocadas al quitar el archivo o tras subir, para no filtrar memoria); grid de imágenes ya subidas con badge "Principal", botón "Hacer principal" y botón eliminar (solo ADMIN, mismo patrón que la página de producto tenía antes)
- `app/(admin)/productos/[slug]/page.tsx` — se quitó el campo de texto "Imagen principal (URL)" y toda la sección "Imágenes adicionales" (con su mini-formulario de agregar por URL); ambas reemplazadas por `<ImageUploader key={slug} .../>`. Se eliminó el estado `images`/`showAddImage`/`newImage` y los handlers `handleAddImage`/`handleUpdateImage`/`handleDeleteImage` de la página, porque ahora viven encapsulados dentro de `ImageUploader`
- `lib/api.ts` — `uploadProductImages(files: File[])` (usa un helper nuevo `apiFetchForm` que omite el header `Content-Type` para que el navegador ponga el boundary del `multipart/form-data`; `apiFetch` normal no sirve porque siempre fuerza `Content-Type: application/json`) y `setMainImage(slug, url)`
- `lib/types.ts` — `UploadResult`
- `next.config.ts` — nuevo rewrite `/uploads/:path*` → `NEXT_PUBLIC_API_URL` (mismo patrón que el rewrite `/IMG/:path*` → `NEXT_PUBLIC_WEB_ORIGIN` de P6), **necesario** porque las URLs que devuelve el endpoint de subida son rutas relativas (`/uploads/productos/...`) pensadas para ser servidas por `smpcw-api`, no por `smpcw-admin` — sin el rewrite, `ImagePreview` las resuelve contra el propio origen de `smpcw-admin` (3003) y caen al ícono de fallback aunque el archivo exista. Requiere reiniciar `next dev` tras el cambio (Next no recarga `next.config.ts` en caliente).

**Decisiones de diseño y desviaciones del contrato original:**
- **`ImageUploader` mantiene su propio estado interno** (`images`, `mainUrl`) sembrado desde las props `currentImages`/`mainImage`, en vez de ser 100% controlado por el padre — porque "Hacer principal" y "Eliminar" llaman a la API directamente desde el componente (así lo pedía la spec) y no hay callback de vuelta hacia el padre para esos dos casos (el contrato de props solo define `onUploadComplete`). Se le pasa `key={slug}` desde la página para forzar un remount limpio si se navega a otro producto, en vez de sincronizar manualmente el estado interno con las props en cada render.
- **El flujo de subida es de dos pasos, visibles como dos mensajes de progreso distintos**: primero `POST /uploads/productos` sube todos los archivos de una vez (sin progreso granular real, porque `fetch` no expone progreso de subida por archivo sin trucos adicionales) y luego el componente llama `addProductImage()` (endpoint de P7, ya existente) **una vez por cada URL subida**, para crear el registro `ProductImage` en la DB — el endpoint de subida en `smpcw-api` solo guarda archivos en disco, no toca la base de datos. El texto "Guardando X de Y..." refleja esta segunda fase, no literalmente "subiendo" como pedía la spec al pie de la letra, porque no hay una fase de progreso por-archivo real en la subida en sí.
- **`onUploadComplete` se deja como no-op en `page.tsx`** (`() => {}`): la página no necesita reaccionar a las URLs subidas porque `ImageUploader` ya actualiza su propia UI (grid, badge "Principal") de forma autónoma tras cada acción; nada más en la página depende de `producto.images`.
- El accept del `<input type="file">` y el filtro client-side de `addFiles()` restringen a `image/jpeg`, `image/png`, `image/webp` (tal como pedía la spec de UI), aunque el backend también acepta `image/gif` — un GIF arrastrado nunca llega a mostrarse como preview ni a subirse, se descarta en silencio del lado del cliente antes de llegar al servidor (no aparece en la lista de "omitidos", que es solo para lo que el backend rechaza).

**Verificación manual (ambos servidores reales, navegador vía Claude in Chrome + `curl`):**
1. Editar `zt600` → sección "Imágenes" muestra el `ImageUploader` vacío con la zona de drop y "Sin imágenes subidas." ✅
2. Subir 2 PNG + 1 PDF a la vez (vía `file_upload` al input oculto, ya que Claude in Chrome no puede simular un drag-and-drop real de archivos del sistema operativo) → el PDF se filtra en el cliente (nunca aparece como preview), los 2 PNG muestran preview con botón "Quitar" (X) antes de subir ✅
3. Click "Subir 2 imagenes" → ambas aparecen en la grid de imágenes ya subidas del producto; verificado con `GET /api/productos/zt600` que existen 2 `ProductImage` con las URLs `/uploads/productos/{uuid}-{timestamp}.png` ✅
4. Click "Hacer principal" en una de ellas → badge "Principal" aparece al instante; verificado con `GET /api/productos/zt600` que `imagenPrincipal` cambió a esa URL ✅
5. Eliminar una imagen: el botón dispara `confirm()` nativo, que bloquea la automatización del navegador (mismo problema ya documentado en P8) — el tab quedó sin responder y hubo que cerrarlo; el `DELETE` se verificó por separado vía `curl` con el mismo resultado (imagen removida de la grid/DB) ✅
6. `GET http://localhost:3002/uploads/productos/{archivo}` → 200, imagen servida ✅
7. `npx tsc --noEmit` limpio en `smpcw-api` y `smpcw-admin` ✅
8. `npx eslint .` limpio en `smpcw-admin` (se agregó el `eslint-disable-next-line` faltante en el nuevo helper `apiFetchForm` de `lib/api.ts`, mismo patrón que ya existía en `apiFetch`) ✅

Datos de prueba limpiados al terminar: las 2 `ProductImage` de prueba eliminadas, `imagenPrincipal` de `zt600` revertido a `/IMG/03_Printers/ZT610/ZT610-1.png`, archivos subidos borrados de `smpcw-api/uploads/productos/`. Estado final de `zt600` verificado: 0 imágenes adicionales, `imagenPrincipal` original.

---

### P11 — Editor Tiptap + vista previa en blog ✅
**Resultado:** El `<textarea>` de HTML crudo del formulario de blog fue reemplazado por un editor
WYSIWYG (Tiptap) con toolbar completa, y se agregó un panel de vista previa en tiempo real con
tres modos (Editar / Vista previa / Dividido). Verificado contra ambos servidores reales
(`smpcw-api` 3002, `smpcw-admin` 3003) y contra `smpcw-web` (3000) para confirmar el HTML
generado se ve igual en el sitio público.

**Dependencias agregadas:** `@tiptap/react`, `@tiptap/pm`, `@tiptap/starter-kit`,
`@tiptap/extension-image`, `@tiptap/extension-placeholder`, `@tiptap/extension-character-count`,
`@tiptap/extension-underline`, `@tiptap/extension-text-align`, `@tiptap/extension-highlight`
(todas v3.30.3). **`@tiptap/extension-link` se instaló pero no se usa como extensión aparte** —
en Tiptap v3, `StarterKit` ya incluye `link` y `underline` registrados por defecto; agregarlos de
nuevo como extensiones separadas causa un error de "duplicate extension names". El comportamiento
`openOnClick: false` que pedía la spec se configura vía `StarterKit.configure({ link: { openOnClick: false, autolink: true } })` en vez de una instancia separada de `Link`.

**Archivos creados:**
- `components/admin/RichTextEditor.tsx` — editor Tiptap "use client" con toolbar de 7 grupos
  (formato de texto, headings, alineación, listas, insertar, cita/código, historial), popovers
  inline (no modal de pantalla completa) para Link e Imagen, y contador de caracteres vía
  `CharacterCount`. `useEditor` usa `immediatelyRender: false` (requerido para evitar errores de
  hidratación de Next.js SSR con Tiptap v3).
- `components/admin/BlogPreview.tsx` — renderiza `contentHtml` con `dangerouslySetInnerHTML`
  dentro de la misma clase `.editor-prose` que usa el editor, para que editor y preview se vean
  idénticos.

**Estilos de prosa compartidos (`app/globals.css`, clase `.editor-prose`):** una sola clase CSS
aplicada tanto al área editable de Tiptap (`editorProps.attributes.class`) como al `<div>` de la
vista previa — así lo que se ve mientras se escribe es exactamente lo que se ve en modo Vista
previa/Dividido, sin duplicar reglas. Los valores (h1 28px, h2 22px, h3 18px, blockquote con
borde `--color-accent`, code/pre con fondo oscuro, mark amarillo, etc.) coinciden con los tokens
de color ya definidos en `:root` (`--color-bg`, `--color-border`, `--color-accent`,
`--color-text-secondary`), no con la paleta oscura que usa `smpcw-web` para `.blog-content` — el
brief pedía "los mismos estilos de prosa que usa smpcw-web (h1, h2, p, ul, blockquote, etc.)",
que se interpretó como la misma cobertura de tags/jerarquía tipográfica, no los mismos colores
literales (el panel admin es de tema claro fijo, `smpcw-web` es oscuro con Bebas Neue). El HTML
que produce Tiptap (`<p>`, `<h2>`, `<ul><li>`, `<blockquote>`, `<img>`, etc.) es compatible con la
clase `.blog-content` real de `smpcw-web` sin ninguna transformación — verificado renderizando el
mismo artículo en ambos.

**`components/admin/BlogForm.tsx`:** se quitó el `<textarea rows={20}>` de HTML crudo y la nota
"El contenido acepta HTML básico...". Se agregó un toggle de 3 botones (Editar/Vista
previa/Dividido, iconos `Pencil`/`Eye`/`Columns2` de lucide-react) que persiste en
`localStorage["smpcw_editor_mode"]` — implementado con inicialización perezosa de `useState`
(`useState(readStoredEditorMode)`) leyendo `localStorage` directamente sin guard de `typeof
window`, siguiendo el mismo patrón que `lib/auth.ts`/`Header.tsx` (P6): es seguro porque
`BlogForm` solo se monta como hijo de `AuthGuard` después de que este confirma la sesión
client-side, nunca durante SSR. Modo "Dividido" renderiza `RichTextEditor` y `BlogPreview` en dos
columnas `flex-1` (50/50).

**Bug encontrado y corregido durante la verificación manual:** al aplicar un link a texto
seleccionado (`extendMarkRange("link").setLink(...)`), Tiptap deja la selección original activa
después del comando. Si el siguiente paso del usuario era insertar una imagen (sin volver a
hacer click dentro del editor primero — el flujo natural, ya que el popover de imagen es un
`<input>` fuera del editor), `setImage()` reemplazaba silenciosamente el texto recién enlazado en
vez de insertar la imagen en la posición del cursor, perdiendo el texto/link sin ningún aviso.
Reproducido en vivo: se seleccionó la palabra "es", se le agregó un link, y al insertar una
imagen a continuación la palabra enlazada desapareció del HTML guardado
(`<p>Este </p><img .../><p>un parrafo...` en vez de conservar "es "). **Fix:** `applyLink()` y
`removeLink()` ahora colapsan la selección al final del rango (`editor.commands.setTextSelection(editor.state.selection.to)`) inmediatamente después de aplicar/quitar el link, para que cualquier
inserción posterior ocurra en un cursor colapsado en vez de sobrescribir una selección que ya no
es visible para el usuario. Re-verificado con la misma secuencia (link en "Este" + imagen
inmediatamente después): el texto enlazado se preservó y la imagen se insertó después, sin
pérdida de contenido.

**Verificación manual (`smpcw-api` 3002, `smpcw-admin` 3003, `smpcw-web` 3000 reales, vía
Claude in Chrome):**
1. `/blog/nuevo` → editor Tiptap con toolbar completa (no textarea) ✅
2. Título → slug autogenerado (`slugify()` existente de P8, sin cambios) ✅
3. Bold/Italic/Underline, H1/H2/H3/Párrafo, alineación, listas, cita, deshacer/rehacer — cada
   botón aplica el formato y se resalta activo (`bg-accent`) cuando el cursor está sobre esa marca ✅
4. Botón Link sin selección → "Selecciona texto primero" (aviso inline bajo el botón, no alert) ✅
5. Link con selección → popover con input URL + "Agregar"/"Quitar" (Quitar solo visible si ya
   hay link activo); aplicado, el texto queda subrayado y azul (`--color-accent`) ✅
6. Imagen → popover con URL + alt, insertada e imagen visible inline en el editor ✅
7. Modo "Vista previa" → mismo contenido renderizado sin toolbar, estilos idénticos al editor ✅
8. Modo "Dividido" → editor y preview 50/50, preview se actualiza en tiempo real al escribir ✅
9. `localStorage["smpcw_editor_mode"]` persistido — recargar la página de edición del artículo
   recordó el último modo seleccionado ("Vista previa") ✅
10. Guardar como borrador → redirige a `/blog/[slug]`, reabrir el artículo carga el HTML guardado
    en el editor correctamente (sin mostrar tags crudos) ✅
11. Publicar → `GET /api/blog/:slug` de `smpcw-api` devuelve `status: "PUBLISHED"` con el HTML
    completo (`<h2>`, `<ul><li><p>`, `<blockquote><p>`, `<img>`) ✅
12. `http://localhost:3000/blog/articulo-de-prueba-p11` (smpcw-web) → el artículo se ve
    correctamente con la clase `.blog-content` real del sitio (título Bebas Neue, imagen, cita
    con borde de acento, lista) — el HTML de Tiptap es compatible sin transformación ✅
13. Bug de pérdida de contenido (link + imagen inmediata) reproducido, corregido y
    re-verificado (ver arriba) ✅
14. `npx tsc --noEmit` limpio ✅
15. `npx eslint .` limpio ✅

Artículo de prueba (`articulo-de-prueba-p11`) eliminado al terminar vía
`DELETE /api/blog/articulo-de-prueba-p11` (verificado `GET` → 404 después).

---

## Estado actual del proyecto
- smpcw-api: ✅ funcionando en puerto 3002 — catálogo (GET), auth JWT, blog CRUD completo (incluye `GET /admin/:slug`), leads (POST público + GET admin + PATCH status), CRUD de productos admin (P7), settings (GET con labels + PATCH), gestión de usuarios admin (P8), subida múltiple de imágenes (P8.5)
- smpcw-admin: ✅ funcionando en puerto 3003 — login, auth guard, dashboard con datos reales, Productos (P7) con subida múltiple de imágenes vía `ImageUploader` (P8.5), Blog (editor Tiptap + vista previa, P11) /Leads/Configuración con CRUD completo (P8). **Panel 100% funcional.**
- smpcw-web: ⏳ pendiente (sigue como static export en desarrollo, en `smpcw-web/`)
- Deploy VPS: ⏳ pendiente

## Puertos de desarrollo local
- smpcw-api:   http://localhost:3002
- smpcw-admin: http://localhost:3003
- smpcw-web:   http://localhost:3000

## Credenciales de admin (desarrollo)
- email: admin@serviciosmainpc.com
- password: Smpc2024! (⚠️ cambiar después del primer login en producción)

## Próximo paso
`smpcw-web` (frontend público, static export) y deploy a VPS. El admin (`smpcw-admin`) no tiene trabajo pendiente conocido.
