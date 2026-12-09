export type Foto = {
  /** Ruta en /public. Si falta, se muestra el marcador de "foto pendiente". */
  src?: string;
  alt?: string;
  /** Etiqueta corta de la foto (se usa en los marcadores y en aria-label). */
  label: string;
  /** Color del marcador mientras no hay foto. */
  bg: string;
  objectPosition?: string;
  /** Encuadre extra para fotos que lo necesitan (viene del diseño). */
  zoom?: { escala: number; origen: string };
};

export type Habitacion = {
  slug: string;
  nombre: string;
  precio: number;
  /** Antetítulo del detalle. */
  ideal: string;
  /** Frase corta para la tarjeta del inicio. */
  chip: string;
  max: number;
  maxLabel: string;
  capacidad: string;
  camas: string;
  /** Capacidad tal como se lee en la tarjeta del inicio. */
  capacidadCorta: string;
  vista: string;
  tamano: string;
  descripcion: string;
  desayuno: string;
  bg: string;
  fotos: Foto[];
};

const SOMBRAS = ["#e3d9cb", "#dce6e7", "#e8dccb", "#d9e2d9", "#e5ddd3", "#d6dcda"];

const COCHERA: Foto = {
  src: "/fotos/fachada.jpg",
  alt: "Portones de la cochera interna en la fachada del hotel",
  label: "cochera",
  bg: SOMBRAS[5],
  objectPosition: "50% 92%",
};

const D2_ZOOM = { escala: 1.14, origen: "42% 42%" };

export const HABITACIONES: Habitacion[] = [
  {
    slug: "individual",
    nombre: "Individual",
    precio: 87,
    ideal: "IDEAL PARA VIAJES DE TRABAJO",
    chip: "Ideal para viajes de trabajo",
    max: 1,
    maxLabel: "persona",
    capacidad: "1 persona",
    camas: "1 cama de [X] plazas",
    capacidadCorta: "1 persona · cama de [X] plazas · escritorio",
    vista: "[Interior / calle]",
    tamano: "[XX] m²",
    descripcion:
      "Todo lo que necesitas para un viaje de trabajo: cama cómoda, escritorio y wifi estable. Llegas, trabajas y descansas.",
    desayuno: "Desayuno para 1 persona incluido",
    bg: "#d6ccbe",
    fotos: [
      {
        src: "/fotos/individual.jpg",
        alt: "Habitación individual con cabecero tapizado, sillón y cortinas",
        label: "cama y sillón",
        bg: SOMBRAS[0],
      },
      {
        src: "/fotos/individual-espejo.jpg",
        alt: "Habitación individual con espejo y cabecero iluminado",
        label: "cama y espejo",
        bg: SOMBRAS[1],
      },
      { label: "baño", bg: SOMBRAS[2] },
      { label: "escritorio", bg: SOMBRAS[3] },
      { label: "desayuno servido", bg: SOMBRAS[4] },
      COCHERA,
    ],
  },
  {
    slug: "doble",
    nombre: "Doble",
    precio: 104,
    ideal: "PARA PAREJAS O VIAJES CORTOS",
    chip: "Para parejas o viajes cortos",
    max: 2,
    maxLabel: "personas",
    capacidad: "2 personas",
    camas: "1 cama de [X] plazas",
    capacidadCorta: "2 personas · 1 cama de [X] plazas",
    vista: "[Interior / calle]",
    tamano: "[XX] m²",
    descripcion:
      "Una habitación cálida y ordenada, con cabecero tapizado y luz suave para descansar después del viaje.",
    desayuno: "Desayuno para 2 personas incluido",
    bg: "#d6ccbe",
    fotos: [
      {
        src: "/fotos/doble.jpg",
        alt: "Habitación doble con cabecero tapizado y luz cálida",
        label: "cama",
        bg: SOMBRAS[0],
      },
      { label: "vista general", bg: SOMBRAS[1] },
      { label: "baño", bg: SOMBRAS[2] },
      { label: "sillón y cortinas", bg: SOMBRAS[3] },
      { label: "desayuno servido", bg: SOMBRAS[4] },
      COCHERA,
    ],
  },
  {
    slug: "suite",
    nombre: "Suite",
    precio: 73,
    ideal: "PARA UNA OCASIÓN ESPECIAL",
    chip: "La más amplia del hotel",
    max: 2,
    maxLabel: "personas",
    capacidad: "2 personas",
    camas: "Cama [king / queen]",
    capacidadCorta: "2 personas · cama [king / queen] · [jacuzzi: confirmar]",
    vista: "[Interior / calle]",
    tamano: "[XX] m²",
    descripcion:
      "La habitación más amplia del hotel. Para un aniversario, una ocasión especial o para descansar de verdad después de un viaje largo.",
    desayuno: "Desayuno para 2 personas incluido",
    bg: "#c9d7d8",
    fotos: [
      {
        src: "/fotos/suite.jpg",
        alt: "Suite con cabecero blanco iluminado y pared a rayas",
        label: "cama",
        bg: SOMBRAS[0],
      },
      {
        src: "/fotos/suite-jacuzzi.jpg",
        alt: "Jacuzzi de la suite con toalla bordada con el logo del hotel",
        label: "jacuzzi",
        bg: SOMBRAS[1],
      },
      { label: "baño", bg: SOMBRAS[2] },
      { label: "sala", bg: SOMBRAS[3] },
      { label: "desayuno servido", bg: SOMBRAS[4] },
      COCHERA,
    ],
  },
  {
    slug: "doble-2-camas",
    nombre: "Doble 2 camas",
    precio: 156,
    ideal: "PARA AMIGOS O COLEGAS",
    chip: "Para amigos o colegas de trabajo",
    max: 2,
    maxLabel: "personas",
    capacidad: "2 personas",
    camas: "2 camas de [X] plazas",
    capacidadCorta: "2 personas · 2 camas de [X] plazas",
    vista: "[Interior / calle]",
    tamano: "[XX] m²",
    descripcion:
      "Dos camas separadas para compartir habitación sin compartir cama. La favorita de quienes viajan por trabajo en pareja de colegas.",
    desayuno: "Desayuno para 2 personas incluido",
    bg: "#d3decb",
    fotos: [
      {
        src: "/fotos/doble-2-camas.jpg",
        alt: "Habitación doble con dos camas, paredes azules y cortinas claras",
        label: "dos camas",
        bg: SOMBRAS[0],
        zoom: D2_ZOOM,
      },
      { label: "vista general", bg: SOMBRAS[1] },
      { label: "baño", bg: SOMBRAS[2] },
      { label: "escritorio", bg: SOMBRAS[3] },
      { label: "desayuno servido", bg: SOMBRAS[4] },
      COCHERA,
    ],
  },
  {
    slug: "triple-confort",
    nombre: "Triple confort",
    precio: 173,
    ideal: "PARA FAMILIAS",
    chip: "Para familias: una sola habitación para los tres",
    max: 3,
    maxLabel: "personas",
    capacidad: "3 personas",
    camas: "[Distribución de camas]",
    capacidadCorta: "3 personas · [distribución de camas]",
    vista: "[Interior / calle]",
    tamano: "[XX] m²",
    descripcion:
      "Una sola habitación para los tres, con espacio para maletas y sin tener que separar a la familia.",
    desayuno: "Desayuno para 3 personas incluido",
    bg: "#e2d8ca",
    fotos: [
      {
        src: "/fotos/triple.jpg",
        alt: "Habitación triple confort con dos camas y cabeceros blancos",
        label: "dos camas",
        bg: SOMBRAS[0],
      },
      { label: "vista general", bg: SOMBRAS[1] },
      { label: "baño", bg: SOMBRAS[2] },
      { label: "espacio para maletas", bg: SOMBRAS[3] },
      { label: "desayuno servido", bg: SOMBRAS[4] },
      COCHERA,
    ],
  },
];

/** Foto que ya tiene imagen; la galería del diseño solo muestra estas. */
export type FotoReal = Foto & { src: string };

/**
 * El diseño descarta las fotos pendientes (`photos.filter(([k]) => k)`), así que
 * la galería enseña solo las que existen y las flechas y miniaturas aparecen
 * únicamente cuando hay más de una.
 */
export function fotosReales(h: Habitacion): FotoReal[] {
  return h.fotos.filter((f): f is FotoReal => Boolean(f.src));
}

export function getHabitacion(slug: string) {
  return HABITACIONES.find((h) => h.slug === slug);
}

export function incluye(h: Habitacion) {
  return [
    `${h.desayuno}, de [HORA] a [HORA]`,
    "Cochera interna [sin costo], con portón propio",
    "Wifi, TV cable y agua caliente las 24 h",
    "Toallas y artículos de aseo",
  ];
}

export const NO_INCLUYE = [
  "Servicio de traslado [S/ XX, a pedido]",
  "Ingreso antes de las [HORA], sujeto a disponibilidad",
  "Consumos extra [minibar / bar: confirmar]",
];

export const FAQS = [
  {
    q: "¿El desayuno está incluido? ¿Para cuántos?",
    a: "Sí. Incluye desayuno para el número de personas de tu habitación (1 en la Individual, 3 en la Triple confort). Se sirve de [HORA] a [HORA] en [comedor / habitación] e incluye [qué se sirve].",
  },
  {
    q: "¿Cómo y cuándo pago?",
    a: "Pagas con Yape, Plin, tarjeta o efectivo, solo en soles. [Se paga al llegar / se pide un adelanto de S/ XX para confirmar]. [No aceptamos dólares: confirmar].",
  },
  {
    q: "¿Las habitaciones son silenciosas?",
    a: "Sí. Estamos en una zona residencial, fuera del ruido del centro. Si eres de sueño muy ligero, pide una habitación interior al reservar. [Confirmar cuáles son interiores].",
  },
  {
    q: "¿A qué hora es el check-in y el check-out?",
    a: "Check-in desde las [HORA] y check-out hasta las [HORA]. Si llegas antes, guardamos tu equipaje sin costo.",
  },
  {
    q: "¿La cochera tiene costo? ¿Entra mi camioneta?",
    a: "La cochera interna es [sin costo] para huéspedes y tiene portón propio. Admite autos y camionetas de hasta [X] m de alto. Sujeta a espacio: avísanos al reservar.",
  },
  {
    q: "¿Puedo ir con mi mascota?",
    a: "Sí, aceptamos mascotas [de hasta X kg, con costo de S/ XX por noche: confirmar]. Avísanos al reservar para darte una habitación adecuada.",
  },
  {
    q: "¿Emiten factura?",
    a: "Sí, emitimos boleta o factura electrónica. Para factura, envíanos tu RUC y razón social al reservar.",
  },
];
