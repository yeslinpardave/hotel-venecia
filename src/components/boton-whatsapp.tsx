"use client";

import { WhatsApp } from "./iconos";
import { useReserva } from "./reserva-context";
import { waHref } from "@/lib/site";

/** Botón flotante del inicio. */
export function BotonWhatsApp() {
  const { mensaje } = useReserva();

  return (
    <div className="pointer-events-none sticky bottom-4 -mt-[72px] flex justify-end px-4">
      <a
        href={waHref(mensaje())}
        aria-label="Escribir por WhatsApp"
        className="pointer-events-auto flex h-14 w-14 items-center justify-center rounded-full bg-laguna text-white shadow-[0_4px_12px_rgba(19,74,80,0.3)]"
      >
        <WhatsApp />
      </a>
    </div>
  );
}
