// data/soluciones.ts
// Fuente de verdad para las páginas de soluciones por industria.
// Usado por app/soluciones/[industria]/page.tsx

export const soluciones = {
  manufactura: {
    meta: {
      title: "Soluciones para Manufactura | Servicios Main PC",
      description:
        "Trazabilidad de componentes, control de calidad e inspección automatizada con tecnología Zebra para plantas de manufactura en México.",
    },
    hero: {
      eyebrow: "MANUFACTURA",
      titulo: "MANUFACTURA E INSPECCIÓN",
      subtitulo:
        "Desde la línea de producción hasta el embarque: soluciones Zebra para visibilidad total de tu operación.",
      imagen:
        "/IMG/09_Industries/manufacturing/manufacturing-photography-application-fxr90-rfid-antenna-discs.jpg",
    },
    intro:
      "En entornos de manufactura, cada segundo y cada componente cuentan. Integramos hardware Zebra con software de gestión para darte visibilidad en tiempo real sobre tu línea de producción, reducir errores y garantizar trazabilidad completa — desde la materia prima hasta el producto terminado.",
    retos: [
      {
        icono: "AlertTriangle",
        titulo: "Errores de etiquetado",
        descripcion:
          "Los errores manuales en línea generan retrabajo, recalls y pérdidas. La automatización del etiquetado elimina el error humano en el punto de origen.",
      },
      {
        icono: "Search",
        titulo: "Trazabilidad limitada",
        descripcion:
          "Sin visibilidad de componentes y WIP en tiempo real, es imposible reaccionar rápido ante desviaciones de calidad o cuellos de botella.",
      },
      {
        icono: "Clock",
        titulo: "Tiempos de ciclo elevados",
        descripcion:
          "Procesos de identificación y verificación lentos frenan el throughput y dificultan cumplir con los tiempos de entrega comprometidos.",
      },
    ],
    soluciones: [
      {
        area: "Etiquetado en línea",
        descripcion:
          "Impresoras industriales Zebra integradas directamente en la línea de producción para etiquetado automático de componentes, subconjuntos y producto terminado.",
        productos: ["/productos/impresoras/zt400", "/productos/impresoras/zt600"],
        icono: "Printer",
      },
      {
        area: "Trazabilidad RFID",
        descripcion:
          "Lectores RFID fijos y móviles que capturan el movimiento de cada componente sin intervención manual, generando un registro completo del proceso productivo.",
        productos: ["/productos/rfid/atr7000", "/productos/rfid/tc22r"],
        icono: "Radio",
      },
      {
        area: "Inspección y verificación",
        descripcion:
          "Terminales móviles resistentes para verificación de calidad en línea, con lectura de códigos de barras y RFID para confirmar ensambles y cantidades.",
        productos: ["/productos/handhelds/tc701", "/productos/rfid/rfd40"],
        icono: "CheckSquare",
      },
      {
        area: "Control de embarque",
        descripcion:
          "Soluciones integradas para verificación y etiquetado de producto terminado en el área de embarque, asegurando que lo que sale es exactamente lo comprometido.",
        productos: ["/productos/impresoras/zt400", "/productos/handhelds/tc501"],
        icono: "Package",
      },
    ],
    resultados: [
      { valor: "↓40%", descripcion: "Reducción de errores de etiquetado" },
      { valor: "100%", descripcion: "Trazabilidad de componentes en tiempo real" },
      { valor: "↑25%", descripcion: "Aumento en velocidad de ciclo productivo" },
    ],
    cta: {
      titulo: "¿LISTO PARA OPTIMIZAR TU PLANTA?",
      subtitulo:
        "Nuestro equipo analiza tu operación y diseña la solución completa: hardware, software e integración. Sin compromisos.",
    },
    mediaGallery: {
      videos: [
        {
          src: "/IMG/09_Industries/manufacturing/the-connected-factory-video-highres-es-es.mp4",
          poster:
            "/IMG/09_Industries/manufacturing/rfd90-photography-website-blog-long-range-tc26-manufacturing-plant-floor-part-rfid-1280x720.jpg",
          titulo: "La Fábrica Conectada",
        },
        {
          src: "/IMG/09_Industries/manufacturing/manufacturing-video-actionable-visibility-en-us.mp4",
          poster:
            "/IMG/09_Industries/manufacturing/high-speed-pcb-inspection-zebra-cv70-photography-lifestyle.jpg",
          titulo: "Visibilidad Accionable",
        },
        {
          src: "/IMG/09_Industries/manufacturing/manufacturing-video-augmented-workforce-web-cc-en-us.mp4",
          poster:
            "/IMG/09_Industries/manufacturing/manufacturing-photography-lifestyle-zt610mlp-electronics-microlabel-automation.jpg",
          titulo: "Workforce Aumentado",
        },
        {
          src: "/IMG/09_Industries/manufacturing/mc9400-manufacturing-video-highres-en-us.mp4",
          poster:
            "/IMG/09_Industries/manufacturing/manufacturing-photography-application-fxr90-rfid-antenna-discs.jpg",
          titulo: "MC9400 en Manufactura",
        },
      ],
      imagenes: [
        {
          src: "/IMG/09_Industries/manufacturing/high-speed-pcb-inspection-zebra-cv70-photography-lifestyle.jpg",
          alt: "Inspección PCB de alta velocidad con Zebra CV70",
        },
        {
          src: "/IMG/09_Industries/manufacturing/manufacturing-photography-lifestyle-zt610mlp-electronics-microlabel-automation.jpg",
          alt: "Automatización de microetiquetado en electrónica",
        },
        {
          src: "/IMG/09_Industries/manufacturing/manufacturing-photography-application-fxr90-rfid-antenna-discs.jpg",
          alt: "Antenas RFID FXR90 en aplicación industrial",
        },
        {
          src: "/IMG/09_Industries/manufacturing/rfd90-photography-website-blog-long-range-tc26-manufacturing-plant-floor-part-rfid-1280x720.jpg",
          alt: "RFD90 en planta de manufactura",
        },
        {
          src: "/IMG/09_Industries/manufacturing/manufacturing-photography-application-ds4678xd-ds4678dpe-presentation-electronic-componets.jpg",
          alt: "DS4678 en presentación de componentes electrónicos",
        },
      ],
    },
  },

  almacen: {
    meta: {
      title: "Soluciones para Almacén y Logística | Servicios Main PC",
      description:
        "Control de inventario, trazabilidad de pallets y picking optimizado con tecnología Zebra para almacenes y centros de distribución en México.",
    },
    hero: {
      eyebrow: "ALMACÉN Y LOGÍSTICA",
      titulo: "ALMACÉN Y LOGÍSTICA",
      subtitulo:
        "Inventario preciso, picking ágil y visibilidad total de tu centro de distribución con tecnología Zebra.",
      imagen:
        "/IMG/09_Industries/warehouse/machine-vision-scan-tunnel-photography-website-animated-video-screenshot-16x9.jpg",
    },
    intro:
      "Un almacén eficiente es la base de una cadena de suministro confiable. Combinamos terminales móviles, lectores RFID e impresoras industriales Zebra con software de gestión para darte control total sobre entradas, salidas, ubicaciones y flujos — en tiempo real.",
    retos: [
      {
        icono: "Package",
        titulo: "Inventario inexacto",
        descripcion:
          "Los conteos manuales son lentos, costosos y propensos a errores. Las diferencias de inventario generan quiebres de stock, excesos y pérdidas no detectadas.",
      },
      {
        icono: "Zap",
        titulo: "Picking ineficiente",
        descripcion:
          "Sin guía digital, los operadores recorren distancias innecesarias y cometen errores de surtido que se detectan hasta que el cliente reclama.",
      },
      {
        icono: "Eye",
        titulo: "Falta de visibilidad",
        descripcion:
          "Sin rastreo en tiempo real de pallets y mercancía, es imposible saber dónde está cada pieza ni anticipar retrasos en la operación.",
      },
    ],
    soluciones: [
      {
        area: "Recepción y put-away",
        descripcion:
          "Terminales móviles para captura ágil de recepciones, verificación de cantidades y asignación automática de ubicaciones en el WMS.",
        productos: ["/productos/handhelds/tc701", "/productos/handhelds/tc501"],
        icono: "Download",
      },
      {
        area: "Control de inventario RFID",
        descripcion:
          "Lectores RFID fijos en puertas y zonas clave para captura automática de movimientos, eliminando conteos manuales y dando visibilidad en tiempo real.",
        productos: ["/productos/rfid/atr7000", "/productos/rfid/fx7500"],
        icono: "Radio",
      },
      {
        area: "Picking y surtido",
        descripcion:
          "Terminales con scan-to-confirm y voice picking para guiar al operador ruta por ruta, reduciendo errores y maximizando unidades por hora.",
        productos: ["/productos/handhelds/tc701", "/productos/handhelds/mc3300x"],
        icono: "ShoppingCart",
      },
      {
        area: "Etiquetado y embarque",
        descripcion:
          "Impresión de etiquetas de envío en el momento del embarque, con verificación de contenido y generación automática de documentación.",
        productos: ["/productos/impresoras/zt600", "/productos/impresoras/zt400"],
        icono: "Truck",
      },
    ],
    resultados: [
      { valor: "↑30%", descripcion: "Precisión de inventario" },
      { valor: "↑40%", descripcion: "Velocidad de picking por operador" },
      { valor: "↓60%", descripcion: "Tiempo de conteo cíclico" },
    ],
    cta: {
      titulo: "¿LISTO PARA MODERNIZAR TU ALMACÉN?",
      subtitulo:
        "Diseñamos la solución completa para tu operación: desde los lectores en el muelle hasta el dashboard de control. Hardware, software e integración.",
    },
    mediaGallery: {
      videos: [
        {
          src: "/IMG/09_Industries/warehouse/warehouse-animation-video-packing-bench-es-es.mp4",
          poster:
            "/IMG/09_Industries/warehouse/tc701-gun-photography-website-warehouse-cross-docking-pallet-1x1.jpg",
          titulo: "Operaciones de Almacén",
        },
        {
          src: "/IMG/09_Industries/warehouse/rfid-portfolio-video-animation-es-es.mp4",
          poster:
            "/IMG/09_Industries/warehouse/atr7000-between-two-dock-doors-photography-website-4x3-3600.jpg",
          titulo: "Portafolio RFID",
        },
        {
          src: "/IMG/09_Industries/warehouse/mc9400-warehouse-video-highres-en-us.mp4",
          poster:
            "/IMG/09_Industries/warehouse/atr7000-warehouse-internal-checkpoint-chokepoint-photography-website-4x3-3600.jpg",
          titulo: "MC9400 en Almacén",
        },
      ],
      imagenes: [
        {
          src: "/IMG/09_Industries/warehouse/atr7000-between-two-dock-doors-photography-website-4x3-3600.jpg",
          alt: "ATR7000 entre puertas de muelle",
        },
        {
          src: "/IMG/09_Industries/warehouse/atr7000-warehouse-internal-checkpoint-chokepoint-photography-website-4x3-3600.jpg",
          alt: "Control de puntos de paso en almacén",
        },
        {
          src: "/IMG/09_Industries/warehouse/atr7000-with-returnable-transport-items-photography-website-4x3-3600.jpg",
          alt: "ATR7000 con artículos de transporte retornable",
        },
        {
          src: "/IMG/09_Industries/warehouse/machine-vision-scan-tunnel-photography-website-animated-video-screenshot-16x9.jpg",
          alt: "Túnel de escaneo con visión artificial",
        },
        {
          src: "/IMG/09_Industries/warehouse/tc701-gun-photography-website-warehouse-cross-docking-pallet-1x1.jpg",
          alt: "TC701 en cross-docking de pallets",
        },
        {
          src: "/IMG/09_Industries/warehouse/zebra-nucleus-connector-mobile-app-warehouse-photography-lifestyle.jpg",
          alt: "Zebra Nucleus Connector en almacén",
        },
        {
          src: "/IMG/09_Industries/warehouse/atr7000-rtls-reader-photography-lifestyle-six-zone.jpg",
          alt: "ATR7000 RTLS con seis zonas de lectura",
        },
        {
          src: "/IMG/09_Industries/warehouse/atr7000-rtls-reader-photography-lifestyle-four-zone.jpg",
          alt: "ATR7000 RTLS con cuatro zonas de lectura",
        },
      ],
    },
  },

  retail: {
    meta: {
      title: "Soluciones para Retail | Servicios Main PC",
      description:
        "Punto de venta ágil, inventario preciso y mejor experiencia del cliente con tecnología Zebra para retail moderno en México.",
    },
    hero: {
      eyebrow: "RETAIL",
      titulo: "RETAIL Y PUNTO DE VENTA",
      subtitulo:
        "Menos tiempo en caja, más precisión en inventario y mejor experiencia para tu cliente con tecnología Zebra.",
      imagen:
        "/IMG/09_Industries/retail/retail-photography-website-et401-grocery-taking-picture-shelf-compliance-4x3-3600.jpg",
    },
    intro:
      "El retail moderno exige rapidez en caja, inventario confiable y personal equipado para atender al cliente donde esté. Integramos scanners, terminales móviles e impresoras Zebra con tus sistemas actuales para que cada interacción — desde el almacén hasta el checkout — sea eficiente y sin fricciones.",
    retos: [
      {
        icono: "Users",
        titulo: "Largas filas en caja",
        descripcion:
          "Cada segundo en fila es una oportunidad de abandono. Scanners lentos o que fallan generan experiencias negativas que impactan directamente en ventas.",
      },
      {
        icono: "BarChart2",
        titulo: "Inventario desactualizado",
        descripcion:
          "Las diferencias entre el sistema y el piso generan quiebres de stock invisibles, precios incorrectos y promesas de disponibilidad que no se cumplen.",
      },
      {
        icono: "Star",
        titulo: "Personal sin herramientas",
        descripcion:
          "Sin acceso a información de producto e inventario en tiempo real, el personal no puede asistir al cliente con confianza ni resolver dudas en el momento.",
      },
    ],
    soluciones: [
      {
        area: "Punto de venta ágil",
        descripcion:
          "Scanners de alto rendimiento para checkout rápido y preciso, con lectura omnidireccional que reduce el tiempo por transacción y elimina errores de precio.",
        productos: ["/productos/scanners/sp72", "/productos/scanners/ds9900"],
        icono: "ShoppingBag",
      },
      {
        area: "Gestión de piso de ventas",
        descripcion:
          "Terminales móviles para que el personal consulte inventario, precios y ubicaciones en tiempo real — y atienda al cliente sin tener que ir a una terminal fija.",
        productos: ["/productos/handhelds/tc501", "/productos/handhelds/tc701"],
        icono: "Smartphone",
      },
      {
        area: "Control de inventario RFID",
        descripcion:
          "Conteos de inventario con RFID que toman minutos en lugar de horas, con visibilidad por zona, góndola o categoría para reaccionar antes de que haya quiebre.",
        productos: ["/productos/rfid/tc22r", "/productos/rfid/rfd40"],
        icono: "Radio",
      },
      {
        area: "Etiquetado de precio y producto",
        descripcion:
          "Impresoras de escritorio para etiquetado de precio, promociones y producto en tienda — rápidas, confiables y fáciles de usar para el personal.",
        productos: ["/productos/impresoras/zd421", "/productos/impresoras/zd621"],
        icono: "Tag",
      },
    ],
    resultados: [
      { valor: "↓35%", descripcion: "Tiempo promedio por transacción en caja" },
      { valor: "↑98%", descripcion: "Exactitud de inventario en piso" },
      { valor: "↑20%", descripcion: "Satisfacción del cliente medida en NPS" },
    ],
    cta: {
      titulo: "¿LISTO PARA MODERNIZAR TU TIENDA?",
      subtitulo:
        "Nuestro equipo diseña la solución completa para tu formato de retail: hardware, software e integración con tu POS actual.",
    },
    mediaGallery: {
      videos: [
        {
          src: "/IMG/09_Industries/retail/rfid-video-animation-retail-use-case-subtitles-en-us.mp4",
          poster:
            "/IMG/09_Industries/retail/retail-photography-lifestyle-tc501-rfid-shopping-cart-compliance.jpg",
          titulo: "RFID en Retail",
        },
      ],
      imagenes: [
        {
          src: "/IMG/09_Industries/retail/retail-photography-lifestyle-front-of-house-employee-scans-customers-phone.jpg",
          alt: "Empleado escaneando teléfono del cliente",
        },
        {
          src: "/IMG/09_Industries/retail/retail-photography-lifestyle-tc501-rfid-shopping-cart-compliance.jpg",
          alt: "TC501 RFID en carrito de compras",
        },
        {
          src: "/IMG/09_Industries/retail/retail-photography-website-zec500-td50-tc53-wireless-workstation-connect-assisted-selling-4x3-3600.jpg",
          alt: "Estación de trabajo inalámbrica para venta asistida",
        },
        {
          src: "/IMG/09_Industries/retail/retail-photography-website-et401-grocery-taking-picture-shelf-compliance-4x3-3600.jpg",
          alt: "Control de cumplimiento en góndola",
        },
        {
          src: "/IMG/09_Industries/retail/retail-photography-application-sp72h-grocery-checkout-in-counter-jar-closeup-5x4-3600.jpg",
          alt: "SP72H en checkout de supermercado",
        },
        {
          src: "/IMG/09_Industries/retail/retail-photography-website-sp72v-grocery-self-checkout-on-counter-limes-5x4-3600.jpg",
          alt: "SP72V en self-checkout",
        },
        {
          src: "/IMG/09_Industries/retail/retail-photography-website-zd621-16x9.jpg",
          alt: "Impresora ZD621 en retail",
        },
        {
          src: "/IMG/09_Industries/retail/supplies-photography-website-retail-front-of-store-16x9-3600.jpg",
          alt: "Frente de tienda con suministros Zebra",
        },
      ],
    },
  },
} as const;

export type IndustriaKey = keyof typeof soluciones;