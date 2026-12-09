"use client";

import { SITE, waHref } from "@/lib/site";
import { useReserva } from "../reserva-context";

/**
 * De 760 px en adelante es el bloque del diseño tal cual. En móvil se reordena:
 * los botones van apilados a ancho completo (si no, «Reservar por WhatsApp»
 * parte en dos líneas) y el teléfono se mueve del párrafo al botón de llamar,
 * que así deja de ser un botón mudo.
 */
export function Contacto() {
  const { mensaje } = useReserva();

  return (
    <section id="contacto" className="mx-auto max-w-[1200px] px-5 py-[88px]">
      <div className="flex flex-wrap items-center justify-between gap-x-12 gap-y-7 rounded-xl bg-pino px-6 py-8 text-white dc:gap-y-6 dc:px-7 dc:py-9">
        <div className="flex flex-[1_1_340px] flex-col gap-2.5 dc:gap-2">
          <h2 className="font-display m-0 text-[clamp(28px,3.4vw,38px)] font-normal">
            ¿Listo para tu estadía?
          </h2>
          <p className="m-0 leading-[1.5] text-laguna-100">
            Escríbenos por WhatsApp, respondemos rápido.
            <span className="hidden dc:inline">
              {" "}
              O llámanos al <strong className="text-white">{SITE.telefono}</strong>.
            </span>
          </p>
          <p className="m-0 mt-1 border-l-2 border-terracota pl-3 font-bold text-white dc:mt-0 dc:border-l-0 dc:pl-0">
            [Beneficio por reservar directo — confirmar con el dueño]
          </p>
        </div>

        <div className="flex flex-[1_1_320px] flex-col gap-3 dc:flex-row dc:flex-wrap">
          <a
            href={waHref(mensaje())}
            className="btn-naranja min-h-[54px] dc:min-h-[52px] dc:flex-[2_1_200px]"
          >
            Reservar por WhatsApp
          </a>
          <a
            href={SITE.telefonoHref}
            className="flex min-h-[52px] items-center justify-center rounded-xl border-[1.5px] border-white text-[17px] font-bold text-white no-underline dc:flex-[1_1_110px]"
          >
            <span className="dc:hidden">Llamar al {SITE.telefono}</span>
            <span className="hidden dc:inline">Llamar</span>
          </a>
        </div>
      </div>
    </section>
  );
}
