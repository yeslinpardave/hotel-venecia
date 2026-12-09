import Link from "next/link";
import { Marca } from "./marca";
import { Facebook, Instagram } from "./iconos";
import { SITE } from "@/lib/site";

/** Año del aviso legal: se actualiza a mano, así la página queda 100 % estática. */
const ANIO = 2026;

/**
 * `barraFija` es para las fichas de habitación, que en móvil llevan la barra de
 * reserva pegada abajo. En el inicio el hueco inferior lo pide el diseño (96 px)
 * para que el botón flotante de WhatsApp no se coma el copyright ni las redes.
 */
export function Pie({ barraFija = false }: { barraFija?: boolean }) {
  return (
    <footer className="bg-pino-900 text-[15px] text-laguna-100">
      <div className="mx-auto max-w-[1200px] px-5 pt-14">
        <div className="flex flex-wrap gap-x-12 gap-y-10">
          <div className="flex flex-[1.4_1_240px] flex-col gap-[14px]">
            <Marca tamano="lg" className="text-white" />
            <p className="m-0 max-w-[280px] leading-[1.55]">
              Hotel en Huánuco con cochera propia, desayuno incluido y recepción{" "}
              {SITE.recepcion}.
            </p>
            <a
              href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(
                "Hola, quisiera reservar en Hotel Venecia",
              )}`}
              className="btn-naranja mt-1 self-start px-5"
            >
              Reservar por WhatsApp
            </a>
          </div>

          <div className="flex flex-[1_1_180px] flex-col gap-1">
            <p className="m-0 mb-1 text-[13px] font-bold tracking-[0.14em] text-white">
              CONTACTO
            </p>
            <a href={`https://wa.me/${SITE.whatsapp}`} className="py-1.5 text-white no-underline">
              WhatsApp [NÚMERO]
            </a>
            <a href={SITE.telefonoHref} className="py-1.5 text-white no-underline">
              Teléfono {SITE.telefono}
            </a>
            <a href={SITE.correoHref} className="py-1.5 text-white no-underline">
              {SITE.correo}
            </a>
          </div>

          <div className="flex flex-[1_1_200px] flex-col gap-1">
            <p className="m-0 mb-1 text-[13px] font-bold tracking-[0.14em] text-white">
              DIRECCIÓN
            </p>
            <span className="py-1.5 leading-[1.5]">
              {SITE.direccion}
              <br />
              {SITE.direccion2}
            </span>
            <a
              href={SITE.maps}
              target="_blank"
              rel="noreferrer"
              className="py-1.5 text-white underline"
            >
              Abrir en Google Maps
            </a>
          </div>

          <div className="flex flex-[1_1_160px] flex-col gap-1">
            <p className="m-0 mb-1 text-[13px] font-bold tracking-[0.14em] text-white">
              EL HOTEL
            </p>
            <Link href="/#habitaciones" className="py-1.5 text-white no-underline">
              Habitaciones
            </Link>
            <Link href="/#hotel" className="py-1.5 text-white no-underline">
              Cochera y ubicación
            </Link>
            <Link href="/#info" className="py-1.5 text-white no-underline">
              Preguntas frecuentes
            </Link>
          </div>
        </div>

        <div
          className={`mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-[#2d5a5f] pt-5 text-[14px] ${
            barraFija ? "pb-28 dc:pb-6" : "pb-24"
          }`}
        >
          <span>© {ANIO} Hotel Venecia</span>
          <div className="flex gap-2">
            <a
              href={SITE.facebook}
              aria-label="Facebook"
              className="flex h-11 w-11 items-center justify-center rounded-[10px] border border-[#4e7a7f] text-white"
            >
              <Facebook />
            </a>
            <a
              href={SITE.instagram}
              aria-label="Instagram"
              className="flex h-11 w-11 items-center justify-center rounded-[10px] border border-[#4e7a7f] text-white"
            >
              <Instagram />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
