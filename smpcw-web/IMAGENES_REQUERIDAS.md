# Imágenes requeridas — smpcw-web

Auditoría de todas las rutas `/IMG/...` referenciadas en código **vivo** (alcanzable
desde una ruta real de `app/`). Generado revisando `app/**/*.tsx`, `components/**/*.tsx`,
`data/**/*.ts`, `data/**/*.json` y `lib/**/*.ts`.

**Verificación de existencia en disco:** las 51 imágenes y los 8 videos listados abajo
existen en `public/IMG/`. No hay rutas rotas.

## ⚠️ Exclusión deliberada: `data/productos/**/*.json`

Los 19 JSON en `data/productos/` (y `lib/data/catalog/**`, que los importa) contienen
rutas `/IMG/...` en sus campos `imagen_producto` e `imagenes_adicionales`, pero son
**código muerto** confirmado:

- `lib/data/catalog/*.ts` importa esos JSON, pero **nada en `app/` ni `components/`
  importa `lib/data/catalog`** (verificado con grep — cero resultados).
- El propio `CLAUDE.md` del proyecto los marca explícitamente como
  *"legacy, unused by any live route since P9"* — el catálogo real hoy se sirve desde
  `smpcw-api` vía `lib/api/catalog.ts` (`imagenPrincipal` dinámico, servido desde
  `/uploads/...`, no desde estos JSON).

Por instrucción explícita de excluir código muerto, esas rutas **no** están en el
listado ni en los totales.

---

## Listado por archivo

### `components/Hero.tsx` — carrusel del home (slide 0 con `priority`)
**Crítica** — primer contenido visible en el sitio.

| Ruta | Línea |
|---|---|
| `/IMG/03_Printers/ZT610/ZT610.png` | 13 |
| `/IMG/01_RFID/TC22R.png` | 22 |
| `/IMG/01_RFID/RFID.png` | 31 |
| `/IMG/02_Handhelds/tc701-photography-product-render-beauty-camera-ports.png` | 40 |
| `/IMG/05_Scanners/DS3600XR/DS36.png` | 49 |

### `components/ProductPortfolio.tsx` — sección "productos" del home
**Crítica**

| Ruta | Línea |
|---|---|
| `/IMG/03_Printers/ats-portfolio-group-photography-product-en-us.png` | 13 |
| `/IMG/01_RFID/FXR90.png` | 23 |
| `/IMG/02_Handhelds/handhelds.png` | 33 |
| `/IMG/05_Scanners/DS3600XR/DS3600XR.png` | 43 |

### `components/IndustrySolutions.tsx` — sección "industrias" del home
**Crítica**

| Ruta | Línea |
|---|---|
| `/IMG/09_Industries/manufacturing/rfd90-photography-website-blog-long-range-tc26-manufacturing-plant-floor-part-rfid-1280x720.jpg` | 15 |
| `/IMG/09_Industries/warehouse/tc701-gun-photography-website-warehouse-cross-docking-pallet-1x1.jpg` | 28 |
| `/IMG/09_Industries/retail/retail-photography-lifestyle-tc501-rfid-shopping-cart-compliance.jpg` | 41 |

### `components/Consumables.tsx` — sección "consumibles" del home
**Crítica**

| Ruta | Línea |
|---|---|
| `/IMG/consumibles/etiquetas.jpg` | 29 |
| `/IMG/consumibles/TT.jpg` | 40 |
| `/IMG/consumibles/etiquetas_RFID.png` | 50 |
| `/IMG/consumibles/Ribbon_Cera.jpg` | 60 |
| `/IMG/consumibles/3400waxresin-ribbon-portfolio-groupshot2-supplies-photography-product.jpg` | 71 |
| `/IMG/consumibles/wax-ribbon-group-image-emea-supplies-photography-product.jpg` | 81 |
| `/IMG/consumibles/papel_termico.jpg` | 91 |
| `/IMG/consumibles/Mantenimiento.png` | 101 |

### `components/AboutUs.tsx` — sección "nosotros" del home
**Crítica**

| Ruta | Línea |
|---|---|
| `/IMG/09_Industries/warehouse/atr7000-vehicle-passthrough-photography-lifestyle.jpg` | 136 |

### `components/ClientPortal.tsx` — sección "portal de clientes" del home
**Crítica**

| Ruta | Línea |
|---|---|
| `/IMG/portal/dashboard.png` | 122 |
| `/IMG/portal/detalle_impresora.png` | 161 |

### `components/Footer.tsx` — en todas las páginas
**Crítica**

| Ruta | Línea |
|---|---|
| `/IMG/LOGO/logo_smp.png` | 48 |
| `/IMG/LOGO/register_reseller.png` | 103 |

### `components/Navbar.tsx` — en todas las páginas
**Crítica**

| Ruta | Línea |
|---|---|
| `/IMG/LOGO/logo_smp.png` (duplicado de Footer) | 273 |

### `components/LogoMarquee.tsx` — barra de logos de clientes
Usado por `AboutUs.tsx` (home) y `NosotrosContent.tsx` (`/nosotros`).
**Secundaria** — franja decorativa de confianza, no contenido principal.

| Ruta | Línea |
|---|---|
| `/IMG/empresas/VIBRACOUSTIC.webp` | 11 |
| `/IMG/empresas/Revlon-Logo.png` | 12 |
| `/IMG/empresas/lg-amsa-3x.png` | 13 |
| `/IMG/empresas/Smurfit_Westrock_logo.webp` | 14 |

### `components/NosotrosContent.tsx` — página `/nosotros`
**Crítica** (dentro de su propia página)

| Ruta | Línea |
|---|---|
| `/IMG/LOGO/logo_smp.png` (duplicado de Footer/Navbar) | 224 |

### `components/PolizaContent.tsx` — página `/poliza-de-servicio`
**Crítica** (dentro de su propia página)

| Ruta | Línea |
|---|---|
| `/IMG/portal/dashboard.png` (duplicado de ClientPortal) | 533 |
| `/IMG/portal/detalle_impresora.png` (duplicado de ClientPortal) | 546 |

### `app/productos/[category]/page.tsx` — hero de cada categoría (`/productos/:category`)
**Crítica**

| Ruta | Línea |
|---|---|
| `/IMG/03_Printers/manufacturing-photography-website-ZT610-harsh-environment-3x2-3600.jpg` | 18 (y fallback dup en 108) |
| `/IMG/02_Handhelds/brand-photography-lifestyle-employee-scanning-box-handheld-mobile-computer-tablet-16x9-3600x2025.png` | 27 |
| `/IMG/01_RFID/automotive-manufacturing-photography-web-returnable-container-tracking-scene-03-16x9.png` | 36 |
| `/IMG/05_Scanners/ds3600-app-manufacturing-ultra-rugged-scanner-5x4-3600.jpg` | 44 |

### `data/soluciones.ts` — páginas `/soluciones/manufactura`, `/soluciones/almacen`, `/soluciones/retail`
**Crítica** — hero e imágenes de galería son el contenido principal de estas 3 páginas.

**Manufactura:**

| Ruta | Línea(s) | Uso |
|---|---|---|
| `/IMG/09_Industries/manufacturing/manufacturing-photography-application-fxr90-rfid-antenna-discs.jpg` | 18, 105, 119 | hero + poster video + galería |
| `/IMG/09_Industries/manufacturing/rfd90-photography-website-blog-long-range-tc26-manufacturing-plant-floor-part-rfid-1280x720.jpg` | 87, 123 | poster video + galería (dup con IndustrySolutions) |
| `/IMG/09_Industries/manufacturing/high-speed-pcb-inspection-zebra-cv70-photography-lifestyle.jpg` | 93, 111 | poster video + galería |
| `/IMG/09_Industries/manufacturing/manufacturing-photography-lifestyle-zt610mlp-electronics-microlabel-automation.jpg` | 99, 115 | poster video + galería |
| `/IMG/09_Industries/manufacturing/manufacturing-photography-application-ds4678xd-ds4678dpe-presentation-electronic-componets.jpg` | 127 | galería |

**Almacén:**

| Ruta | Línea(s) | Uso |
|---|---|---|
| `/IMG/09_Industries/warehouse/machine-vision-scan-tunnel-photography-website-animated-video-screenshot-16x9.jpg` | 146, 245 | hero + galería |
| `/IMG/09_Industries/warehouse/tc701-gun-photography-website-warehouse-cross-docking-pallet-1x1.jpg` | 215, 249 | poster video + galería (dup con IndustrySolutions) |
| `/IMG/09_Industries/warehouse/atr7000-between-two-dock-doors-photography-website-4x3-3600.jpg` | 221, 233 | poster video + galería |
| `/IMG/09_Industries/warehouse/atr7000-warehouse-internal-checkpoint-chokepoint-photography-website-4x3-3600.jpg` | 227, 237 | poster video + galería |
| `/IMG/09_Industries/warehouse/atr7000-with-returnable-transport-items-photography-website-4x3-3600.jpg` | 241 | galería |
| `/IMG/09_Industries/warehouse/zebra-nucleus-connector-mobile-app-warehouse-photography-lifestyle.jpg` | 253 | galería |
| `/IMG/09_Industries/warehouse/atr7000-rtls-reader-photography-lifestyle-six-zone.jpg` | 257 | galería |
| `/IMG/09_Industries/warehouse/atr7000-rtls-reader-photography-lifestyle-four-zone.jpg` | 261 | galería |

**Retail:**

| Ruta | Línea(s) | Uso |
|---|---|---|
| `/IMG/09_Industries/retail/retail-photography-website-et401-grocery-taking-picture-shelf-compliance-4x3-3600.jpg` | 280, 367 | hero + galería |
| `/IMG/09_Industries/retail/retail-photography-lifestyle-tc501-rfid-shopping-cart-compliance.jpg` | 349, 359 | poster video + galería (dup con IndustrySolutions) |
| `/IMG/09_Industries/retail/retail-photography-lifestyle-front-of-house-employee-scans-customers-phone.jpg` | 355 | galería |
| `/IMG/09_Industries/retail/retail-photography-website-zec500-td50-tc53-wireless-workstation-connect-assisted-selling-4x3-3600.jpg` | 363 | galería |
| `/IMG/09_Industries/retail/retail-photography-application-sp72h-grocery-checkout-in-counter-jar-closeup-5x4-3600.jpg` | 371 | galería |
| `/IMG/09_Industries/retail/retail-photography-website-sp72v-grocery-self-checkout-on-counter-limes-5x4-3600.jpg` | 375 | galería |
| `/IMG/09_Industries/retail/retail-photography-website-zd621-16x9.jpg` | 379 | galería |
| `/IMG/09_Industries/retail/supplies-photography-website-retail-front-of-store-16x9-3600.jpg` | 383 | galería |

### `lib/utils/images.ts`
No referencia una imagen concreta — solo valida el **prefijo** `/IMG/` (junto con
`/uploads/`) en `resolveProductImage()`, línea 9. No cuenta como imagen individual.

### Videos bajo `/IMG/` (no son imágenes, pero coinciden con el patrón `/IMG/`)
Todos en `data/soluciones.ts`, usados como `src` de `<video>` en las galerías de
soluciones. Se listan aparte porque el pedido fue de imágenes:

| Ruta | Línea |
|---|---|
| `/IMG/09_Industries/manufacturing/the-connected-factory-video-highres-es-es.mp4` | 85 |
| `/IMG/09_Industries/manufacturing/manufacturing-video-actionable-visibility-en-us.mp4` | 91 |
| `/IMG/09_Industries/manufacturing/manufacturing-video-augmented-workforce-web-cc-en-us.mp4` | 97 |
| `/IMG/09_Industries/manufacturing/mc9400-manufacturing-video-highres-en-us.mp4` | 103 |
| `/IMG/09_Industries/warehouse/warehouse-animation-video-packing-bench-es-es.mp4` | 213 |
| `/IMG/09_Industries/warehouse/rfid-portfolio-video-animation-es-es.mp4` | 219 |
| `/IMG/09_Industries/warehouse/mc9400-warehouse-video-highres-en-us.mp4` | 225 |
| `/IMG/09_Industries/retail/rfid-video-animation-retail-use-case-subtitles-en-us.mp4` | 347 |

---

## Resumen por carpeta (imágenes únicas, código vivo)

| Carpeta | Imágenes únicas |
|---|---|
| `/IMG/09_Industries/warehouse/` | 9 |
| `/IMG/09_Industries/retail/` | 8 |
| `/IMG/consumibles/` | 8 |
| `/IMG/09_Industries/manufacturing/` | 5 |
| `/IMG/empresas/` | 4 |
| `/IMG/01_RFID/` | 4 |
| `/IMG/05_Scanners/` | 3 |
| `/IMG/03_Printers/` | 3 |
| `/IMG/02_Handhelds/` | 3 |
| `/IMG/portal/` | 2 |
| `/IMG/LOGO/` | 2 |
| **Total imágenes únicas** | **51** |

Más **8 videos** únicos (todos en `/IMG/09_Industries/`, ver sección de videos arriba).

**Verificación:** las 51 imágenes y los 8 videos existen en `public/IMG/` — no se
encontraron rutas rotas en el código vivo.
