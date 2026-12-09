"use client";

import { useId, useState } from "react";

const FILAS = [
  ["Check-in", "Desde las [HORA]"],
  ["Check-out", "Hasta las [HORA]"],
  ["Pago", "Yape, Plin, tarjeta o efectivo, en soles"],
  ["Cancelación", "[Política de cancelación]"],
];

/** "Antes de reservar", plegado de salida: en el diseño es un acordeón. */
export function Politicas() {
  const [abierto, setAbierto] = useState(false);
  const id = useId();

  return (
    <div>
      <button
        type="button"
        onClick={() => setAbierto((v) => !v)}
        aria-expanded={abierto}
        aria-controls={id}
        className="font-display flex min-h-[60px] w-full cursor-pointer items-center justify-between gap-4 border-0 border-y border-linea bg-transparent px-0 py-4 text-left text-[24px] text-pino"
      >
        Antes de reservar
        <span aria-hidden className="font-sans text-[24px] text-laguna">
          {abierto ? "−" : "+"}
        </span>
      </button>

      {abierto && (
        <table id={id} className="w-full border-collapse text-[16px]">
          <tbody>
            {FILAS.map(([k, v], i, arr) => (
              <tr
                key={k}
                className={`${i === 0 ? "" : "border-t border-linea"} ${
                  i === arr.length - 1 ? "border-b border-linea" : ""
                }`}
              >
                <td className="w-2/5 py-3 text-apagado">{k}</td>
                <td className="py-3 font-bold">{v}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
