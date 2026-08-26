# CLAUDE.md — Servicios Main PC Web Project

## What is this project
Public-facing Next.js 16.x (App Router, SSR) website for **Servicios Main PC (SMPC)**,
a Mexican B2B company and authorized Zebra Technologies Registered Reseller based in
Ciudad de México. Built with TypeScript, Tailwind CSS v4, Framer Motion, Embla Carousel
and Lucide React. Deploys to a VPS with PM2 (not Cloudflare Pages static export anymore
— see P9 below).

## Three-project architecture
This site is one of three sibling projects under `C:\Proyectos\WEB-SMPC\`:
- **smpcw-web** (this project, port 3000) — public site, SSR, consumes smpcw-api
- **smpcw-api** (port 3002) — Fastify + Prisma + PostgreSQL backend: catalog, blog,
  leads, settings, auth. Source of truth for all product/blog/lead/settings data.
- **smpcw-admin** (port 3003) — internal admin panel (Next.js) for managing products,
  blog posts, leads and settings via smpcw-api.

smpcw-web has **no local database and no content of its own** for anything catalog/blog/
settings-related — it always reads through `lib/api/catalog.ts` from smpcw-api.

## About Servicios Main PC
- **Full name**: Servicios Main PC S.A. de C.V.
- **RFC**: SMP2308173E5
- **Location**: Ciudad de México, México
- **Website domain**: serviciosmainpc.com
- **Email**: contacto@serviciosmainpc.com
- **Role**: Authorized Zebra Technologies Registered Reseller for Mexico
- **Sister company**: mgtecnoimpresiones.mx (related entity)

## What SMPC sells and does
1. **Zebra hardware**: industrial label printers (ZT610, ZT420R, ZD621, ZD420),
   RFID readers (ATR7000, TC22R, RFD90), mobile computers/handhelds (TC501, TC701),
   barcode scanners (DS9900, DS3600, SP72 series)
2. **Consumables**: thermal labels, RFID labels, ribbon (resin, wax, wax-resin),
   cleaning kits — for Zebra and compatible printers
3. **Printer services**: preventive maintenance, corrective repair, calibration,
   ZPL programming, on-site service visits (pólizas de servicio)
4. **RFID solutions**: UHF RFID system design, site assessment, installation,
   integration — including fixed readers (ATR7000) and handheld RFID (MC33xR, RFD90)
5. **Software development**: custom label software, client portals, inventory systems,
   Android RFID apps (EMDK), ZPL/label engineering

## Key clients and verticals
- **Manufactura automotriz**: Vibracoustic México (Planta Querétaro) — 10 Zebra printers
  under service policy (ZT410/411/421/610 family)
- **Papel y embalaje**: Smurfit Kappa / Atlas — RFID kraft paper roll tracking project
- **Retail / distribución**: various clients using Zebra label printers and scanners
- Target verticals: Manufactura, Almacén y Logística, Retail

## Tech stack
- Next.js 16.x App Router, **SSR/ISR** (no `output: "export"` — see P9)
- TypeScript strict mode
- Tailwind CSS v4 (config via @theme in globals.css, NOT tailwind.config.ts)
- Framer Motion — animations and scroll effects
- Embla Carousel — hero product carousel and section carousels
- Lucide React — all icons (never emoji as icons)
- next/image — all images (never raw <img> tags), optimized via `images.remotePatterns`
  (smpcw-api `/uploads/**` on localhost:3002 and api.serviciosmainpc.com) plus local
  `public/IMG/**`
- next/font — Bebas Neue (headings), Inter (body), DM Sans (labels/badges)
- `lib/api/catalog.ts` — server-only fetch client for smpcw-api (categorías, productos,
  settings, blog), with `next: { revalidate }` for ISR-style caching

## Design system
- bg: #08090A (deep black)
- navy: #0F1B3D
- primary: #1B5FBB (Zebra blue)
- accent: #00A7E1 (light blue)
- cream: #F0F4FF (text)
- glass-card: rgba(255,255,255,0.03) bg + blur(12px) + border rgba(255,255,255,0.08)
- Headings: Bebas Neue, uppercase
- Body: Inter
- Labels/badges/nav: DM Sans uppercase

## Project structure
- app/ — Next.js App Router pages and layout
  - app/api/leads/route.ts — proxies QuoteForm submissions to smpcw-api `POST /api/leads`
    so the API's internal URL never reaches the client bundle
  - app/blog/, app/blog/[slug]/ — blog list + detail, both from smpcw-api
  - app/productos/, app/productos/[category]/, app/productos/[category]/[series]/ —
    catalog, fully API-driven with `generateStaticParams` (ISR)
- components/ — one file per section component
  - components/FooterServer.tsx — Server Component wrapper that calls `getSettings()`
    and passes `telefono`/`email`/`direccion` props into the client `Footer`
  - components/catalog/ — catalog UI (ProductCard, ProductGallery, CategoryHero, etc.)
- lib/api/catalog.ts — the only sanctioned way to read categorías/productos/settings/blog
- lib/types/catalog.ts, lib/data/catalog/**, data/productos/**/*.json — **legacy, unused
  by any live route since P9**. This was the original static-JSON catalog (source data
  that smpcw-api's seed was built from). `lib/types/catalog.ts`'s `Especificaciones`/
  `EspecificacionValor` types are still imported by `SpecsTable.tsx` and the series page
  (the `especificaciones` JSON shape itself didn't change). Kept in place rather than
  deleted during P9 — not verified safe to remove.
- public/IMG/ — all Zebra and SMPC image assets (do not move or rename)
  - 01_RFID/ — RFID readers and lifestyle photos
  - 02_Handhelds/ — mobile computers
  - 03_Printers/ — label printers (ZT610 renders + lifestyle)
  - 05_Scanners/ — barcode scanners
  - 09_Industries/ — Manufacturing, Warehouse, Retail, Postal, Healthcare photos
  - Logo files: SMPC white logo, Zebra Registered Reseller badge
  - Still referenced directly (not via smpcw-api) for marketing sections (Hero,
    IndustrySolutions, ProductPortfolio, etc.) and as legacy `imagenPrincipal` values
    for products whose data predates the P8.5 upload feature
- public/_headers — Cloudflare Pages headers (legacy, harmless to keep — see below)

## Security rules (never break these)
- No secrets or API keys in client components — `API_URL` (no `NEXT_PUBLIC_` prefix) is
  server-only; client code must call the same-origin `/api/leads` proxy, never smpcw-api
  directly
- No raw <img> tags — always next/image with alt text in Spanish
- All form inputs validated client-side before any submission, **and** re-validated
  server-side by smpcw-api (client validation is UX only, never trust-boundary)
- `dangerouslySetInnerHTML` is allowed in exactly one place: `app/blog/[slug]/page.tsx`
  rendering `post.contentHtml`. This content is authored exclusively through the
  authenticated smpcw-admin CMS (JWT-protected `POST/PATCH /api/blog`) — it is not public
  user input. Do not introduce `dangerouslySetInnerHTML` anywhere else, and do not wire
  any *public* form field into HTML rendering.
- Security headers: in production these are Nginx's job (VPS deploy, see P9). The
  `public/_headers` file is Cloudflare-Pages-specific and no longer does anything on VPS
  — left in place as a harmless artifact, not read by anything at runtime here.

## Current components (in render order)
1. Navbar — sticky, blur-on-scroll, mobile hamburger, smooth-scroll
2. Hero — Framer Motion entrance, Embla carousel (5 product slides, 3.5s auto)
3. CredibilityBar — navy bg, Lucide icons, partner badge
4. IndustrySolutions — 3 glass cards, whileInView animations (id: soluciones/industrias)
5. ProductPortfolio — 4-col stagger grid, product glow (id: productos)
6. WhyUs — 3 pillars + count-up stat animations (id: nosotros)
7. PrinterServices — 2×2 service cards + compatible models pill + urgent CTA strip (id: servicios, bg: #08090A)
8. Consumables — 5-card grid (3 cols desktop), 3 with real images + 2 gradient placeholders (id: consumibles, bg: #0F1B3D)
9. QuoteForm — client-side validated, success state, no external library (id: contacto)
10. Footer — logo, nav links, contact, RFC, social icons

## Known issues / notes
- TC22R images are .tif (browser-incompatible) — convert to .webp before using
- Zebra Registered Reseller badge rendered as styled text (no image file yet)
- Tailwind v4: no tailwind.config.ts — all theme config is in globals.css @theme block
- `GET /api/productos` and `/api/categorias/:slug/productos` (product **summaries**, used
  by the catalog list/grid pages) do **not** return `modelos`, `caracteristicasClave`, or
  `pdfDisponible` — those only exist on `GET /api/productos/:slug` (full detail). The
  category grid (`ProductCard`) renders with those fields empty/false for list views;
  only the series detail page shows model badges, key-feature checklist and the PDF
  button. `modelos` and `caracteristicasClave` on the detail page are pulled out of the
  generic `atributosExtra` JSON blob (see smpcw-api P2 notes — these were never given
  dedicated columns), so both are read defensively (`Array.isArray(...)` guard) rather
  than typed strictly.
- `ProductDetail.descripcion` is a single field (mapped server-side from the legacy
  JSONs' `descripcion_larga`) — there's no separate short/long description anymore.
  The series page shows it once, in the hero; the old standalone "Descripción larga"
  section was removed rather than duplicating the same text.
- `GET /api/settings` groups by `group` and, within each group, by `key`, with each entry
  shaped `{ value, label }` (not a flat string) — `lib/api/catalog.ts`'s `SettingsMap`
  reflects this. Access pattern: `settings.contacto?.telefono_ventas?.value`.

## Coding conventions
- All user-facing copy in Spanish (es-MX)
- Component files: PascalCase (e.g. WhyUs.tsx)
- Framer Motion: always check prefers-reduced-motion before animating
- Images: always verify file exists with ls before referencing in code
- Keys in .map(): always use unique string identifiers, never array index

## Polish pass completed (session 2)
- Navbar: scroll-spy with IntersectionObserver + Framer Motion activeNav indicator
- Hero: pulse glow animation behind product image, stats row overflow fix
- QuoteForm: custom select styling with ChevronDown icon, honeypot bot protection, success auto-scroll
- Footer: back-to-top button (AnimatePresence), social links wired up (LinkedIn + mailto)
- Global: scroll-padding-top: 72px, mobile menu auto-close, aria-labels
- Performance: Hero slide 0 priority={true}, rest lazy

---

## P9 — Migración de static export a SSR ✅
**Resultado:** El sitio dejó de ser un static export con JSONs locales y ahora es SSR,
consumiendo smpcw-api en tiempo real. Verificado contra ambos servidores reales
(`npm run dev` en smpcw-web puerto 3000, smpcw-api puerto 3002).

**Cambios de configuración:**
- `next.config.ts`: quitado `output: "export"` y `images.unoptimized`; agregado
  `images.remotePatterns` para `localhost:3002/uploads/**` y
  `api.serviciosmainpc.com/uploads/**`.
- `.env.local` (nuevo, gitignorado por el `.env*` ya existente en `.gitignore`):
  `NEXT_PUBLIC_API_URL` y `API_URL` (server-only, sin prefijo) ambos apuntando a
  `http://localhost:3002` en desarrollo.
- `public/_headers`: sin cambios funcionales, solo comentario aclarando que es legacy de
  Cloudflare Pages y que en VPS los headers los pone Nginx.

**Nueva capa de datos — `lib/api/catalog.ts`:**
Cliente fetch server-only con `next: { revalidate }` (600s para catálogo/blog, 3600s
para settings). Los tipos ahí (`Category`, `ProductSummary`, `ProductDetail`,
`SettingsMap`, `BlogPostSummary`, `BlogPostDetail`) están calcados de
`smpcw-api/src/types/api.ts` y del schema de Prisma real — **no** de la forma asumida
originalmente en el brief de la tarea, que ya estaba desactualizada en dos puntos
verificados contra el código real de smpcw-api antes de escribir esto:
1. `GET /api/settings` agrupa `{ value, label }` por key (cambio hecho en smpcw-api P8),
   no `Record<string,string>` plano.
2. `ProductSummary` (usado en listas) no trae `modelos`/`caracteristicasClave`/
   `pdfDisponible` — solo `ProductDetail` (detalle) los tiene, y de hecho ni siquiera ahí
   como columnas propias: viven dentro de `atributosExtra` (JSON genérico), junto con
   `caracteristicas_clave`. Ver "Known issues" arriba para el detalle completo.

**Páginas migradas:**
- `app/productos/page.tsx`, `app/productos/[category]/page.tsx`,
  `app/productos/[category]/[series]/page.tsx` — ahora Server Components async,
  `generateStaticParams` alimentado por la API (ISR). `lib/utils/images.ts` perdió su
  dependencia de `fs`/`path` — ya no verifica existencia en disco, solo valida el
  prefijo (`/uploads/` o `/IMG/`) y deja que `next/image` maneje errores de carga.
- `app/blog/page.tsx` (nueva) y `app/blog/[slug]/page.tsx` (nueva) — listado y detalle
  de artículos, con `generateMetadata` dinámico para SEO/OG. Estilos de prosa para
  `contentHtml` en la clase `.blog-content` de `globals.css` (no existía ninguna clase
  "prose" previa en el proyecto).
- `components/QuoteForm.tsx` — `handleSubmit` ahora hace `POST /api/leads` (proxy interno,
  ver abajo) con estados `submitting`/`submitError`; el honeypot se envía como
  `honeypot` (antes solo bloqueaba localmente, nunca se enviaba a ningún lado porque no
  había backend).
- `app/api/leads/route.ts` (nueva) — proxy server-side hacia
  `${API_URL}/api/leads`, para que la URL interna de smpcw-api nunca llegue al bundle
  del cliente.

**Settings dinámicos:**
- `Footer.tsx` ahora acepta `telefono?`/`email?`/`direccion?` como props (con los
  valores hardcodeados previos como fallback) en vez de tenerlos fijos en el JSX.
- `components/FooterServer.tsx` (nuevo) — Server Component async que llama
  `getSettings()` y le pasa `settings.contacto.telefono_ventas.value`,
  `settings.contacto.email_ventas.value`, `settings.empresa.direccion.value` a `Footer`.
  Se usó este wrapper (en vez de centralizar en `app/layout.tsx`) porque `Footer` no se
  renderiza desde el layout raíz — cada page.tsx/layout.tsx lo renderiza individualmente
  (7 archivos: home, productos, productos/[category], productos/[category]/[series],
  nosotros, poliza-de-servicio, soluciones/layout). Los 7 se cambiaron de
  `import Footer` a `import FooterServer`.
- `Navbar.tsx`: agregado el ítem "Blog" (`routeHref: "/blog"`, sin `href` de ancla —
  no existe una sección "Blog" en el home). Esto requirió generalizar la condición que
  decide cuándo un `NavItem` se renderiza como `<Link>` real vs. `<a href="#...">` de
  scroll: antes era `link.routeHref && !isHome`; ahora es
  `link.routeHref && (!isHome || !link.href)`, para que un ítem sin `href` de ancla
  (como Blog) siempre navegue como ruta real, incluso estando en el home. "Nosotros"
  (que sí tiene ambos) no cambia de comportamiento.

**Deuda dejada intencionalmente (no verificada como segura de borrar):**
`lib/data/catalog/**`, `lib/types/catalog.ts` (parcialmente — sigue en uso, ver arriba)
y `data/productos/**/*.json` quedaron sin ningún importador real fuera de comentarios,
pero no se borraron en este pase — son los JSONs originales de los que se sembró
smpcw-api (ver `smpcw-api/CLAUDE.md` P2), y no había instrucción explícita de eliminarlos.

**Verificación manual (ambos servidores reales, `npm run dev`):**
1. `tsc --noEmit` limpio ✅
2. `/productos` → 4 categorías desde la API ✅
3. `/productos/impresoras` → 6 productos desde la API ✅
4. `/productos/impresoras/zt600` → carga completo; su `imagenPrincipal` real
   (`/IMG/03_Printers/ZT610/ZT610-1.png`) sí existe en disco y se sirve optimizada vía
   `/_next/image` (200) — el brief original asumía que zt600 tenía `imagenPrincipal: null`,
   pero eso corresponde a `fx7500`, no a `zt600` (confirmado contra la API real) ✅
5. `POST /api/leads` (vía el proxy `/api/leads` de smpcw-web) → lead creado y visible en
   `GET /api/leads` de smpcw-api con token de admin ✅
6. `/blog` vacío → "Próximamente, estamos preparando contenido para ti." ✅
7. Artículo de prueba creado y publicado vía API → aparece en `/blog` y
   `/blog/articulo-de-prueba-p9` renderiza `contentHtml` completo (h2, strong, link) con
   los estilos de `.blog-content` → eliminado al terminar ✅
8. Cambiar `telefono_ventas` en settings vía API → el nuevo valor aparece en el Footer
   del home tras una recarga fría del caché de datos (revalidate) → revertido al valor
   original al terminar ✅
9. Nota de caché en desarrollo: Turbopack persiste el fetch/data cache en
   `.next/cache` **entre reinicios** del proceso `next dev` (no solo en memoria) — para
   forzar una relectura fresca de smpcw-api durante pruebas locales hace falta borrar
   `.next/` además de reiniciar el proceso, no solo reiniciar.

**Sin limpiar:** un lead de prueba (`"Prueba P9"`) quedó en la tabla `Lead` de
smpcw-api — no existe endpoint `DELETE /api/leads/:id` en la API (solo
`PATCH /:id/status`), así que no se pudo borrar por API; requiere borrado manual en DB
si se quiere quitar.

---

## P10 — Botón flotante de WhatsApp + popup discreto de blog ✅

**Botón de WhatsApp:**
- `components/WhatsAppButton.tsx` (client) — círculo fijo `bottom:24 / right:24`, `z-50`,
  56px, `#25D366`, ícono oficial de WhatsApp en SVG inline (no `lucide-react`, que no
  tiene ese ícono). Tooltip "Escríbenos por WhatsApp" a la izquierda vía estado
  `hovered` en React (no CSS `:hover` puro, porque el tooltip necesita animarse con
  `opacity`/`transform`). No renderiza nada (`return null`) si `numero` viene vacío.
- `components/WhatsAppButtonServer.tsx` (server) — llama `getSettings()` y pasa
  `settings.contacto?.whatsapp?.value`. La key `whatsapp` ya existía en el seed de
  smpcw-api (grupo `contacto`), sin necesidad de agregar nada a la API.
- El número en settings se guarda sin lada país (`5517834605`, 10 dígitos). El link
  `wa.me` arma el número igual que ya hacía `Footer.tsx` con `tel:`: se le antepone `52`
  y se limpia con `.replace(/\D/g, "")` — `https://wa.me/52{numero}?text=...`.
- Se agregó `<WhatsAppButtonServer />` al final del `<body>` en `app/layout.tsx`, junto
  a `<BlogPopupServer />` — layout.tsx es el único punto de render de ambos, ya que
  `Navbar`/`Footer` sí se importan por página pero estos dos no dependen de eso.

**Popup de blog:**
- `components/BlogPopup.tsx` (client) — aparece 7s después de montar, solo si
  `localStorage.smpcw_blog_popup_seen` no existe; al cerrar (X o click en "Leer
  artículo →" / "+N artículos más") lo escribe. Oculto en `/blog` y `/blog/*` via
  `usePathname()`. Animación de entrada con transición CSS (`opacity`+`translateY`) en
  vez de Framer Motion, disparada un frame después de montar (`requestAnimationFrame`)
  para que el navegador no colapse el estado inicial con el final.
- `components/BlogPopupServer.tsx` (server) — llama `getBlogPosts()`, pasa los primeros
  3; si no hay artículos no renderiza `BlogPopup` (evita el timer/localStorage sin
  necesidad).

**Colisión de UI resuelta:** el botón "volver arriba" de `Footer.tsx` ya vivía fijo en
`bottom:24 / right:24` (`bottom-6 right-6`, 44px) — exactamente la misma esquina que el
nuevo botón de WhatsApp (56px). Como WhatsApp está siempre visible (si hay número
configurado) y "volver arriba" solo aparece tras scrollear 400px, se hubieran superpuesto.
Se reposicionó "volver arriba" a `bottom:92px` (24 + 56 + 12px de aire), manteniendo
`right:24`, y se bajó su z-index a 40 (WhatsApp en 50) para que quede debajo en caso de
animación simultánea.

**Verificación manual** (`smpcw-web` puerto 3000, `smpcw-api` puerto 3002, vía
Chrome real):
1. `tsc --noEmit` limpio ✅
2. Home → botón verde de WhatsApp visible en `bottom-right` ✅
3. Hover → tooltip "Escríbenos por WhatsApp" visible ✅
4. `href` del botón inspeccionado en runtime:
   `https://wa.me/525517834605?text=Hola%2C%20me%20interesa%20conocer%20m%C3%A1s...` ✅
   (número real de settings: `5517834605`, con `52` antepuesto)
5. A los 7s aparece el popup con el artículo ya existente `"Prueba 1"` (dejado de una
   sesión anterior, no se creó ni se borró ninguno para esta prueba) ✅
6. Cerrar (X) → recargar → no vuelve a aparecer (`localStorage` persistido) ✅
7. `localStorage.removeItem("smpcw_blog_popup_seen")` (simula incógnito) en `/blog` →
   tras 7s el popup **no** aparece (ruta excluida) ✅
8. Scroll >400px en home → botón "volver arriba" aparece apilado arriba del de
   WhatsApp, sin solaparse ✅
