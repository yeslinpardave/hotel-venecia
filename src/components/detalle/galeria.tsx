"use client";

import Image from "next/image";
import { useState } from "react";
import type { FotoReal } from "@/lib/habitaciones";
import { FlechaDer, FlechaIzq } from "../iconos";

function estiloFoto(f: FotoReal) {
  return {
    objectPosition: f.objectPosition,
    ...(f.zoom
      ? { transform: `scale(${f.zoom.escala})`, transformOrigin: f.zoom.origen }
      : null),
  };
}

/**
 * Una columna: la foto a ancho completo con flechas encima y, debajo, la tira
 * de miniaturas que se arrastra en horizontal. Flechas y miniaturas solo salen
 * cuando la habitación tiene más de una foto.
 */
export function Galeria({ fotos, nombre }: { fotos: FotoReal[]; nombre: string }) {
  const [i, setI] = useState(0);
  const varias = fotos.length > 1;
  const principal = fotos[i];
  const mover = (paso: number) => setI((n) => (n + paso + fotos.length) % fotos.length);

  return (
    <div className="flex flex-col gap-2.5">
      <div className="relative h-[260px] w-full overflow-hidden rounded-xl bg-linea dc:h-[500px]">
        <Image
          src={principal.src}
          alt={principal.alt ?? `${nombre}: ${principal.label}`}
          fill
          priority
          sizes="(max-width: 760px) 100vw, 1160px"
          className="object-cover"
          style={estiloFoto(principal)}
        />

        {varias && (
          <>
            <button
              type="button"
              onClick={() => mover(-1)}
              aria-label="Foto anterior"
              className="absolute top-1/2 left-3 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-xl border-0 bg-[rgba(255,255,255,0.94)] p-0 text-pino"
            >
              <FlechaIzq />
            </button>
            <button
              type="button"
              onClick={() => mover(1)}
              aria-label="Foto siguiente"
              className="absolute top-1/2 right-3 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-xl border-0 bg-[rgba(255,255,255,0.94)] p-0 text-pino"
            >
              <FlechaDer />
            </button>
          </>
        )}

        <span className="absolute right-3 bottom-3 rounded-md bg-[rgba(15,59,64,0.85)] px-2.5 py-[5px] text-[14px] font-bold text-white">
          {i + 1} / {fotos.length}
        </span>
      </div>

      {varias && (
        <div className="flex gap-2.5 overflow-x-auto pb-0.5">
          {fotos.map((f, j) => (
            <button
              key={`${f.label}-${j}`}
              type="button"
              onClick={() => setI(j)}
              aria-label={`Ver foto: ${f.label}`}
              aria-pressed={j === i}
              className={`relative h-[54px] w-[72px] shrink-0 cursor-pointer overflow-hidden rounded-lg border-2 bg-linea p-0 dc:h-[72px] dc:w-[104px] ${
                j === i ? "border-pino opacity-100" : "border-transparent opacity-75"
              }`}
            >
              <Image
                src={f.src}
                alt=""
                fill
                sizes="104px"
                className="object-cover"
                style={estiloFoto(f)}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
