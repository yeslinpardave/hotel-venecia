/**
 * Datos del hotel. Los textos entre corchetes son los pendientes del diseño:
 * hay que confirmarlos con el dueño antes de publicar.
 */
export const SITE = {
  nombre: "Hotel Venecia",
  ciudad: "Huánuco",
  /** Número de WhatsApp en formato internacional sin "+" (ej. "51987654321"). */
  whatsapp: "",
  telefono: "[TELÉFONO]",
  telefonoHref: "tel:+51000000000",
  correo: "[CORREO]",
  correoHref: "mailto:reservas@dominio.pe",
  direccion: "Palacio Benjamín 429",
  direccion2: "(Prolongación Abtao), Huánuco",
  recepcion: "[24 horas]",
  maps:
    "https://www.google.com/maps/search/?api=1&query=-9.936884595290921,-76.24751370624863",
  facebook: "#",
  instagram: "#",
} as const;

export function waHref(texto: string) {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(texto)}`;
}
