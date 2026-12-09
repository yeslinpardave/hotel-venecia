"use client";

import Image from "next/image";
import Link from "next/link";
import { HABITACIONES } from "@/lib/habitaciones";
import { waHref } from "@/lib/site";
import { Check, Punto } from "../iconos";
import { useReserva } from "../reserva-context";

export function Habitaciones() {
  const r = useReserva();

  return (
    <section id="habitaciones" className="mx-auto max-w-[1200px] px-5 pt-[72px]">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
        <div>
          <h2 className="titulo m-0 mb-1.5 text-[clamp(28px,3.4vw,40px)]">
            Cinco tipos de habitación
          </h2>
          <p className="m-0 text-apagado">Todas con desayuno. Precios por noche.</p>
        </div>
      </div>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(340px,1fr))] gap-x-6 gap-y-10 max-[400px]:grid-cols-1">
        {HABITACIONES.map((h) => {
          const foto = h.fotos[0];
          return (
            <article key={h.slug} className="flex flex-col gap-3.5">
              <div
                className="relative aspect-[4/3] w-full overflow-hidden rounded-xl"
                style={{ background: h.bg }}
              >
                {foto.src && (
                  <Image
                    src={foto.src}
                    alt={foto.alt ?? ""}
                    fill
                    sizes="(max-width: 760px) 100vw, 33vw"
                    className="object-cover"
                    style={
                      foto.zoom
                        ? {
                            transform: `scale(${foto.zoom.escala})`,
                            transformOrigin: foto.zoom.origen,
                          }
                        : undefined
                    }
                  />
                )}
              </div>

              <div className="flex items-baseline justify-between gap-3">
                <h3 className="titulo m-0 text-[24px]">{h.nombre}</h3>
              </div>

              <p className="m-0 text-[16px] text-cuerpo">{h.capacidadCorta}</p>

              <ul className="m-0 flex list-none flex-col gap-1.5 p-0 text-[15px]">
                <li className="flex gap-2 font-bold text-oliva-700">
                  <span className="mt-0.5 flex shrink-0 text-oliva">
                    <Check />
                  </span>
                  {h.desayuno}
                </li>
                <li className="flex gap-2 text-cuerpo">
                  <span className="mt-0.5 flex shrink-0 text-laguna">
                    <Punto />
                  </span>
                  {h.chip}
                </li>
              </ul>

              <div className="mt-auto flex items-center justify-between gap-3 border-t border-linea pt-3.5">
                <span className="text-[15px] text-apagado">
                  <strong className="text-[24px] text-terracota-700">S/ {h.precio}</strong>{" "}
                  la noche
                </span>
              </div>

              <div className="flex gap-2.5">
                <Link href={`/habitaciones/${h.slug}`} className="btn-contorno flex-1">
                  Ver fotos y detalle
                </Link>
                <a
                  href={waHref(r.mensaje(h.nombre, h.max))}
                  className="btn-naranja flex-1"
                >
                  Reservar
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
