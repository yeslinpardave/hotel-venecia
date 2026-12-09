import Image from "next/image";
import { SITE } from "@/lib/site";

export function ElHotel() {
  return (
    <section
      id="hotel"
      className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-x-14 gap-y-8 px-5 pt-14"
    >
      <div className="relative h-[440px] min-w-0 flex-[1_1_380px] overflow-hidden rounded-xl">
        <Image
          src="/fotos/fachada.jpg"
          alt="Fachada del Hotel Venecia con su letrero y los portones de la cochera"
          fill
          sizes="(max-width: 760px) 100vw, 50vw"
          className="object-cover object-[50%_30%]"
        />
      </div>

      <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-4">
        <h2 className="titulo m-0 text-[clamp(28px,3.4vw,40px)]">
          Un hotel de confianza, con cochera propia
        </h2>
        <p className="m-0 leading-[1.6] text-cuerpo">
          Entras con tu auto directo a la cochera interna, con portón propio, y en
          recepción siempre hay alguien que te conoce por tu nombre. Habitaciones
          limpias, ropa de cama fresca y desayuno listo por la mañana.
        </p>
        <p className="m-0 leading-[1.6] text-cuerpo">
          Estamos en una zona residencial tranquila, a 5 minutos en auto de la Plaza de
          Armas. Recepción atendida [24 horas / de HH:MM a HH:MM].
        </p>
        <p className="m-0 font-bold leading-[1.6] text-pino">
          {SITE.direccion} {SITE.direccion2} [confirmar]
        </p>
        <a
          href={SITE.maps}
          target="_blank"
          rel="noreferrer"
          className="self-start py-2.5 font-bold text-pino"
        >
          Abrir en Google Maps
        </a>
      </div>
    </section>
  );
}
