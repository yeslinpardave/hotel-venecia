"use client";

import { useState } from "react";
import { FAQS } from "@/lib/habitaciones";

export function Preguntas() {
  const [abierta, setAbierta] = useState(0);

  return (
    <section
      id="info"
      className="mx-auto flex max-w-[1200px] flex-wrap gap-x-16 gap-y-6 px-5 pt-[88px]"
    >
      <div className="flex-[1_1_280px]">
        <h2 className="titulo m-0 mb-2.5 text-[clamp(28px,3.4vw,40px)]">
          Preguntas frecuentes
        </h2>
        <p className="m-0 mb-2 leading-[1.5] text-apagado">
          Sin sorpresas: lo que más nos preguntan antes de reservar, con respuestas
          claras. Si algo no está aquí, escríbenos.
        </p>
      </div>

      <div className="flex-[2_1_520px] border-t border-linea">
        {FAQS.map((f, i) => {
          const abierto = abierta === i;
          return (
            <div key={f.q} className="border-b border-linea">
              <button
                type="button"
                onClick={() => setAbierta(abierto ? -1 : i)}
                aria-expanded={abierto}
                className="flex min-h-[60px] w-full cursor-pointer items-center justify-between gap-4 border-0 bg-transparent py-4 text-left font-bold text-pino"
              >
                {f.q}
                <span aria-hidden className="w-6 text-center text-[24px] text-laguna">
                  {abierto ? "−" : "+"}
                </span>
              </button>
              {abierto && (
                <p className="m-0 pr-10 pb-5 leading-[1.6] text-cuerpo">{f.a}</p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
