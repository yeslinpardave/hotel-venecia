export function noches(llegada: string, salida: string) {
  if (!llegada || !salida) return 0;
  const a = new Date(`${llegada}T00:00:00Z`);
  const b = new Date(`${salida}T00:00:00Z`);
  if (isNaN(a.getTime()) || isNaN(b.getTime())) return 0;
  return Math.max(0, Math.round((b.getTime() - a.getTime()) / 86_400_000));
}

/** Día, mes y año: "08/12/2026". */
export function fmtDia(valor: string) {
  if (!valor) return "";
  const d = new Date(`${valor}T00:00:00Z`);
  if (isNaN(d.getTime())) return "";
  return `${String(d.getUTCDate()).padStart(2, "0")}/${String(
    d.getUTCMonth() + 1,
  ).padStart(2, "0")}/${d.getUTCFullYear()}`;
}

export function isoHoy(desplazamientoDias = 0) {
  const d = new Date();
  d.setDate(d.getDate() + desplazamientoDias);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
    d.getDate(),
  ).padStart(2, "0")}`;
}

export function textoNoches(n: number) {
  return `${n} ${n === 1 ? "noche" : "noches"}`;
}

/** El rango de la barra de reserva: "08/12/2026 – 09/12/2026". */
export function rangoFechas(llegada: string, salida: string) {
  const a = fmtDia(llegada);
  const b = fmtDia(salida);
  return a && b ? `${a} – ${b}` : "";
}
