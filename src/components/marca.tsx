import { Onda } from "./iconos";

export function Marca({
  tamano = "sm",
  className = "",
}: {
  tamano?: "sm" | "lg";
  className?: string;
}) {
  const grande = tamano === "lg";
  return (
    <span className={`flex flex-col ${className}`}>
      <span
        className={`font-display leading-none ${grande ? "text-[32px]" : "text-[26px]"}`}
      >
        Venecia
      </span>
      <Onda
        width={grande ? 92 : 74}
        height={grande ? 10 : 8}
        className={grande ? "my-1 text-laguna-300" : "mt-[3px] mb-[2px] text-laguna"}
      />
      <span
        className={`text-[11px] font-bold tracking-[0.18em] ${
          grande ? "text-laguna-300" : "text-laguna"
        }`}
      >
        HOTEL · HUÁNUCO
      </span>
    </span>
  );
}
