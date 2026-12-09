import { Cochera, Desayuno, Mascotas, Traslado, Wifi } from "../iconos";

/**
 * Franja de ventajas. El diseño le da dos formas: en móvil una rejilla de dos
 * columnas sin separadores, y de 760 px en adelante las cinco en una línea,
 * repartidas por flex y divididas por una raya vertical.
 */
const VENTAJAS = [
  { icono: <Traslado />, texto: "Servicio de traslado", escritorio: "dc:flex-[1_1_190px] dc:pr-5" },
  { icono: <Cochera />, texto: "Cochera interna", escritorio: "dc:flex-[1_1_150px] dc:border-l dc:border-linea dc:px-5" },
  { icono: <Desayuno />, texto: "Desayuno", escritorio: "dc:flex-[1_1_150px] dc:border-l dc:border-linea dc:px-5" },
  { icono: <Wifi />, texto: "Wifi", escritorio: "dc:flex-[1_1_150px] dc:border-l dc:border-linea dc:px-5" },
  { icono: <Mascotas />, texto: "Mascotas", escritorio: "dc:flex-[1_1_150px] dc:border-l dc:border-linea dc:px-5" },
];

export function Ventajas() {
  return (
    <section aria-label="Por qué elegirnos" className="mx-auto max-w-[1200px] px-5 pt-10">
      <div className="grid grid-cols-2 gap-x-4 gap-y-0 border-y border-linea py-1.5 dc:flex dc:flex-wrap dc:gap-0 dc:py-0">
        {VENTAJAS.map((v) => (
          <div
            key={v.texto}
            className={`flex items-center gap-2.5 py-3 text-[16px] leading-[1.25] dc:py-[18px] dc:leading-normal ${v.escritorio}`}
          >
            <span className="flex shrink-0 text-laguna">{v.icono}</span>
            {v.texto}
          </div>
        ))}
      </div>
    </section>
  );
}
