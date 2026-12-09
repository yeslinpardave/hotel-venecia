"use client";

import Image from "next/image";
import { useReserva } from "../reserva-context";
import { waHref } from "@/lib/site";

export function Hero() {
  const r = useReserva();
  const personas = r.personas ?? 2;

  return (
    <section
      id="inicio"
      className="mx-auto flex max-w-[1200px] flex-wrap-reverse items-stretch gap-8 px-5 pt-8"
    >
      <div className="flex min-w-0 flex-[1_1_420px] flex-col justify-center gap-5">
        <h1 className="titulo m-0 text-[clamp(36px,5vw,60px)] leading-[1.05]">
          El confort de
          <br />
          llegar y descansar
        </h1>
        <p className="m-0 text-[20px] leading-[1.5] text-cuerpo">
          Cochera con portón propio, desayuno incluido y una zona tranquila de
          Huánuco. Desde S/ 87 la noche.
        </p>

        <form
          aria-label="Consultar disponibilidad"
          onSubmit={(e) => e.preventDefault()}
          className="mt-2 flex flex-wrap gap-3 rounded-xl border-[1.5px] border-pino bg-white p-4"
        >
          <label className="etiqueta flex-[1_1_100%] dc:flex-[1_1_140px]">
            Llegada
            <input
              type="date"
              className="campo"
              value={r.llegada}
              onChange={(e) => r.setLlegada(e.target.value)}
            />
          </label>
          <label className="etiqueta flex-[1_1_100%] dc:flex-[1_1_140px]">
            Salida
            <input
              type="date"
              className="campo"
              min={r.llegada}
              value={r.salida}
              onChange={(e) => r.setSalida(e.target.value)}
            />
          </label>
          <label className="etiqueta flex-[1_1_100%] dc:flex-[1_1_100px]">
            Personas
            <input
              type="number"
              min={1}
              className="campo"
              value={personas}
              onChange={(e) => r.setPersonas(Number(e.target.value))}
            />
          </label>

          {r.fechaMal && (
            <p role="alert" className="aviso flex-[1_1_100%]">
              La salida debe ser después de la llegada.
            </p>
          )}

          <a
            href={waHref(r.mensaje())}
            className="btn-naranja min-h-[52px] flex-[1_1_100%]"
          >
            Consultar disponibilidad
          </a>
        </form>
      </div>

      <figure className="m-0 flex min-w-0 flex-[1_1_460px] flex-col gap-2">
        <div className="relative min-h-[420px] flex-1 overflow-hidden rounded-xl">
          <Image
            src="/fotos/doble.jpg"
            alt="Habitación con cama de dos plazas, cabecero tapizado y luz cálida"
            fill
            priority
            sizes="(max-width: 760px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <figcaption className="text-[13px] text-apagado">Habitación doble</figcaption>
      </figure>
    </section>
  );
}
