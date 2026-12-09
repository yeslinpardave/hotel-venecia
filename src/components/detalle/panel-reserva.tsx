"use client";

import Link from "next/link";
import type { Habitacion } from "@/lib/habitaciones";
import { rangoFechas, textoNoches } from "@/lib/fechas";
import { SITE, waHref } from "@/lib/site";
import { WhatsAppTrazo } from "../iconos";
import { useReserva } from "../reserva-context";

export function PanelReserva({ habitacion }: { habitacion: Habitacion }) {
  const r = useReserva();
  const personas = r.personas ?? habitacion.max;
  const exceso = personas > habitacion.max;
  const enlace = waHref(r.mensaje(habitacion.nombre, habitacion.max));
  const rango = rangoFechas(r.llegada, r.salida);
  const total =
    r.noches >= 1
      ? `S/ ${habitacion.precio * r.noches} (${textoNoches(r.noches)})`
      : "S/ —";

  return (
    <>
      <aside
        id="reservar"
        aria-label="Reservar esta habitación"
        className="sticky top-5 flex min-w-0 flex-[1_1_340px] flex-col gap-3.5 rounded-xl border-[1.5px] border-pino bg-white p-5 dc:p-6"
      >
        {/* En móvil el precio y el desayuno ya están en la barra fija de abajo. */}
        <div className="hidden dc:block">
          <strong className="text-[30px] text-terracota-700">
            S/ {habitacion.precio}
          </strong>{" "}
          <span className="text-[15px] text-apagado">la noche</span>
        </div>
        <span className="hidden text-[15px] font-bold text-oliva-700 dc:inline">
          ✓ {habitacion.desayuno}
        </span>
        <h2 className="titulo m-0 text-[24px] dc:hidden">Elige tus fechas</h2>

        <div className="flex gap-3">
          <label className="etiqueta min-w-0 flex-1">
            Llegada
            <input
              type="date"
              className="campo"
              value={r.llegada}
              onChange={(e) => r.setLlegada(e.target.value)}
            />
          </label>
          <label className="etiqueta min-w-0 flex-1">
            Salida
            <input
              type="date"
              className="campo"
              min={r.llegada}
              value={r.salida}
              onChange={(e) => r.setSalida(e.target.value)}
            />
          </label>
        </div>

        <label className="etiqueta">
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
          <p role="alert" className="aviso">
            La salida debe ser después de la llegada.
          </p>
        )}

        {exceso && (
          <p role="alert" className="aviso">
            Esta habitación es para máximo {habitacion.max} {habitacion.maxLabel}. Para
            más personas, mira la{" "}
            <Link
              href="/habitaciones/triple-confort"
              className="font-bold text-alerta-700"
            >
              Triple confort
            </Link>
            .
          </p>
        )}

        <div className="flex justify-between border-t border-linea pt-3 text-[16px]">
          <span>{r.fechasTxt}</span>
          <strong>Total: {total}</strong>
        </div>

        <a href={enlace} className="hidden btn-naranja min-h-[54px] dc:flex">
          Reservar por WhatsApp
        </a>
        <a href={SITE.telefonoHref} className="hidden btn-contorno dc:flex">
          Llamar al {SITE.telefono}
        </a>
        <p className="m-0 hidden text-[14px] leading-[1.45] text-apagado dc:block">
          El mensaje ya va con la habitación y tus fechas. Sin registrarte.
        </p>
      </aside>

      {/* Barra inferior en móvil: tarjeta flotante con sombra. El bloque de la
          izquierda entero es el enlace que baja al panel de fechas. */}
      <div className="fixed inset-x-0 bottom-0 z-10 px-3 pb-3 dc:hidden">
        <div className="flex items-center gap-3 rounded-2xl border border-linea bg-white py-2.5 pr-2.5 pl-4 shadow-[0_10px_28px_rgba(19,74,80,0.18)]">
          <a
            href="#reservar"
            aria-label={
              r.noches >= 1
                ? `Total por ${textoNoches(r.noches)}, ${r.rango}. Cambiar fechas`
                : "Elegir fechas"
            }
            className="flex min-h-12 min-w-0 flex-1 flex-col justify-center gap-0.5 leading-[1.2] text-pino no-underline"
          >
            <strong className="text-[22px] whitespace-nowrap text-terracota-700">
              {r.noches >= 1
                ? `S/ ${habitacion.precio * r.noches}`
                : `S/ ${habitacion.precio} / noche`}
            </strong>
            {/* Solo el rango: con el año puesto, añadir las noches obliga a una
                segunda línea. El número de noches va en el aria-label y en el
                panel, junto al total. */}
            <span className="text-[14px] font-bold whitespace-nowrap underline decoration-[#9db8bb] underline-offset-[3px]">
              {r.noches >= 1 ? rango : "Elegir fechas"}
            </span>
          </a>
          <a
            href={enlace}
            className="btn-naranja min-h-12 shrink-0 gap-2 px-[18px]"
          >
            <WhatsAppTrazo />
            Reservar
          </a>
        </div>
      </div>
    </>
  );
}
