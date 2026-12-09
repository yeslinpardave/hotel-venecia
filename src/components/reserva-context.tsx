"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import { fmtDia, isoHoy, noches as calcularNoches, textoNoches } from "@/lib/fechas";

type Reserva = {
  llegada: string;
  salida: string;
  /** null = el huésped todavía no eligió; cada pantalla pone su propio valor por defecto. */
  personas: number | null;
  noches: number;
  fechaMal: boolean;
  /** "del 12/01 al 14/01" o "en las fechas que indique". */
  rango: string;
  /** "12/01 → 14/01" o "Elige tus fechas". */
  fechasTxt: string;
  setLlegada: (v: string) => void;
  setSalida: (v: string) => void;
  setPersonas: (v: number) => void;
  /** Arma el texto del WhatsApp con las fechas y las personas ya puestas. */
  mensaje: (habitacion?: string, personasPorDefecto?: number) => string;
};

const Ctx = createContext<Reserva | null>(null);

/** Las fechas de hoy y mañana no cambian durante la visita: nunca hay que avisar. */
const sinCambios = () => () => {};

export function ReservaProvider({ children }: { children: React.ReactNode }) {
  // Valores propios del cliente: en el servidor salen vacíos, así el HTML
  // prerenderizado en el build no trae una fecha vieja ni rompe la hidratación.
  const hoy = useSyncExternalStore(sinCambios, () => isoHoy(), () => "");
  const manana = useSyncExternalStore(sinCambios, () => isoHoy(1), () => "");

  const [llegadaElegida, setLlegadaElegida] = useState<string | null>(null);
  const [salidaElegida, setSalidaElegida] = useState<string | null>(null);
  const [personas, setPersonasState] = useState<number | null>(null);

  const llegada = llegadaElegida ?? hoy;
  const salida = salidaElegida ?? manana;

  const setLlegada = useCallback((v: string) => setLlegadaElegida(v), []);
  const setSalida = useCallback((v: string) => setSalidaElegida(v), []);
  const setPersonas = useCallback((v: number) => {
    setPersonasState(Math.max(1, Number(v) || 1));
  }, []);

  const valor = useMemo<Reserva>(() => {
    const n = calcularNoches(llegada, salida);
    const fechaMal = Boolean(salida) && Boolean(llegada) && n < 1;
    const rango =
      n >= 1
        ? `del ${fmtDia(llegada)} al ${fmtDia(salida)}`
        : "en las fechas que indique";
    const fechasTxt =
      n >= 1 ? `${fmtDia(llegada)} → ${fmtDia(salida)}` : "Elige tus fechas";

    return {
      llegada,
      salida,
      personas,
      noches: n,
      fechaMal,
      rango,
      fechasTxt,
      setLlegada,
      setSalida,
      setPersonas,
      mensaje: (habitacion, personasPorDefecto = 2) => {
        const p = personas ?? personasPorDefecto;
        const quien = `${p} persona${p > 1 ? "s" : ""}`;
        const cuanto = n >= 1 ? ` (${textoNoches(n)})` : "";
        return habitacion
          ? `Hola, quisiera reservar la habitación ${habitacion} en Hotel Venecia ${rango}${cuanto} para ${quien}.`
          : `Hola, quisiera consultar disponibilidad en Hotel Venecia ${rango}${cuanto} para ${quien}.`;
      },
    };
  }, [llegada, salida, personas, setLlegada, setSalida, setPersonas]);

  return <Ctx.Provider value={valor}>{children}</Ctx.Provider>;
}

export function useReserva() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useReserva debe usarse dentro de <ReservaProvider>");
  return ctx;
}
