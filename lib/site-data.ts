/**
 * ============================================================
 * DATOS CENTRALES DEL SITIO — AGREMAQ
 * ============================================================
 * Todo el contenido repetido del sitio vive en este archivo.
 *
 * >>> REEMPLAZAR ANTES DE PUBLICAR <<<
 * - Teléfono y WhatsApp reales de la empresa
 * - Correo electrónico real
 * - Dirección / ubicación real de la planta
 * - Horarios de atención
 *
 * Nota sobre imágenes: los ítems sin foto usan `image: null` junto con
 * un campo `icon`, y el sitio muestra un panel gráfico de marca en su
 * lugar. Si más adelante consigue la foto, basta con reemplazar
 * `image: null` por la ruta en /public/images.
 * ============================================================
 */

export const siteConfig = {
  name: "AGREMAQ",
  legalName: "AGREMAQ S.R.L.", // REEMPLAZAR: razón social real
  tagline: "Trituración y agregados para proyectos viales e infraestructura",
  description:
    "Empresa boliviana de trituración, producción de agregados y suministro de materiales pétreos para caminos, plantas de hormigón y proyectos de infraestructura. Servicio de trituración móvil en el lugar de la obra.",
  url: "https://www.agremaq.com", // REEMPLAZAR: dominio real

  // REEMPLAZAR: número de WhatsApp real (formato internacional, sin espacios ni signos)
  whatsappNumber: "59170730441",
  // REEMPLAZAR: teléfono visible en el sitio
  phone: "+591 70730441",
  // REEMPLAZAR: correo real
  email: "agremaqltd@gmail.com",
  // REEMPLAZAR: ubicación real de la planta / oficinas
  location: "Cochabamba, Bolivia",
  address: "Zona industrial — Cochabamba, Bolivia", // REEMPLAZAR: dirección exacta
  hours: "Lunes a viernes: 8:00 – 18:00 · Sábados: 8:00 – 13:00", // REEMPLAZAR si corresponde
};

export const whatsappLink = (message?: string) =>
  `https://wa.me/${siteConfig.whatsappNumber}${
    message ? `?text=${encodeURIComponent(message)}` : ""
  }`;

export const defaultWhatsappMessage =
  "Hola, quisiera solicitar una cotización de materiales o servicios de trituración.";

/* ------------------------------------------------------------
 * Navegación
 * ---------------------------------------------------------- */
export const navLinks = [
  { href: "/", label: "Inicio" },
  { href: "/servicios", label: "Servicios" },
  { href: "/equipos", label: "Equipos" },
  { href: "/materiales", label: "Materiales" },
  { href: "/proyectos", label: "Proyectos" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/contacto", label: "Contacto" },
];

/* ------------------------------------------------------------
 * Estadísticas de confianza (Inicio)
 * ---------------------------------------------------------- */
export const trustStats = [
  {
    icon: "Award",
    value: "+20 años",
    label: "de experiencia en agregados y obras viales",
  },
  {
    icon: "Truck",
    value: "Trituración móvil",
    label: "llevamos la planta al lugar del proyecto",
  },
  {
    icon: "Route",
    value: "Materiales para caminos",
    label: "base, subbase y agregados certificables",
  },
  {
    icon: "PackageCheck",
    value: "Suministro confiable",
    label: "volumen y continuidad para su obra",
  },
];

/* ------------------------------------------------------------
 * Servicios
 * ---------------------------------------------------------- */
export type Service = {
  slug: string;
  icon: string;
  title: string;
  description: string;
  details: string[];
};

export const services: Service[] = [
  {
    slug: "trituracion-movil",
    icon: "Factory",
    title: "Trituración móvil",
    description:
      "Instalamos y operamos equipos de trituración directamente en el lugar del proyecto, reduciendo costos de transporte y asegurando material disponible donde la obra lo necesita.",
    details: [
      "Movilización de planta a frentes de obra y proyectos alejados",
      "Producción en sitio según especificación técnica",
      "Operación y mantenimiento a cargo de nuestro equipo",
    ],
  },
  {
    slug: "produccion-agregados",
    icon: "Mountain",
    title: "Producción de agregados",
    description:
      "Producimos agregados pétreos en distintas granulometrías, con control de calidad constante para hormigones, asfaltos y capas estructurales de caminos.",
    details: [
      "Grava en granulometrías 3/8”, 1/2” y 3/4”",
      "Piedra, arena lavada y polvo de roca",
      "Producción por volumen para proyectos de gran escala",
    ],
  },
  {
    slug: "base-subbase",
    icon: "Layers",
    title: "Materiales para base y subbase",
    description:
      "Suministramos material granular para capas de base y subbase de pavimentos, cumpliendo los requerimientos de compactación y granulometría de obras viales.",
    details: [
      "Material clasificado para estructuras de pavimento",
      "Apto para caminos municipales, departamentales y accesos",
      "Entrega continua según cronograma de obra",
    ],
  },
  {
    slug: "arena-grava",
    icon: "Waves",
    title: "Arena lavada y grava",
    description:
      "Arena lavada libre de impurezas y grava clasificada para hormigones estructurales, prefabricados y obras civiles en general.",
    details: [
      "Lavado con equipo especializado (tornillo lavador y zarandas húmedas)",
      "Material limpio para hormigón de calidad",
      "Stock permanente en planta",
    ],
  },
  {
    slug: "trituracion-a-medida",
    icon: "Settings2",
    title: "Trituración a medida para obras viales",
    description:
      "Ajustamos el circuito de trituración y zarandeo para producir la granulometría exacta que exige el diseño de su proyecto vial o industrial.",
    details: [
      "Granulometrías según especificación del proyecto",
      "Ensayos y control de calidad del material producido",
      "Asesoramiento técnico en la selección de agregados",
    ],
  },
  {
    slug: "logistica",
    icon: "Truck",
    title: "Carguío, despacho y coordinación logística",
    description:
      "Coordinamos el carguío y despacho de material con palas cargadoras y camiones, asegurando entregas puntuales y flujo constante hacia la obra.",
    details: [
      "Carguío con palas cargadoras en planta",
      "Coordinación de flota de camiones y volquetas",
      "Programación de entregas según avance de obra",
    ],
  },
];

/* ------------------------------------------------------------
 * Equipos
 * ---------------------------------------------------------- */
export type Equipment = {
  slug: string;
  title: string;
  description: string;
  useCase: string;
  /** Ruta a la imagen en /public. `null` = mostrar panel gráfico con el ícono. */
  image: string | null;
  /** Ícono (lib/icons.ts) usado en el panel gráfico cuando no hay foto. */
  icon?: string;
  alt: string;
};

export const equipment: Equipment[] = [
  {
    slug: "planta-trituracion",
    title: "Planta de trituración",
    description:
      "Circuito completo de trituración primaria y secundaria con cintas transportadoras, capaz de procesar grandes volúmenes de material pétreo de forma continua.",
    useCase:
      "Producción de agregados por volumen para caminos, hormigones y obras de infraestructura.",
    image: "/images/crushing-plant.jpeg",
    alt: "Planta de trituración de AGREMAQ con cintas transportadoras y acopio de agregados",
  },
  {
    slug: "trituradora-cono",
    title: "Trituradora de cono",
    description:
      "Trituradora secundaria de cono para reducir el material a granulometrías finas y uniformes, con forma cúbica adecuada para hormigones y asfaltos.",
    useCase:
      "Producción de grava 3/8”, 1/2” y 3/4” con granulometría controlada.",
    image: "/images/screen-and-cone.jpeg",
    alt: "Trituradora de cono y zaranda vibratoria en la planta de AGREMAQ",
  },
  {
    slug: "zarandas",
    title: "Zarandas",
    description:
      "Zarandas vibratorias de varios pisos que clasifican el material triturado en las distintas granulometrías que requiere cada proyecto.",
    useCase:
      "Clasificación precisa de agregados para cumplir especificaciones técnicas.",
    image: "/images/vibrating-screen.jpeg",
    alt: "Zaranda vibratoria de clasificación de agregados de AGREMAQ",
  },
  {
    slug: "excavadoras",
    title: "Excavadoras",
    description:
      "Excavadoras para la extracción y manejo de material en bancos de préstamo, ríos y frentes de trabajo, alimentando el circuito de trituración.",
    useCase:
      "Extracción de material y apoyo en movimientos de tierra dentro del proyecto.",
    image: null,
    icon: "Shovel",
    alt: "Excavadora trabajando en extracción de material pétreo",
  },
  {
    slug: "palas-cargadoras",
    title: "Palas cargadoras",
    description:
      "Palas cargadoras frontales para la alimentación de la planta, el manejo de acopios y el carguío de camiones en el despacho de material.",
    useCase:
      "Alimentación de trituradoras y carguío rápido de volquetas y camiones.",
    image: "/images/feeding-crusher.jpeg",
    alt: "Pala cargadora alimentando la trituradora primaria en la planta de AGREMAQ",
  },
  {
    slug: "camiones",
    title: "Camiones",
    description:
      "Camiones y volquetas para el transporte de agregados desde la planta hasta la obra, con coordinación logística para entregas continuas.",
    useCase:
      "Despacho y entrega de material en obra según cronograma del cliente.",
    image: null,
    icon: "Truck",
    alt: "Camión volqueta transportando agregados hacia la obra",
  },
  {
    slug: "equipo-lavado",
    title: "Equipo de lavado",
    description:
      "Tornillo lavador y zarandas húmedas que eliminan finos e impurezas, produciendo arena lavada y agregados limpios aptos para hormigón estructural.",
    useCase:
      "Producción de arena lavada y agregados limpios para plantas de hormigón.",
    image: "/images/screw-washer.jpeg",
    alt: "Tornillo lavador de arena en la planta de AGREMAQ",
  },
];

/* ------------------------------------------------------------
 * Materiales
 * ---------------------------------------------------------- */
export type Material = {
  slug: string;
  title: string;
  description: string;
  uses: string[];
  /** Ícono (lib/icons.ts) que representa el material en la tarjeta. */
  icon: string;
  /** Granulometría destacada que se muestra como distintivo, p. ej. “3/8””. */
  spec?: string;
};

export const materials: Material[] = [
  {
    slug: "grava-38",
    title: "Grava 3/8”",
    description:
      "Agregado fino triturado de 3/8 de pulgada, de forma cúbica y granulometría uniforme.",
    uses: [
      "Hormigones finos y prefabricados",
      "Carpetas asfálticas y tratamientos superficiales",
      "Losetas, pavimentos y contrapisos",
    ],
    icon: "Mountain",
    spec: "3/8”",
  },
  {
    slug: "grava-12",
    title: "Grava 1/2”",
    description:
      "Agregado intermedio de 1/2 pulgada, muy utilizado en hormigones estructurales y mezclas asfálticas.",
    uses: [
      "Hormigón estructural",
      "Mezclas asfálticas en caliente",
      "Elementos prefabricados de hormigón",
    ],
    icon: "Mountain",
    spec: "1/2”",
  },
  {
    slug: "grava-34",
    title: "Grava 3/4”",
    description:
      "Agregado grueso de 3/4 de pulgada, el más demandado para hormigones de obra civil e infraestructura.",
    uses: [
      "Hormigón para fundaciones, columnas y losas",
      "Plantas de hormigón premezclado",
      "Obras viales y drenajes",
    ],
    icon: "Mountain",
    spec: "3/4”",
  },
  {
    slug: "grava-1-12",
    title: "Grava 1 1/2”",
    description:
      "Agregado triturado de 1 1/2 pulgada para usos estructurales y de drenaje que requieren mayor tamaño de material.",
    uses: [
      "Hormigón ciclópeo y masivo",
      "Drenajes, gaviones y filtros",
      "Estabilización de plataformas y accesos",
    ],
    icon: "Mountain",
    spec: "1 1/2”",
  },
  {
    slug: "arena-lavada",
    title: "Arena lavada",
    description:
      "Arena procesada con equipo de lavado, libre de arcillas e impurezas, ideal para hormigones y morteros de calidad.",
    uses: [
      "Hormigón estructural y premezclado",
      "Morteros, revoques y mampostería",
      "Prefabricados de hormigón",
    ],
    icon: "Waves",
  },
  {
    slug: "base-subbase",
    title: "Base y subbase",
    description:
      "Material granular clasificado para capas estructurales de pavimento, con granulometría controlada para lograr la compactación exigida.",
    uses: [
      "Capas de base y subbase de caminos y avenidas",
      "Plataformas industriales y playas de acopio",
      "Accesos, patios de maniobra y caminos rurales",
    ],
    icon: "Layers",
  },
  {
    slug: "polvo-roca",
    title: "Polvo de roca",
    description:
      "Material fino resultante de la trituración, útil como relleno mineral y para acabados de superficies compactadas.",
    uses: [
      "Relleno mineral (filler) para mezclas",
      "Cama de asiento para adoquines y tuberías",
      "Acabado de superficies y canchas compactadas",
    ],
    icon: "Grip",
  },
];

/* ------------------------------------------------------------
 * Proyectos / aplicaciones
 * ---------------------------------------------------------- */
export type Project = {
  slug: string;
  title: string;
  category: string;
  description: string;
  scope: string[];
  /** Ruta a la imagen en /public. `null` = mostrar panel gráfico con el ícono. */
  image: string | null;
  /** Ícono (lib/icons.ts) usado en el panel gráfico cuando no hay foto. */
  icon?: string;
  alt: string;
};

export const projects: Project[] = [
  {
    slug: "material-caminos",
    title: "Suministro de material para caminos",
    category: "Obras viales",
    description:
      "Provisión continua de base, subbase y agregados para la construcción y mejoramiento de caminos, coordinando la producción con el avance de los frentes de obra.",
    scope: [
      "Producción de base y subbase según especificación",
      "Entregas programadas por tramos",
      "Control de granulometría durante todo el suministro",
    ],
    image: "/images/crushing-plant-cone-view.jpeg",
    alt: "Planta de trituración y acopio de agregados para obras viales",
  },
  {
    slug: "agregados-hormigon",
    title: "Agregados para plantas de hormigón",
    category: "Hormigón",
    description:
      "Suministro sostenido de grava clasificada y arena lavada para plantas de hormigón premezclado, garantizando limpieza y granulometría constante en cada entrega.",
    scope: [
      "Grava 3/8”, 1/2” y 3/4” de forma cúbica",
      "Arena lavada libre de impurezas",
      "Flujo de entregas coordinado con la producción de la planta",
    ],
    image: "/images/batching-plant.jpeg",
    alt: "Planta dosificadora de hormigón abastecida con agregados de AGREMAQ",
  },
  {
    slug: "trituracion-proyectos-alejados",
    title: "Trituración móvil para proyectos alejados",
    category: "Trituración móvil",
    description:
      "Movilización de equipos de trituración y zarandeo a proyectos fuera de la ciudad, produciendo el material en el propio sitio de la obra y eliminando largos acarreos.",
    scope: [
      "Traslado e instalación de planta en el sitio",
      "Producción en sitio con operación propia",
      "Reducción significativa de costos de transporte",
    ],
    image: "/images/mobile-screen.jpeg",
    alt: "Equipo de zarandeo móvil de AGREMAQ instalado en un proyecto alejado",
  },
  {
    slug: "accesos-industriales",
    title: "Material para accesos industriales y playas de acopio",
    category: "Industria",
    description:
      "Provisión de material granular para la conformación de accesos, plataformas y playas de acopio en plantas industriales y centros logísticos.",
    scope: [
      "Material para plataformas de alta exigencia",
      "Piedra y grava para estabilización de suelos",
      "Asesoramiento en la selección del material adecuado",
    ],
    image: null,
    icon: "Warehouse",
    alt: "Acceso industrial conformado con material granular compactado",
  },
  {
    slug: "obras-municipales",
    title: "Obras municipales e infraestructura vial",
    category: "Sector público",
    description:
      "Suministro de agregados y materiales pétreos para municipios y entidades públicas: pavimentación urbana, enlosetados, drenajes y mejoramiento de vías.",
    scope: [
      "Materiales para pavimento rígido y flexible",
      "Agregados para enlosetados y aceras",
      "Capacidad de respuesta para cronogramas públicos",
    ],
    image: "/images/crushing-setup.jpeg",
    alt: "Circuito de trituración de AGREMAQ produciendo material para obras municipales",
  },
];

/* ------------------------------------------------------------
 * Videos (YouTube)
 * ---------------------------------------------------------- */
export type Video = {
  /** ID del video de YouTube (lo que va después de watch?v=). */
  videoId: string;
  title: string;
  description: string;
  /** Segundo en el que debe comenzar la reproducción. */
  start?: number;
};

/** Video de la planta en operación (se muestra en Nosotros). */
export const plantVideo: Video = {
  videoId: "rqglnT0SOJ4",
  title: "Nuestra planta en operación",
  description:
    "Recorrido por nuestra planta de trituración: alimentación, trituración primaria y secundaria, zarandeo y acopio de agregados.",
};

/** Videos de proyectos (se muestran en Proyectos). */
export const projectVideos: Video[] = [
  {
    videoId: "ynm4LVLn3R8",
    title: "AGREMAQ en proyecto",
    description:
      "Nuestros equipos y material trabajando en proyectos reales: producción, carguío y suministro en obra.",
    start: 4,
  },
  {
    videoId: "jIYkCLxQMMg",
    title: "Proyectos AGREMAQ",
    description:
      "Una muestra de los proyectos donde AGREMAQ ha suministrado agregados y servicios de trituración.",
  },
];

/* ------------------------------------------------------------
 * ¿Por qué elegirnos?
 * ---------------------------------------------------------- */
export const whyChooseUs = [
  {
    icon: "ShieldCheck",
    title: "Confiabilidad comprobada",
    description:
      "Más de 20 años suministrando material a constructoras, municipios y plantas de hormigón, cumpliendo volúmenes y plazos comprometidos.",
  },
  {
    icon: "Gauge",
    title: "Capacidad de producción",
    description:
      "Circuito completo de trituración, zarandeo y lavado que nos permite sostener entregas de gran volumen sin interrumpir su obra.",
  },
  {
    icon: "MapPin",
    title: "Llegamos al proyecto",
    description:
      "Nuestra trituración móvil y logística propia nos permiten atender proyectos alejados, produciendo el material en el propio sitio de la obra.",
  },
  {
    icon: "BadgeCheck",
    title: "Calidad de material",
    description:
      "Granulometrías controladas, arena lavada limpia y material clasificado que cumple las especificaciones técnicas de cada proyecto.",
  },
];

/* ------------------------------------------------------------
 * Opciones del formulario de contacto
 * ---------------------------------------------------------- */
export const serviceOptions = [
  "Trituración móvil",
  "Producción de agregados",
  "Materiales para base y subbase",
  "Arena lavada y grava",
  "Trituración a medida para obras viales",
  "Carguío, despacho y logística",
  "Otro",
];
