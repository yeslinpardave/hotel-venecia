"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Marca } from "./marca";
import { Cerrar, Menu, WhatsAppTrazo } from "./iconos";
import { useReserva } from "./reserva-context";
import { SITE, waHref } from "@/lib/site";

const ENLACES = [
  { href: "/#habitaciones", texto: "Habitaciones" },
  { href: "/#hotel", texto: "El hotel" },
  { href: "/#info", texto: "Preguntas frecuentes" },
];

/** Subrayado del diseño al pasar el mouse o al enfocar con el teclado. */
const SUBRAYADO =
  "no-underline decoration-laguna decoration-2 underline-offset-8 hover:underline focus-visible:underline";

export function Cabecera({ variante = "inicio" }: { variante?: "inicio" | "detalle" }) {
  const [abierto, setAbierto] = useState(false);
  const { mensaje } = useReserva();
  const reservar = waHref(mensaje());

  // Con el menú a pantalla completa: se bloquea el fondo, cierra con Escape y
  // cierra solo si la ventana crece hasta el ancho de escritorio.
  useEffect(() => {
    if (!abierto) return;
    const previo = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const escritorio = window.matchMedia("(min-width: 760px)");
    const alEnsanchar = () => {
      if (escritorio.matches) setAbierto(false);
    };
    const alTeclear = (e: KeyboardEvent) => {
      if (e.key === "Escape") setAbierto(false);
    };
    escritorio.addEventListener("change", alEnsanchar);
    document.addEventListener("keydown", alTeclear);

    return () => {
      document.body.style.overflow = previo;
      escritorio.removeEventListener("change", alEnsanchar);
      document.removeEventListener("keydown", alTeclear);
    };
  }, [abierto]);

  return (
    <>
      {/* En móvil la cabecera queda fija arriba; en escritorio sigue siendo
          parte del flujo, como en el diseño. */}
      <header className="sticky top-0 z-30 border-b border-linea bg-crema dc:static">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-x-5 gap-y-[6px] px-5 py-[10px]">
          <Link
            href={variante === "inicio" ? "/#inicio" : "/"}
            className="flex min-h-11 flex-col justify-center text-pino no-underline"
          >
            <Marca />
          </Link>

          {variante === "inicio" ? (
            <>
              <nav
                aria-label="Principal"
                className="hidden flex-auto justify-end text-[16px] dc:flex"
              >
                {ENLACES.map((e) => (
                  <Link
                    key={e.href}
                    href={e.href}
                    className={`whitespace-nowrap px-[14px] py-3 text-pino ${SUBRAYADO}`}
                  >
                    {e.texto}
                  </Link>
                ))}
              </nav>
              <a href={reservar} className="hidden btn-naranja px-5 dc:flex">
                Reservar
              </a>

              {/* En móvil el botón de reservar vive dentro del menú. */}
              <button
                type="button"
                onClick={() => setAbierto(true)}
                aria-expanded={abierto}
                aria-controls="menu-movil"
                aria-label="Abrir menú"
                className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border-[1.5px] border-pino bg-white p-0 text-pino dc:hidden"
              >
                <Menu />
              </button>
            </>
          ) : (
            // El enlace de vuelta ya no está aquí: vive bajo la cabecera, con
            // su botón de flecha, igual en móvil y escritorio.
            <a href={reservar} className="btn-naranja px-5">
              Reservar
            </a>
          )}
        </div>
      </header>

      {variante === "inicio" && abierto && (
        <div
          id="menu-movil"
          role="dialog"
          aria-modal="true"
          aria-label="Menú"
          className="fixed inset-0 z-50 flex flex-col bg-crema dc:hidden"
        >
          <div className="flex items-center justify-between gap-x-5 gap-y-[6px] border-b border-linea px-5 py-[10px]">
            <Link
              href="/#inicio"
              onClick={() => setAbierto(false)}
              className="flex min-h-11 flex-col justify-center text-pino no-underline"
            >
              <Marca />
            </Link>
            <button
              type="button"
              onClick={() => setAbierto(false)}
              aria-label="Cerrar menú"
              autoFocus
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border-[1.5px] border-pino bg-white p-0 text-pino"
            >
              <Cerrar />
            </button>
          </div>

          <nav aria-label="Principal" className="flex flex-col px-5 pt-2">
            {ENLACES.map((e) => (
              <Link
                key={e.href}
                href={e.href}
                onClick={() => setAbierto(false)}
                className="font-display flex min-h-[72px] items-center border-b border-linea text-[30px] leading-[1.1] text-pino no-underline"
              >
                {e.texto}
              </Link>
            ))}
          </nav>

          {/* Las acciones se van al fondo de la pantalla. */}
          <div className="mt-auto flex flex-col gap-3 px-5 pt-7 pb-8">
            <a
              href={reservar}
              onClick={() => setAbierto(false)}
              className="btn-naranja min-h-[54px] gap-2.5"
            >
              <WhatsAppTrazo />
              Reservar por WhatsApp
            </a>
            <a
              href={SITE.telefonoHref}
              className="flex min-h-[50px] items-center justify-center rounded-xl border-[1.5px] border-pino text-[17px] font-bold text-pino no-underline"
            >
              Llamar al {SITE.telefono}
            </a>
            <p className="m-0 mt-1.5 text-center text-[14px] text-apagado">
              {SITE.direccion} {SITE.direccion2}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
